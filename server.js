// Classora — multi-school, audio-only online classroom platform.
// Public chat + file sharing + WebRTC audio. No video, no screen share,
// no recording, no attendance, no polls, no breakout rooms, no private chat.
//
// Prototype data layer: classes, messages and files live in server memory,
// so a server restart clears them. schema.sql holds the PostgreSQL design
// for the production version (with Redis, LiveKit SFU and S3 storage).
// Class isolation is enforced here on the backend: every API call and
// every socket event validates the caller's token against the class.

const express = require('express');
const http = require('http');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const { promisify } = require('util');
const scrypt = promisify(crypto.scrypt);
const multer = require('multer');
const { Server } = require('socket.io');
const { AccessToken, RoomServiceClient, TrackSource } = require('livekit-server-sdk');

const app = express();
// Behind Caddy/nginx: use the real visitor IP for rate limiting.
app.set('trust proxy', 1);
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Classora';
// The admin (site owner) password. There is no default: without it the admin
// panel at /admin is switched off. Teachers get their own accounts from it.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB per file
const MAX_MESSAGES_KEPT = 500;

// Voice servers. STUN alone fails on many mobile and school networks; a TURN
// server relays the audio there. Set these three variables (see TURN-SETUP.txt).
const TURN_URLS = String(process.env.TURN_URLS || '').split(',').map((u) => u.trim()).filter(Boolean);
const ICE_SERVERS = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];
if (TURN_URLS.length) {
    ICE_SERVERS.push({
        urls: TURN_URLS,
        username: process.env.TURN_USERNAME || '',
        credential: process.env.TURN_CREDENTIAL || ''
    });
}

// LiveKit media server: every speaker uploads audio once and the server
// forwards it. Without these variables the app uses browser-to-browser audio,
// which only suits small test classes. See LIVEKIT-SETUP.txt.
const LIVEKIT_URL = process.env.LIVEKIT_URL || '';
const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY || '';
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET || '';
const USE_LIVEKIT = !!(LIVEKIT_URL && LIVEKIT_API_KEY && LIVEKIT_API_SECRET);
const livekit = USE_LIVEKIT
    ? new RoomServiceClient(LIVEKIT_URL.replace(/^ws/, 'http'), LIVEKIT_API_KEY, LIVEKIT_API_SECRET)
    : null;

// A voice token opens exactly one class room, for microphone audio only.
async function voiceToken(classId, identity, name) {
    const token = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, { identity, name, ttl: '10m' });
    token.addGrant({
        roomJoin: true, room: classId, canSubscribe: true, canPublish: true,
        canPublishSources: [TrackSource.MICROPHONE], canPublishData: false
    });
    return token.toJwt();
}

app.use('/vendor/livekit-client.umd.js', (req, res) => {
    res.sendFile(path.join(path.dirname(require.resolve('livekit-client')), 'livekit-client.umd.js'));
});
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ---------- In-memory stores ----------
const teacherSessions = new Map(); // token -> { name, createdAt }
const studentSessions = new Map(); // token -> { classId, name, createdAt }
const classes = new Map(); // classId -> class object
const adminSessions = new Map(); // token -> createdAt
const SESSION_MS = 12 * 60 * 60 * 1000;

// ---------- Teacher accounts (saved in DATA_DIR/teachers.json) ----------
const TEACHERS_FILE = path.join(DATA_DIR, 'teachers.json');
let teachers = [];
try {
    teachers = JSON.parse(fs.readFileSync(TEACHERS_FILE, 'utf8'));
} catch (e) {
    if (e.code !== 'ENOENT') { console.error('Cannot read ' + TEACHERS_FILE + ':', e.message); process.exit(1); }
}
function saveTeachers() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = TEACHERS_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(teachers, null, 2), { mode: 0o600 });
    fs.renameSync(tmp, TEACHERS_FILE);
}
async function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    return { salt, hash: (await scrypt(password, salt, 64)).toString('hex') };
}
async function checkPassword(password, teacher) {
    const given = await scrypt(password, teacher.salt, 64);
    return crypto.timingSafeEqual(given, Buffer.from(teacher.hash, 'hex'));
}
function publicTeacher(t) {
    return {
        id: t.id, username: t.username, displayName: t.displayName, school: t.school,
        disabled: !!t.disabled, createdAt: t.createdAt,
        classCount: [...classes.values()].filter((c) => c.ownerId === t.id).length
    };
}
function getTeacherSession(token) {
    const s = teacherSessions.get(token);
    if (!s) return null;
    if (Date.now() - s.createdAt > SESSION_MS) { teacherSessions.delete(token); return null; }
    return s;
}
// Log a teacher out everywhere (disabled, deleted or password changed).
function revokeTeacher(id) {
    for (const [tok, s] of teacherSessions) if (s.id === id) teacherSessions.delete(tok);
    io.sockets.sockets.forEach((sock) => {
        if (sock.data.teacherId === id) {
            sock.emit('join-error', 'حساب شما غیرفعال شده یا رمزش عوض شده است.');
            sock.disconnect(true);
        }
    });
}
function removeClass(cls) {
    io.to(roomName(cls.id)).emit('class-deleted');
    classes.delete(cls.id);
    if (livekit) livekit.deleteRoom(cls.id).catch(() => {});
}

function randomToken(bytes = 24) {
    return crypto.randomBytes(bytes).toString('hex');
}
function randomClassId() {
    return crypto.randomBytes(9).toString('base64url'); // 12 chars, non-guessable
}
function randomClassCode() {
    const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += alphabet[crypto.randomInt(alphabet.length)];
    return code;
}
function findClassByCode(code) {
    for (const cls of classes.values()) {
        if (cls.code === String(code || '').trim().toUpperCase()) return cls;
    }
    return null;
}
function roomName(classId) { return 'class:' + classId; }

function publicClass(cls) {
    return {
        id: cls.id,
        code: cls.code,
        title: cls.title,
        subject: cls.subject,
        description: cls.description,
        grade: cls.grade,
        startAt: cls.startAt,
        endAt: cls.endAt,
        capacity: cls.capacity,
        active: cls.active,
        teacherName: cls.teacherName,
        createdAt: cls.createdAt,
        participantCount: cls.participants.size,
        invitePath: '/class/' + cls.id
    };
}

// ---------- Auth helpers ----------
function bearerToken(req) {
    const header = req.headers.authorization || '';
    if (header.startsWith('Bearer ')) return header.slice(7);
    return req.query.token || '';
}
function requireTeacher(req, res, next) {
    const session = getTeacherSession(bearerToken(req));
    if (!session) return res.status(401).json({ error: 'دسترسی معلم لازم است.' });
    req.teacher = session;
    next();
}
// A member is either the teacher who owns this class or a student whose token
// was issued for exactly this class. This is the class-isolation check.
function requireMember(req, res, next) {
    const cls = classes.get(req.params.id);
    if (!cls) return res.status(404).json({ error: 'کلاس پیدا نشد.' });
    const token = bearerToken(req);
    const teacher = getTeacherSession(token);
    if (teacher) {
        if (teacher.id !== cls.ownerId) return res.status(403).json({ error: 'این کلاس مال معلم دیگری است.' });
        req.member = { role: 'teacher', name: teacher.name };
        req.cls = cls;
        return next();
    }
    const student = studentSessions.get(token);
    if (student && student.classId === cls.id) {
        req.member = { role: 'student', name: student.name };
        req.cls = cls;
        return next();
    }
    return res.status(403).json({ error: 'شما عضو این کلاس نیستید.' });
}

// Simple rate limiting for login and join attempts.
const attempts = new Map(); // ip -> { count, resetAt }
function rateLimit(req, res, next) {
    const now = Date.now();
    const entry = attempts.get(req.ip) || { count: 0, resetAt: now + 60000 };
    if (now > entry.resetAt) { entry.count = 0; entry.resetAt = now + 60000; }
    entry.count++;
    attempts.set(req.ip, entry);
    if (entry.count > 30) return res.status(429).json({ error: 'تلاش زیاد است؛ کمی صبر کن.' });
    next();
}

// ---------- Login (teachers and admin) ----------
// Wrong-password limit per visitor and username: 10 tries, then 10 minutes off.
const loginFails = new Map();
function loginBlocked(key) {
    const e = loginFails.get(key);
    return !!e && Date.now() < e.resetAt && e.count >= 10;
}
function loginFailed(key) {
    const now = Date.now();
    let e = loginFails.get(key);
    if (!e || now > e.resetAt) e = { count: 0, resetAt: now + 10 * 60000 };
    e.count++;
    loginFails.set(key, e);
}

app.post('/api/teacher/login', rateLimit, async (req, res) => {
    const username = String(req.body.username || '').trim().toLowerCase().slice(0, 64);
    const password = String(req.body.password || '').slice(0, 200);
    const key = req.ip + '|' + username;
    if (loginBlocked(key)) return res.status(429).json({ error: 'تلاش زیاد است؛ ده دقیقه صبر کن.' });
    const teacher = teachers.find((t) => t.username === username);
    // Always spend the same hashing time, so a wrong username is not detectable.
    const ok = teacher ? await checkPassword(password, teacher)
        : (await scrypt(password, 'x'.repeat(32), 64), false);
    if (!ok) {
        loginFailed(key);
        return res.status(401).json({ error: 'نام کاربری یا رمز اشتباه است.' });
    }
    if (teacher.disabled) return res.status(403).json({ error: 'حساب شما غیرفعال شده است؛ با مدیر تماس بگیر.' });
    loginFails.delete(key);
    const token = randomToken();
    teacherSessions.set(token, { id: teacher.id, name: teacher.displayName, createdAt: Date.now() });
    res.json({ token, name: teacher.displayName, appName: APP_NAME });
});

// ---------- Admin: define teachers ----------
function requireAdmin(req, res, next) {
    const token = bearerToken(req);
    const at = adminSessions.get(token);
    if (!at || Date.now() - at > SESSION_MS) {
        adminSessions.delete(token);
        return res.status(401).json({ error: 'دسترسی ادمین لازم است.' });
    }
    next();
}
function digest(s) { return crypto.createHash('sha256').update(String(s)).digest(); }

app.post('/api/admin/login', rateLimit, (req, res) => {
    if (!ADMIN_PASSWORD) {
        return res.status(503).json({ error: 'رمز ادمین روی سرور تنظیم نشده است (ADMIN_PASSWORD).' });
    }
    const key = 'admin|' + req.ip;
    if (loginBlocked(key)) return res.status(429).json({ error: 'تلاش زیاد است؛ ده دقیقه صبر کن.' });
    if (!crypto.timingSafeEqual(digest(req.body.password || ''), digest(ADMIN_PASSWORD))) {
        loginFailed(key);
        return res.status(401).json({ error: 'رمز ادمین اشتباه است.' });
    }
    loginFails.delete(key);
    const token = randomToken();
    adminSessions.set(token, Date.now());
    res.json({ token });
});

function readTeacherFields(body, creating) {
    const out = {};
    if (creating || body.username !== undefined) {
        out.username = String(body.username || '').trim().toLowerCase();
        if (!/^[a-z0-9_.-]{3,32}$/.test(out.username)) {
            return { error: 'نام کاربری: ۳ تا ۳۲ حرف انگلیسی کوچک، عدد، نقطه، خط تیره یا زیرخط.' };
        }
    }
    if (creating || body.displayName !== undefined) {
        out.displayName = String(body.displayName || '').trim().slice(0, 60);
        if (!out.displayName) return { error: 'نام معلم لازم است.' };
    }
    if (body.school !== undefined) out.school = String(body.school || '').trim().slice(0, 80);
    if (creating || body.password) {
        out.password = String(body.password || '');
        if (out.password.length < 6 || out.password.length > 100) {
            return { error: 'رمز باید بین ۶ تا ۱۰۰ نویسه باشد.' };
        }
    }
    return out;
}

app.get('/api/admin/teachers', requireAdmin, (req, res) => {
    res.json({ teachers: teachers.map(publicTeacher) });
});

app.post('/api/admin/teachers', requireAdmin, async (req, res) => {
    const f = readTeacherFields(req.body, true);
    if (f.error) return res.status(400).json({ error: f.error });
    if (teachers.some((t) => t.username === f.username)) {
        return res.status(409).json({ error: 'این نام کاربری قبلاً ساخته شده است.' });
    }
    const teacher = {
        id: randomToken(8), username: f.username, displayName: f.displayName, school: f.school || '',
        ...(await hashPassword(f.password)), disabled: false, createdAt: new Date().toISOString()
    };
    teachers.push(teacher);
    saveTeachers();
    res.status(201).json({ teacher: publicTeacher(teacher) });
});

app.patch('/api/admin/teachers/:id', requireAdmin, async (req, res) => {
    const teacher = teachers.find((t) => t.id === req.params.id);
    if (!teacher) return res.status(404).json({ error: 'معلم پیدا نشد.' });
    const f = readTeacherFields({ ...req.body, username: undefined }, false);
    if (f.error) return res.status(400).json({ error: f.error });
    if (f.displayName !== undefined) teacher.displayName = f.displayName;
    if (f.school !== undefined) teacher.school = f.school;
    let revoke = false;
    if (req.body.disabled !== undefined) {
        teacher.disabled = !!req.body.disabled;
        revoke = revoke || teacher.disabled;
    }
    if (f.password) {
        Object.assign(teacher, await hashPassword(f.password));
        revoke = true;
    }
    saveTeachers();
    if (revoke) revokeTeacher(teacher.id);
    res.json({ teacher: publicTeacher(teacher) });
});

app.delete('/api/admin/teachers/:id', requireAdmin, (req, res) => {
    const index = teachers.findIndex((t) => t.id === req.params.id);
    if (index < 0) return res.status(404).json({ error: 'معلم پیدا نشد.' });
    const [teacher] = teachers.splice(index, 1);
    saveTeachers();
    revokeTeacher(teacher.id);
    for (const cls of [...classes.values()]) if (cls.ownerId === teacher.id) removeClass(cls);
    res.json({ ok: true });
});

// ---------- Class management (teacher) ----------
app.get('/api/classes', requireTeacher, (req, res) => {
    res.json({ classes: [...classes.values()].filter((c) => c.ownerId === req.teacher.id).map(publicClass) });
});

app.post('/api/classes', requireTeacher, (req, res) => {
    const title = String(req.body.title || '').trim().slice(0, 120);
    const subject = String(req.body.subject || '').trim().slice(0, 120);
    if (!title) return res.status(400).json({ error: 'نام کلاس لازم است.' });
    const cls = {
        id: randomClassId(),
        code: randomClassCode(),
        title,
        subject,
        description: String(req.body.description || '').trim().slice(0, 500),
        grade: String(req.body.grade || '').trim().slice(0, 60),
        startAt: req.body.startAt || null,
        endAt: req.body.endAt || null,
        capacity: Number(req.body.capacity) > 0 ? Number(req.body.capacity) : null,
        active: true,
        teacherName: req.teacher.name,
        ownerId: req.teacher.id,
        createdAt: new Date().toISOString(),
        messages: [],
        files: new Map(),
        chatMuted: false,
        boardMode: 'file', // file | whiteboard | blackboard
        pdfPage: 1,
        lines: { file: [], whiteboard: [], blackboard: [] },
        currentFile: null,
        participants: new Map() // socketId -> { name, role, micOn, handRaised }
    };
    classes.set(cls.id, cls);
    res.status(201).json({ class: publicClass(cls) });
});

app.patch('/api/classes/:id', requireTeacher, (req, res) => {
    const cls = classes.get(req.params.id);
    if (!cls || cls.ownerId !== req.teacher.id) return res.status(404).json({ error: 'کلاس پیدا نشد.' });
    for (const field of ['title', 'subject', 'description', 'grade']) {
        if (req.body[field] !== undefined) cls[field] = String(req.body[field]).trim().slice(0, 500);
    }
    if (req.body.capacity !== undefined) {
        cls.capacity = Number(req.body.capacity) > 0 ? Number(req.body.capacity) : null;
    }
    if (req.body.startAt !== undefined) cls.startAt = req.body.startAt || null;
    if (req.body.endAt !== undefined) cls.endAt = req.body.endAt || null;
    res.json({ class: publicClass(cls) });
});

app.post('/api/classes/:id/toggle-active', requireTeacher, (req, res) => {
    const cls = classes.get(req.params.id);
    if (!cls || cls.ownerId !== req.teacher.id) return res.status(404).json({ error: 'کلاس پیدا نشد.' });
    cls.active = !cls.active;
    io.to(roomName(cls.id)).emit('class-status', { active: cls.active });
    res.json({ class: publicClass(cls) });
});

app.delete('/api/classes/:id', requireTeacher, (req, res) => {
    const cls = classes.get(req.params.id);
    if (!cls || cls.ownerId !== req.teacher.id) return res.status(404).json({ error: 'کلاس پیدا نشد.' });
    removeClass(cls);
    res.json({ ok: true });
});

// Platform overview for the teacher/admin view.
app.get('/api/admin/stats', requireAdmin, (req, res) => {
    let participants = 0, files = 0, messages = 0;
    for (const cls of classes.values()) {
        participants += cls.participants.size;
        files += cls.files.size;
        messages += cls.messages.length;
    }
    res.json({
        appName: APP_NAME,
        classCount: classes.size,
        activeClassCount: [...classes.values()].filter((c) => c.active).length,
        participantsNow: participants,
        fileCount: files,
        messageCount: messages
    });
});

// ---------- Student entry (passwordless, invite link or code) ----------
app.get('/api/classes/:id/public', (req, res) => {
    const cls = classes.get(req.params.id);
    if (!cls) return res.status(404).json({ error: 'این لینک دعوت معتبر نیست.' });
    res.json({
        class: {
            id: cls.id, title: cls.title, subject: cls.subject,
            teacherName: cls.teacherName, active: cls.active
        }
    });
});

app.post('/api/join', rateLimit, (req, res) => {
    const name = String(req.body.name || '').trim().slice(0, 60);
    if (!name) return res.status(400).json({ error: 'نامت را وارد کن.' });
    const cls = classes.get(String(req.body.classId || '')) || findClassByCode(req.body.code);
    if (!cls) return res.status(404).json({ error: 'لینک یا کد کلاس معتبر نیست.' });
    if (!cls.active) return res.status(403).json({ error: 'این کلاس در حال حاضر بسته است.' });
    if (cls.capacity && cls.participants.size >= cls.capacity) {
        return res.status(403).json({ error: 'ظرفیت این کلاس پر شده است.' });
    }
    const token = randomToken();
    studentSessions.set(token, { classId: cls.id, name, createdAt: Date.now() });
    res.json({ token, name, class: publicClass(cls) });
});

// ---------- File sharing (class-scoped, validated) ----------
const ALLOWED_FILES = {
    pdf: ['application/pdf'],
    jpg: ['image/jpeg'], jpeg: ['image/jpeg'],
    png: ['image/png'], webp: ['image/webp'],
    doc: ['application/msword'],
    docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    ppt: ['application/vnd.ms-powerpoint'],
    pptx: ['application/vnd.openxmlformats-officedocument.presentationml.presentation']
};
function fileExtension(name) {
    const parts = String(name || '').toLowerCase().split('.');
    return parts.length > 1 ? parts.pop() : '';
}
// Never trust the extension alone: check the magic bytes too.
function magicBytesOk(ext, buf) {
    if (!buf || buf.length < 4) return false;
    const hex = buf.subarray(0, 8).toString('hex');
    switch (ext) {
        case 'pdf': return buf.subarray(0, 4).toString() === '%PDF';
        case 'jpg': case 'jpeg': return hex.startsWith('ffd8ff');
        case 'png': return hex.startsWith('89504e47');
        case 'webp': return buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP';
        case 'docx': case 'pptx': return hex.startsWith('504b0304'); // zip container
        case 'doc': case 'ppt': return hex.startsWith('d0cf11e0'); // OLE container
        default: return false;
    }
}
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_FILE_BYTES, files: 1 }
});

function publicFile(file) {
    return {
        id: file.id, name: file.name, size: file.size, ext: file.ext,
        uploader: file.uploader, role: file.role, uploadedAt: file.uploadedAt
    };
}

app.get('/api/classes/:id/files', requireMember, (req, res) => {
    res.json({ files: [...req.cls.files.values()].map(publicFile) });
});

app.post('/api/classes/:id/files', requireMember, upload.single('file'), (req, res) => {
    if (req.member.role !== 'teacher') {
        return res.status(403).json({ error: 'فقط معلم می‌تواند فایل آپلود کند.' });
    }
    if (!req.cls.active && req.member.role !== 'teacher') {
        return res.status(403).json({ error: 'این کلاس بسته است.' });
    }
    if (!req.file) return res.status(400).json({ error: 'فایلی انتخاب نشده است.' });
    const ext = fileExtension(req.file.originalname);
    if (!ALLOWED_FILES[ext]) {
        return res.status(400).json({ error: 'این نوع فایل مجاز نیست. فقط PDF، عکس و فایل‌های Word و PowerPoint.' });
    }
    if (!magicBytesOk(ext, req.file.buffer)) {
        return res.status(400).json({ error: 'محتوای فایل با پسوندش همخوانی ندارد.' });
    }
    const file = {
        id: randomToken(12),
        name: req.file.originalname.slice(0, 200),
        size: req.file.size,
        ext,
        mime: ALLOWED_FILES[ext][0],
        buffer: req.file.buffer,
        uploader: req.member.name,
        role: req.member.role,
        uploadedAt: new Date().toISOString()
    };
    req.cls.files.set(file.id, file);
    req.cls.currentFile = publicFile(file);
    req.cls.boardMode = 'file';
    io.to(roomName(req.cls.id)).emit('file-added', publicFile(file));
    io.to(roomName(req.cls.id)).emit('file-shared', publicFile(file));
    io.to(roomName(req.cls.id)).emit('board-mode', 'file');
    res.status(201).json({ file: publicFile(file) });
});

app.get('/api/classes/:id/files/:fileId/download', requireMember, (req, res) => {
    const file = req.cls.files.get(req.params.fileId);
    if (!file) return res.status(404).json({ error: 'فایل پیدا نشد.' });
    const inline = req.query.inline === '1' && ['pdf', 'jpg', 'jpeg', 'png', 'webp'].includes(file.ext);
    res.setHeader('Content-Type', file.mime);
    res.setHeader('Content-Disposition',
        (inline ? 'inline' : 'attachment') + '; filename*=UTF-8\'\'' + encodeURIComponent(file.name));
    res.send(file.buffer);
});

app.delete('/api/classes/:id/files/:fileId', requireMember, (req, res) => {
    const file = req.cls.files.get(req.params.fileId);
    if (!file) return res.status(404).json({ error: 'فایل پیدا نشد.' });
    if (req.member.role !== 'teacher' && file.uploader !== req.member.name) {
        return res.status(403).json({ error: 'فقط فرستنده یا معلم می‌تواند این فایل را حذف کند.' });
    }
    req.cls.files.delete(file.id);
    if (req.cls.currentFile && req.cls.currentFile.id === file.id) {
        req.cls.currentFile = null;
        req.cls.pdfPage = 1;
    }
    io.to(roomName(req.cls.id)).emit('file-removed', { id: file.id });
    res.json({ ok: true });
});

// Invite links and the landing page are served by the single-page app.
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.get('/class/:id', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ---------- Real-time: chat + audio signaling, isolated per class ----------
function participantList(cls) {
    return [...cls.participants.entries()].map(([id, p]) => ({
        id, name: p.name, role: p.role, micOn: p.micOn,
        handRaised: p.handRaised
    }));
}
function broadcastParticipants(cls) {
    io.to(roomName(cls.id)).emit('participants', participantList(cls));
}

io.on('connection', (socket) => {
    const { token, classId } = socket.handshake.auth || {};
    const cls = classes.get(String(classId || ''));
    if (!cls) { socket.emit('join-error', 'کلاس پیدا نشد.'); socket.disconnect(true); return; }

    let me = null;
    const teacher = getTeacherSession(token);
    const student = studentSessions.get(token);
    if (teacher) {
        // A teacher only opens classes they own.
        if (cls.ownerId === teacher.id) {
            me = { name: teacher.name, role: 'teacher', micOn: false, handRaised: false };
            socket.data.teacherId = teacher.id;
        }
    } else if (student && student.classId === cls.id) {
        // A student token only ever opens its own class.
        me = { name: student.name, role: 'student', micOn: false, handRaised: false };
    }
    if (!me) { socket.emit('join-error', 'اجازه ورود به این کلاس را نداری.'); socket.disconnect(true); return; }
    if (!cls.active && me.role !== 'teacher') {
        socket.emit('join-error', 'این کلاس در حال حاضر بسته است.');
        socket.disconnect(true);
        return;
    }

    cls.participants.set(socket.id, me);
    socket.join(roomName(cls.id));
    socket.emit('joined', {
        class: publicClass(cls),
        you: { id: socket.id, name: me.name, role: me.role },
        messages: cls.messages,
        files: [...cls.files.values()].map(publicFile),
        chatMuted: cls.chatMuted,
        boardMode: cls.boardMode,
        pdfPage: cls.pdfPage,
        lines: cls.lines,
        currentFile: cls.currentFile
    });
    // Voice: the newcomer connects to everyone already in the class. TURN
    // credentials are only sent here, to people who passed the checks above.
    if (USE_LIVEKIT) {
        voiceToken(cls.id, socket.id, me.name)
            .then((voice) => socket.emit('voice-livekit', { url: LIVEKIT_URL, token: voice }))
            .catch((e) => console.error('voice token failed', e));
    } else {
        socket.emit('voice-peers', {
            iceServers: ICE_SERVERS,
            peers: [...cls.participants.keys()].filter((id) => id !== socket.id).map((id) => ({ id }))
        });
    }
    broadcastParticipants(cls);

    // Public chat (this class only)
    let lastMessageAt = 0;
    socket.on('chat-message', (text) => {
        if (cls.chatMuted && me.role !== 'teacher') return;
        const now = Date.now();
        if (now - lastMessageAt < 500) return; // gentle rate limit
        lastMessageAt = now;
        const clean = String(text || '').trim().slice(0, 1000);
        if (!clean) return;
        const msg = {
            id: randomToken(8), name: me.name, role: me.role,
            text: clean, at: new Date().toISOString()
        };
        cls.messages.push(msg);
        if (cls.messages.length > MAX_MESSAGES_KEPT) cls.messages.shift();
        io.to(roomName(cls.id)).emit('chat-message', msg);
    });

    socket.on('delete-message', (messageId) => {
        if (me.role !== 'teacher') return;
        const before = cls.messages.length;
        cls.messages = cls.messages.filter((m) => m.id !== messageId);
        if (cls.messages.length !== before) {
            io.to(roomName(cls.id)).emit('message-deleted', { id: messageId });
        }
    });

    // Teacher: close/open the chat for students.
    socket.on('toggle-chat-mute', () => {
        if (me.role !== 'teacher') return;
        cls.chatMuted = !cls.chatMuted;
        io.to(roomName(cls.id)).emit('chat-muted', cls.chatMuted);
    });

    // Reactions (like Google Meet): a few fixed emojis, shown floating to everyone.
    const REACTIONS = ['👍', '👏', '❤️', '😂', '😮', '🎉'];
    let lastReactionAt = 0;
    socket.on('reaction', (emoji) => {
        if (!REACTIONS.includes(emoji)) return;
        const now = Date.now();
        if (now - lastReactionAt < 300) return;
        lastReactionAt = now;
        io.to(roomName(cls.id)).emit('reaction', { name: me.name, emoji });
    });

    // Raised hand is only an indicator; students may speak freely.
    socket.on('raise-hand', (raised) => {
        me.handRaised = !!raised;
        broadcastParticipants(cls);
    });
    socket.on('mute-participant', (targetId) => {
        if (me.role !== 'teacher') return;
        const target = cls.participants.get(targetId);
        if (!target || target.role !== 'student') return;
        target.micOn = false;
        io.to(targetId).emit('force-mute');
        // Also mute on the media server, not only by asking the browser.
        if (livekit) {
            livekit.getParticipant(cls.id, targetId)
                .then((p) => Promise.all(p.tracks.map((tr) =>
                    livekit.mutePublishedTrack(cls.id, targetId, tr.sid, true))))
                .catch(() => {});
        }
        broadcastParticipants(cls);
    });

    // Teacher: remove a student from the class.
    socket.on('kick-user', (targetId) => {
        if (me.role !== 'teacher') return;
        const target = cls.participants.get(targetId);
        const targetSocket = io.sockets.sockets.get(targetId);
        if (!target || target.role !== 'student' || !targetSocket) return;
        cls.participants.delete(targetId);
        targetSocket.emit('kicked');
        targetSocket.leave(roomName(cls.id));
        socket.to(roomName(cls.id)).emit('voice-peer-left', { id: targetId });
        broadcastParticipants(cls);
        targetSocket.disconnect(true);
        if (livekit) livekit.removeParticipant(cls.id, targetId).catch(() => {});
    });

    // Board: file / whiteboard / blackboard. Only the teacher switches
    // the board and draws; every class keeps its own lines.
    socket.on('set-board-mode', (mode) => {
        if (me.role !== 'teacher') return;
        if (!['file', 'whiteboard', 'blackboard'].includes(mode)) return;
        cls.boardMode = mode;
        io.to(roomName(cls.id)).emit('board-mode', mode);
    });
    socket.on('draw', (line) => {
        if (me.role !== 'teacher' || !line) return;
        const clean = {
            x0: Number(line.x0), y0: Number(line.y0),
            x1: Number(line.x1), y1: Number(line.y1),
            color: String(line.color || '#e53935').slice(0, 20),
            page: Math.max(1, Math.min(9999, Number(line.page) || 1))
        };
        if ([clean.x0, clean.y0, clean.x1, clean.y1].some((n) => !Number.isFinite(n))) return;
        cls.lines[cls.boardMode].push(clean);
        if (cls.lines[cls.boardMode].length > 2000) cls.lines[cls.boardMode].shift();
        socket.to(roomName(cls.id)).emit('draw', clean);
    });
    socket.on('show-file', (fileId) => {
        if (me.role !== 'teacher') return;
        const file = cls.files.get(String(fileId || ''));
        if (!file) return;
        cls.currentFile = publicFile(file);
        cls.pdfPage = 1;
        cls.boardMode = 'file';
        socket.to(roomName(cls.id)).emit('file-shared', cls.currentFile);
        socket.to(roomName(cls.id)).emit('board-mode', 'file');
    });
    socket.on('hide-file', () => {
        if (me.role !== 'teacher') return;
        cls.currentFile = null;
        cls.pdfPage = 1;
        socket.to(roomName(cls.id)).emit('file-hidden');
    });
    socket.on('pdf-page', (page) => {
        if (me.role !== 'teacher') return;
        const p = Number(page);
        if (!Number.isFinite(p)) return;
        cls.pdfPage = Math.max(1, Math.min(9999, Math.floor(p)));
        socket.to(roomName(cls.id)).emit('pdf-page', cls.pdfPage);
    });
    socket.on('clear-board', (page) => {
        if (me.role !== 'teacher') return;
        const p = Number(page);
        if (cls.boardMode === 'file' && Number.isFinite(p) && p >= 1) {
            cls.lines.file = cls.lines.file.filter((l) => (l.page || 1) !== Math.floor(p));
            io.to(roomName(cls.id)).emit('clear-board', { mode: 'file', page: Math.floor(p) });
        } else {
            cls.lines[cls.boardMode] = [];
            io.to(roomName(cls.id)).emit('clear-board', { mode: cls.boardMode, page: null });
        }
    });

    // Audio signaling (WebRTC mesh, audio only). The server only relays
    // signals inside this class room; audio flows browser to browser and
    // is never recorded or stored.
    socket.on('voice-offer', (data) => {
        if (!data || !cls.participants.has(data.to)) return;
        io.to(data.to).emit('voice-offer', { from: socket.id, offer: data.offer });
    });
    socket.on('voice-answer', (data) => {
        if (!data || !cls.participants.has(data.to)) return;
        io.to(data.to).emit('voice-answer', { from: socket.id, answer: data.answer });
    });
    socket.on('voice-ice', (data) => {
        if (!data || !cls.participants.has(data.to)) return;
        io.to(data.to).emit('voice-ice', { from: socket.id, candidate: data.candidate });
    });
    socket.on('voice-mic', (on) => {
        me.micOn = !!on;
        broadcastParticipants(cls);
    });
    socket.on('disconnect', () => {
        cls.participants.delete(socket.id);
        socket.to(roomName(cls.id)).emit('voice-peer-left', { id: socket.id });
        broadcastParticipants(cls);
    });
});

server.listen(PORT, () => {
    console.log(USE_LIVEKIT ? 'Voice: LiveKit at ' + LIVEKIT_URL
        : 'Warning: LiveKit is not configured; voice only suits small test classes.');
    console.log(APP_NAME + ' running on http://localhost:' + PORT);
});
