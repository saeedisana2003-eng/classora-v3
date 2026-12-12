// Classora client. Nothing is saved in the browser.

const STR = {
    fa: {
        teacher: 'معلم', student: 'دانش‌آموز',
        teacherLogin: 'ورود معلم', studentLogin: 'ورود دانش‌آموز',
        yourName: 'نام شما', teacherPassword: 'رمز معلم',
        classCode: 'کد کلاس یا لینک دعوت',
        login: 'ورود', join: 'ورود به کلاس', back: 'بازگشت', logout: 'خروج',
        myClasses: 'کلاس‌های من', newClass: '+ کلاس جدید',
        className: 'نام کلاس', subject: 'درس', grade: 'پایه', capacity: 'ظرفیت',
        save: 'ذخیره', cancel: 'انصراف', editClass: 'ویرایش کلاس',
        enter: 'ورود', copyLink: 'کپی لینک', share: 'اشتراک‌گذاری',
        edit: 'ویرایش', closeClass: 'بستن کلاس', openClass: 'باز کردن کلاس',
        delete: 'حذف', active: 'فعال', closed: 'بسته',
        code: 'کد کلاس', inClass: 'نفر در کلاس',
        mic: 'میکروفن', raiseHand: 'دست بلند کردن', uploadFile: 'آپلود فایل',
        file: 'فایل', whiteboard: 'تخته سفید', blackboard: 'تخته سیاه',
        pen: 'مداد', clearBoard: 'پاک کردن تخته', closeChat: 'بستن چت',
        openChat: 'باز کردن چت', leave: 'خروج از کلاس',
        people: 'افراد کلاس', chat: 'چت', writeMessage: 'پیام بنویس…', send: 'ارسال',
        muteStudent: 'بستن میکروفن دانش‌آموز', kickStudent: 'خارج کردن از کلاس',
        download: 'دانلود', view: 'نمایش',
        linkCopied: 'لینک دعوت کپی شد ✅',
        classCreated: 'کلاس ساخته شد ✅',
        fileUploaded: 'فایل آپلود شد ✅',
        micDenied: 'میکروفن در دسترس نیست.',
        voiceFailed: 'صدا وصل نشد؛ یک بار از کلاس خارج شو و دوباره وارد شو.',
        kicked: 'معلم تو را از کلاس خارج کرد.',
        forceMuted: 'معلم میکروفنت را بست.',
        chatClosed: 'چت بسته شد.', chatOpened: 'چت باز شد.',
        classDeleted: 'این کلاس حذف شد.',
        confirmDeleteClass: 'این کلاس حذف شود؟',
        confirmDeleteFile: 'این فایل حذف شود؟',
        hello: 'سلام ',
        username: 'نام کاربری', password: 'رمز عبور',
        adminLogin: 'ورود ادمین', adminPanel: 'پنل ادمین', adminPassword: 'رمز ادمین',
        teachers: 'معلم‌ها', newTeacher: '+ معلم جدید', editTeacher: 'ویرایش معلم',
        displayName: 'نام معلم', school: 'مدرسه', generatePw: 'ساخت رمز', close: 'بستن',
        passwordKeep: 'خالی بگذار تا رمز عوض نشود.', passwordNew: 'حداقل ۶ نویسه.',
        credsNote: 'این اطلاعات را به معلم بده. رمز بعداً دیده نمی‌شود.',
        copyLogin: 'کپی اطلاعات ورود', loginCopied: 'کپی شد ✅',
        disable: 'غیرفعال کردن', enable: 'فعال کردن', disabled: 'غیرفعال',
        classesCount: 'کلاس', confirmDeleteTeacher: 'این معلم و همه کلاس‌هایش حذف شود؟',
        siteAddress: 'آدرس سایت', loginUser: 'نام کاربری', loginPass: 'رمز'
    },
    en: {
        teacher: 'Teacher', student: 'Student',
        teacherLogin: 'Teacher Login', studentLogin: 'Student Login',
        yourName: 'Your name', teacherPassword: 'Teacher password',
        classCode: 'Class code or invite link',
        login: 'Login', join: 'Join class', back: 'Back', logout: 'Logout',
        myClasses: 'My Classes', newClass: '+ New Class',
        className: 'Class name', subject: 'Subject', grade: 'Grade', capacity: 'Capacity',
        save: 'Save', cancel: 'Cancel', editClass: 'Edit Class',
        enter: 'Enter', copyLink: 'Copy link', share: 'Share',
        edit: 'Edit', closeClass: 'Close class', openClass: 'Open class',
        delete: 'Delete', active: 'Active', closed: 'Closed',
        code: 'Class code', inClass: 'in class',
        mic: 'Microphone', raiseHand: 'Raise hand', uploadFile: 'Upload file',
        file: 'File', whiteboard: 'Whiteboard', blackboard: 'Blackboard',
        pen: 'Pen', clearBoard: 'Clear board', closeChat: 'Close chat',
        openChat: 'Open chat', leave: 'Leave class',
        people: 'People', chat: 'Chat', writeMessage: 'Write a message…', send: 'Send',
        muteStudent: 'Mute student', kickStudent: 'Remove from class',
        download: 'Download', view: 'View',
        linkCopied: 'Invite link copied ✅',
        classCreated: 'Class created ✅',
        fileUploaded: 'File uploaded ✅',
        micDenied: 'Microphone not available.',
        voiceFailed: 'Voice did not connect; leave the class and join again.',
        kicked: 'The teacher removed you from the class.',
        forceMuted: 'The teacher muted your microphone.',
        chatClosed: 'Chat closed.', chatOpened: 'Chat opened.',
        classDeleted: 'This class was deleted.',
        confirmDeleteClass: 'Delete this class?',
        confirmDeleteFile: 'Delete this file?',
        hello: 'Hello ',
        username: 'Username', password: 'Password',
        adminLogin: 'Admin Login', adminPanel: 'Admin Panel', adminPassword: 'Admin password',
        teachers: 'Teachers', newTeacher: '+ New Teacher', editTeacher: 'Edit Teacher',
        displayName: 'Teacher name', school: 'School', generatePw: 'Generate password', close: 'Close',
        passwordKeep: 'Leave empty to keep the password.', passwordNew: 'At least 6 characters.',
        credsNote: 'Give this to the teacher. The password cannot be shown again.',
        copyLogin: 'Copy login details', loginCopied: 'Copied ✅',
        disable: 'Disable', enable: 'Enable', disabled: 'Disabled',
        classesCount: 'classes', confirmDeleteTeacher: 'Delete this teacher and all their classes?',
        siteAddress: 'Site', loginUser: 'Username', loginPass: 'Password'
    }
};

let lang = 'fa';
let theme = 'light';
function t(key) { return (STR[lang] && STR[lang][key]) || STR.en[key] || key; }

function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    document.querySelectorAll('[data-lang-toggle]').forEach((el) => {
        el.textContent = lang === 'fa' ? 'English' : 'فارسی';
    });
    if (state.teacherName) $('teacherHello').textContent = t('hello') + state.teacherName;
    renderClassGrid();
    renderPeople();
    updateChatMuteUi();
    if (admin.token) renderTeachers();
}
function applyTheme() {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-theme-toggle]').forEach((el) => {
        el.textContent = theme === 'light' ? '🌙' : '☀️';
    });
}
document.querySelectorAll('[data-lang-toggle]').forEach((el) =>
    el.addEventListener('click', () => { lang = lang === 'fa' ? 'en' : 'fa'; applyLang(); }));
document.querySelectorAll('[data-theme-toggle]').forEach((el) =>
    el.addEventListener('click', () => { theme = theme === 'light' ? 'dark' : 'light'; applyTheme(); }));

const state = {
    teacherToken: null,
    teacherName: '',
    classes: [],
    editingClassId: null,
    inviteClassId: null,
    socket: null,
    myToken: null,
    myClass: null,
    me: null,
    people: [],
    files: [],
    currentFile: null,
    chatMuted: false
};

const $ = (id) => document.getElementById(id);

function showView(id) {
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('hidden', v.id !== id));
    window.scrollTo(0, 0);
}
document.querySelectorAll('[data-go]').forEach((btn) =>
    btn.addEventListener('click', () => showView(btn.dataset.go)));

let toastTimer = null;
function toast(text) {
    const el = $('toast');
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3500);
}

async function api(path, options = {}, token = state.teacherToken) {
    const res = await fetch(path, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: 'Bearer ' + token } : {}),
            ...(options.headers || {})
        }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Error');
    return data;
}
function inviteLink(cls) { return window.location.origin + '/class/' + cls.id; }

// ---------- Teacher ----------
$('teacherLoginBtn').addEventListener('click', async () => {
    const err = $('teacherError');
    err.classList.add('hidden');
    try {
        const data = await api('/api/teacher/login', {
            method: 'POST',
            body: JSON.stringify({ username: $('teacherUser').value, password: $('teacherPassword').value })
        }, null);
        state.teacherToken = data.token;
        state.teacherName = data.name;
        $('teacherHello').textContent = t('hello') + data.name;
        await loadDashboard();
        showView('dashboard');
    } catch (e) {
        err.textContent = e.message;
        err.classList.remove('hidden');
    }
});
$('teacherPassword').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('teacherLoginBtn').click();
});
$('logoutBtn').addEventListener('click', () => {
    state.teacherToken = null;
    state.teacherName = '';
    state.classes = [];
    showView('landing');
});

async function loadDashboard() {
    const list = await api('/api/classes');
    state.classes = list.classes;
    renderClassGrid();
}

function renderClassGrid() {
    const grid = $('classGrid');
    if (!grid) return;
    grid.innerHTML = '';
    state.classes.forEach((cls) => {
        const card = document.createElement('div');
        card.className = 'card class-card';
        card.innerHTML = '<h3></h3><span class="badge' + (cls.active ? '' : ' off') + '">' +
            (cls.active ? t('active') : t('closed')) + '</span><div class="meta"></div>' +
            '<div class="class-actions"></div>';
        card.querySelector('h3').textContent = cls.title;
        card.querySelector('.meta').textContent =
            (cls.subject ? cls.subject + ' — ' : '') +
            t('code') + ': ' + cls.code + ' — ' + cls.participantCount + ' ' + t('inClass');
        const actions = card.querySelector('.class-actions');
        const addBtn = (label, className, handler) => {
            const b = document.createElement('button');
            b.className = 'btn btn-sm ' + className;
            b.textContent = label;
            b.addEventListener('click', handler);
            actions.appendChild(b);
        };
        addBtn(t('enter'), 'btn-primary', () => enterClass(cls, state.teacherToken));
        addBtn(t('copyLink'), 'btn-outline', async () => {
            try { await navigator.clipboard.writeText(inviteLink(cls)); toast(t('linkCopied')); }
            catch (e) { prompt(t('copyLink'), inviteLink(cls)); }
        });
        addBtn(t('share'), 'btn-outline', async () => {
            if (navigator.share) {
                try { await navigator.share({ title: cls.title, url: inviteLink(cls) }); } catch (e) { /* cancelled */ }
            } else {
                try { await navigator.clipboard.writeText(inviteLink(cls)); toast(t('linkCopied')); }
                catch (e) { prompt(t('copyLink'), inviteLink(cls)); }
            }
        });
        addBtn(t('edit'), 'btn-ghost', () => openClassModal(cls));
        addBtn(cls.active ? t('closeClass') : t('openClass'), 'btn-ghost', async () => {
            await api('/api/classes/' + cls.id + '/toggle-active', { method: 'POST' });
            await loadDashboard();
        });
        addBtn(t('delete'), 'btn-danger-ghost', async () => {
            if (!confirm(t('confirmDeleteClass'))) return;
            await api('/api/classes/' + cls.id, { method: 'DELETE' });
            await loadDashboard();
        });
        grid.appendChild(card);
    });
}

function openClassModal(cls) {
    state.editingClassId = cls ? cls.id : null;
    $('classModalTitle').textContent = cls ? t('editClass') : t('newClass');
    $('cfTitle').value = cls ? cls.title : '';
    $('cfSubject').value = cls ? cls.subject : '';
    $('cfGrade').value = cls ? cls.grade : '';
    $('cfCapacity').value = cls && cls.capacity ? cls.capacity : '';
    $('classFormError').classList.add('hidden');
    $('classModal').classList.remove('hidden');
}
$('newClassBtn').addEventListener('click', () => openClassModal(null));
$('classCancelBtn').addEventListener('click', () => $('classModal').classList.add('hidden'));
$('classSaveBtn').addEventListener('click', async () => {
    const err = $('classFormError');
    err.classList.add('hidden');
    const body = {
        title: $('cfTitle').value,
        subject: $('cfSubject').value,
        grade: $('cfGrade').value,
        capacity: $('cfCapacity').value ? Number($('cfCapacity').value) : null
    };
    try {
        if (state.editingClassId) {
            await api('/api/classes/' + state.editingClassId, { method: 'PATCH', body: JSON.stringify(body) });
        } else {
            await api('/api/classes', { method: 'POST', body: JSON.stringify(body) });
            toast(t('classCreated'));
        }
        $('classModal').classList.add('hidden');
        await loadDashboard();
    } catch (e) {
        err.textContent = e.message;
        err.classList.remove('hidden');
    }
});

// ---------- Admin: define teachers ----------
const admin = { token: null, teachers: [], editingId: null };

$('adminLoginBtn').addEventListener('click', async () => {
    const err = $('adminError');
    err.classList.add('hidden');
    try {
        const data = await api('/api/admin/login', {
            method: 'POST', body: JSON.stringify({ password: $('adminPassword').value })
        }, null);
        admin.token = data.token;
        $('adminPassword').value = '';
        await loadTeachers();
        showView('adminPanel');
    } catch (e) {
        err.textContent = e.message;
        err.classList.remove('hidden');
    }
});
$('adminPassword').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('adminLoginBtn').click();
});
$('adminLogoutBtn').addEventListener('click', () => {
    admin.token = null;
    admin.teachers = [];
    showView('adminLogin');
});

async function adminCall(path, options) { return api(path, options, admin.token); }
async function loadTeachers() {
    const data = await adminCall('/api/admin/teachers');
    admin.teachers = data.teachers;
    renderTeachers();
}
function adminError(e) {
    if (/ادمین لازم|admin/i.test(e.message)) { admin.token = null; showView('adminLogin'); }
    const el = $('adminListError');
    el.textContent = e.message;
    el.classList.remove('hidden');
}
function renderTeachers() {
    const grid = $('teacherGrid');
    if (!grid) return;
    $('adminListError').classList.add('hidden');
    grid.innerHTML = '';
    admin.teachers.forEach((tc) => {
        const card = document.createElement('div');
        card.className = 'card class-card';
        card.innerHTML = '<h3></h3><span class="badge"></span><div class="meta"></div><div class="class-actions"></div>';
        card.querySelector('h3').textContent = tc.displayName;
        const badge = card.querySelector('.badge');
        badge.textContent = tc.disabled ? t('disabled') : t('active');
        badge.classList.toggle('off', tc.disabled);
        card.querySelector('.meta').textContent = tc.username + (tc.school ? ' — ' + tc.school : '') +
            ' — ' + tc.classCount + ' ' + t('classesCount');
        const actions = card.querySelector('.class-actions');
        const add = (label, cls, fn) => {
            const b = document.createElement('button');
            b.className = 'btn btn-sm ' + cls;
            b.textContent = label;
            b.addEventListener('click', async () => {
                try { await fn(); } catch (e) { adminError(e); }
            });
            actions.appendChild(b);
        };
        add(t('edit'), 'btn-outline', () => openTeacherModal(tc));
        add(tc.disabled ? t('enable') : t('disable'), 'btn-ghost', async () => {
            await adminCall('/api/admin/teachers/' + tc.id, {
                method: 'PATCH', body: JSON.stringify({ disabled: !tc.disabled })
            });
            await loadTeachers();
        });
        add(t('delete'), 'btn-danger-ghost', async () => {
            if (!confirm(t('confirmDeleteTeacher'))) return;
            await adminCall('/api/admin/teachers/' + tc.id, { method: 'DELETE' });
            await loadTeachers();
        });
        grid.appendChild(card);
    });
}

function randomPassword() {
    const alphabet = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = crypto.getRandomValues(new Uint8Array(10));
    return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}
function openTeacherModal(tc) {
    admin.editingId = tc ? tc.id : null;
    $('teacherModalTitle').textContent = tc ? t('editTeacher') : t('newTeacher');
    $('tfUser').value = tc ? tc.username : '';
    $('tfUser').disabled = !!tc;
    $('tfName').value = tc ? tc.displayName : '';
    $('tfSchool').value = tc ? tc.school : '';
    $('tfPass').value = tc ? '' : randomPassword();
    $('tfHint').textContent = tc ? t('passwordKeep') : t('passwordNew');
    $('teacherFormError').classList.add('hidden');
    $('tForm').classList.remove('hidden');
    $('tCreds').classList.add('hidden');
    $('teacherModal').classList.remove('hidden');
}
$('newTeacherBtn').addEventListener('click', () => openTeacherModal(null));
$('tfGen').addEventListener('click', () => { $('tfPass').value = randomPassword(); });
$('tfCancel').addEventListener('click', () => $('teacherModal').classList.add('hidden'));
$('credClose').addEventListener('click', () => $('teacherModal').classList.add('hidden'));
$('tfSave').addEventListener('click', async () => {
    const err = $('teacherFormError');
    err.classList.add('hidden');
    const body = {
        username: $('tfUser').value, displayName: $('tfName').value,
        school: $('tfSchool').value, password: $('tfPass').value
    };
    try {
        if (admin.editingId) {
            await adminCall('/api/admin/teachers/' + admin.editingId, { method: 'PATCH', body: JSON.stringify(body) });
            $('teacherModal').classList.add('hidden');
        } else {
            const data = await adminCall('/api/admin/teachers', { method: 'POST', body: JSON.stringify(body) });
            $('credText').textContent = t('siteAddress') + ': ' + window.location.origin + '\n' +
                t('loginUser') + ': ' + data.teacher.username + '\n' + t('loginPass') + ': ' + body.password;
            $('tForm').classList.add('hidden');
            $('tCreds').classList.remove('hidden');
        }
        await loadTeachers();
    } catch (e) {
        err.textContent = e.message;
        err.classList.remove('hidden');
    }
});
$('credCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('credText').textContent); toast(t('loginCopied')); }
    catch (e) { /* the text is selectable */ }
});

// ---------- Student ----------
async function prepareInvite() {
    if (window.location.pathname === '/admin') { showView('adminLogin'); return; }
    const match = window.location.pathname.match(/^\/class\/(.+)$/);
    if (!match) return;
    state.inviteClassId = decodeURIComponent(match[1]);
    try {
        const data = await api('/api/classes/' + state.inviteClassId + '/public', {}, null);
        const info = $('inviteInfo');
        info.textContent = data.class.title + (data.class.subject ? ' — ' + data.class.subject : '');
        info.classList.remove('hidden');
        $('classCode').classList.add('hidden');
        showView('studentLogin');
    } catch (e) {
        toast(e.message);
    }
}

$('studentJoinBtn').addEventListener('click', async () => {
    const err = $('studentError');
    err.classList.add('hidden');
    let classId = state.inviteClassId;
    let code = '';
    const raw = $('classCode').value.trim();
    if (!classId && raw) {
        const m = raw.match(/\/class\/([A-Za-z0-9_-]+)/);
        if (m) classId = m[1];
        else code = raw;
    }
    try {
        const data = await api('/api/join', {
            method: 'POST',
            body: JSON.stringify({ name: $('studentName').value, classId, code })
        }, null);
        enterClass(data.class, data.token);
    } catch (e) {
        err.textContent = e.message;
        err.classList.remove('hidden');
    }
});
$('studentName').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('studentJoinBtn').click();
});

// ---------- Classroom ----------
function enterClass(cls, token) {
    leaveClassSocket();
    state.myClass = cls;
    state.myToken = token;
    state.files = [];
    state.currentFile = null;
    $('roomTitle').textContent = cls.title;
    $('chatBox').innerHTML = '';
    $('fileBar').innerHTML = '';
    showView('classroom');
    connectSocket();
    requestAnimationFrame(resizeCanvas);
}

function leaveClassSocket() {
    turnMicOff();
    leaveVoiceRoom();
    if (state.socket) {
        state.socket.disconnect();
        state.socket = null;
    }
}

$('leaveBtn').addEventListener('click', async () => {
    leaveClassSocket();
    state.myClass = null;
    state.me = null;
    if (state.teacherToken) {
        await loadDashboard().catch(() => {});
        showView('dashboard');
    } else {
        showView('landing');
    }
});

function setConn(online) {
    const el = $('connStatus');
    el.textContent = '●';
    el.classList.toggle('off', !online);
    el.title = online ? '' : '…';
}

function connectSocket() {
    const socket = io({ auth: { token: state.myToken, classId: state.myClass.id } });
    state.socket = socket;

    socket.on('connect', () => setConn(true));
    socket.on('disconnect', () => {
        setConn(false);
        Object.keys(voicePeers).forEach((id) => closePeer(id));
    });
    socket.on('join-error', (text) => {
        toast(text);
        leaveClassSocket();
        showView(state.teacherToken ? 'dashboard' : 'studentLogin');
    });
    socket.on('kicked', () => {
        toast(t('kicked'));
        leaveClassSocket();
        state.myClass = null;
        state.me = null;
        showView('landing');
    });

    socket.on('joined', (data) => {
        state.me = data.you;
        state.myClass = data.class;
        state.chatMuted = data.chatMuted;
        document.querySelectorAll('.teacher-only').forEach((el) =>
            el.classList.toggle('hidden', state.me.role !== 'teacher'));
        $('handBtn').classList.toggle('hidden', state.me.role !== 'student');
        $('chatBox').innerHTML = '';
        data.messages.forEach(addChatMessage);
        state.files = data.files;
        renderFileBar();
        linesByMode.file = data.lines.file || [];
        linesByMode.whiteboard = data.lines.whiteboard || [];
        linesByMode.blackboard = data.lines.blackboard || [];
        if (data.currentFile) showFile(data.currentFile);
        if (data.pdfPage) setPdfPage(data.pdfPage, false);
        setBoardMode(data.boardMode, false);
        updateChatMuteUi();
        updateMicUi();
        resizeCanvas();
        if (micOn && localStream) socket.emit('voice-mic', true);
    });

    socket.on('participants', (people) => {
        state.people = people;
        renderPeople();
    });
    socket.on('chat-message', addChatMessage);
    socket.on('reaction', (r) => floatReaction(r.name, r.emoji));
    socket.on('message-deleted', (data) => {
        const el = document.querySelector('[data-msg-id="' + data.id + '"]');
        if (el) el.remove();
    });
    socket.on('chat-muted', (muted) => {
        state.chatMuted = muted;
        updateChatMuteUi();
        toast(muted ? t('chatClosed') : t('chatOpened'));
    });
    socket.on('file-added', (file) => {
        if (!state.files.some((f) => f.id === file.id)) state.files.push(file);
        renderFileBar();
    });
    socket.on('file-shared', (file) => {
        showFile(file);
        setBoardMode('file', false);
    });
    socket.on('file-removed', (data) => {
        state.files = state.files.filter((f) => f.id !== data.id);
        if (state.currentFile && state.currentFile.id === data.id) clearDisplayedFile();
        renderFileBar();
    });
    socket.on('file-hidden', () => clearDisplayedFile());
    socket.on('board-mode', (mode) => setBoardMode(mode, false));
    socket.on('pdf-page', (page) => setPdfPage(page, false));
    socket.on('draw', (line) => {
        linesByMode[boardMode].push(line);
        if (boardMode !== 'file' || (line.page || 1) === pdfPage) drawLine(line);
    });
    socket.on('clear-board', (data) => {
        const mode = typeof data === 'string' ? data : data.mode;
        const page = typeof data === 'string' ? null : data.page;
        if (linesByMode[mode]) {
            linesByMode[mode] = page
                ? linesByMode[mode].filter((l) => (l.page || 1) !== page)
                : [];
        }
        if (mode === boardMode) redrawAll();
    });
    socket.on('class-deleted', () => {
        toast(t('classDeleted'));
        leaveClassSocket();
        showView(state.teacherToken ? 'dashboard' : 'landing');
    });
    socket.on('force-mute', () => {
        toast(t('forceMuted'));
        turnMicOff();
    });

    socket.on('voice-livekit', joinVoiceRoom);
    // Sent once on every (re)join: the newcomer calls everyone already here,
    // whether or not anyone's microphone is on yet.
    socket.on('voice-peers', (data) => {
        rtcConfig = { iceServers: data.iceServers };
        data.peers.forEach((p) => startCall(p.id));
    });
    socket.on('voice-offer', onVoiceOffer);
    socket.on('voice-answer', onVoiceAnswer);
    socket.on('voice-ice', onVoiceIce);
    socket.on('voice-peer-left', (data) => closePeer(data.id));
}

// ---------- People ----------
const MIC_ON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>';
const MIC_OFF_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/><line x1="4" y1="4" x2="20" y2="20" stroke-width="2.5"/></svg>';
const MINUS_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>';

function renderPeople() {
    const list = $('peopleList');
    if (!list) return;
    list.innerHTML = '';
    $('peopleCount').textContent = '(' + state.people.length + ')';
    state.people.forEach((person) => {
        const li = document.createElement('li');
        const mic = document.createElement('span');
        mic.className = 'mic-state ' + (person.micOn ? 'on' : 'off');
        mic.innerHTML = person.micOn ? '🎙️' : '🔇';
        li.appendChild(mic);
        const name = document.createElement('span');
        name.className = 'pname';
        name.textContent = person.name + (person.role === 'teacher' ? ' (' + t('teacher') + ')' : '');
        li.appendChild(name);
        if (person.handRaised) {
            const hand = document.createElement('span');
            hand.className = 'hand';
            hand.textContent = '✋';
            li.appendChild(hand);
        }
        if (state.me && state.me.role === 'teacher' && person.role === 'student') {
            const box = document.createElement('span');
            box.className = 'spacer';
            const mute = document.createElement('button');
            mute.className = 'mini-btn mute';
            mute.title = t('muteStudent');
            mute.innerHTML = MIC_OFF_SVG;
            mute.addEventListener('click', () => state.socket.emit('mute-participant', person.id));
            box.appendChild(mute);
            const kick = document.createElement('button');
            kick.className = 'mini-btn kick';
            kick.title = t('kickStudent');
            kick.innerHTML = MINUS_SVG;
            kick.addEventListener('click', () => state.socket.emit('kick-user', person.id));
            box.appendChild(kick);
            li.appendChild(box);
        }
        list.appendChild(li);
    });
}

// ---------- Reactions ----------
const REACTIONS = ['👍', '👏', '❤️', '😂', '😮', '🎉'];
REACTIONS.forEach((emoji) => {
    const b = document.createElement('button');
    b.textContent = emoji;
    b.addEventListener('click', () => { if (state.socket) state.socket.emit('reaction', emoji); });
    $('reactBar').appendChild(b);
});
function floatReaction(name, emoji) {
    const layer = $('reactLayer');
    while (layer.children.length > 40) layer.firstChild.remove();
    const el = document.createElement('div');
    el.className = 'react-float';
    el.style.insetInlineStart = (8 + Math.random() * 72) + '%';
    const e = document.createElement('span');
    e.className = 'e';
    e.textContent = emoji;
    const n = document.createElement('span');
    n.className = 'n';
    n.textContent = name;
    el.append(e, n);
    layer.appendChild(el);
    setTimeout(() => el.remove(), 3200);
}

// ---------- Chat ----------
function updateChatMuteUi() {
    const btn = $('muteChatBtn');
    if (!btn) return;
    btn.classList.toggle('muted', state.chatMuted);
    btn.title = state.chatMuted ? t('openChat') : t('closeChat');
    const disabled = state.chatMuted && state.me && state.me.role !== 'teacher';
    $('chatText').disabled = !!disabled;
    $('sendBtn').disabled = !!disabled;
}
$('muteChatBtn').addEventListener('click', () => {
    if (state.socket) state.socket.emit('toggle-chat-mute');
});

function addChatMessage(msg) {
    const box = $('chatBox');
    const p = document.createElement('p');
    p.className = 'msg';
    p.dataset.msgId = msg.id;
    const who = document.createElement('span');
    who.className = 'who';
    who.textContent = msg.name + ' ';
    p.appendChild(who);
    const role = document.createElement('span');
    role.className = 'role';
    role.textContent = msg.role === 'teacher' ? t('teacher') : t('student');
    p.appendChild(role);
    const time = document.createElement('span');
    time.className = 'time';
    time.textContent = ' ' + new Date(msg.at).toLocaleTimeString(
        lang === 'fa' ? 'fa-IR' : 'en-GB', { hour: '2-digit', minute: '2-digit' }) + ' ';
    p.appendChild(time);
    if (state.me && state.me.role === 'teacher') {
        const del = document.createElement('button');
        del.className = 'del';
        del.textContent = t('delete');
        del.addEventListener('click', () => state.socket.emit('delete-message', msg.id));
        p.appendChild(del);
    }
    p.appendChild(document.createElement('br'));
    const text = document.createElement('span');
    text.textContent = msg.text;
    p.appendChild(text);
    box.appendChild(p);
    box.scrollTop = box.scrollHeight;
}

function sendChat() {
    const input = $('chatText');
    const text = input.value.trim();
    if (!text || !state.socket) return;
    state.socket.emit('chat-message', text);
    input.value = '';
}
$('sendBtn').addEventListener('click', sendChat);
$('chatText').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendChat();
});

// ---------- Board ----------
let boardMode = 'file';
let penColor = '#e53935';
let penActive = false;
let pdfPage = 1;
let drawing = false;
let lastPoint = null;
const linesByMode = { file: [], whiteboard: [], blackboard: [] };
const canvas = $('board');
const ctx = canvas.getContext('2d');

function currentLines() {
    if (boardMode === 'file') {
        return linesByMode.file.filter((l) => (l.page || 1) === pdfPage);
    }
    return linesByMode[boardMode];
}
function setPenActive(on) {
    penActive = on;
    canvas.classList.toggle('pen-on', on);
    $('penBtn').classList.toggle('active', on);
}
function setPdfPage(page, emitIt) {
    pdfPage = Math.max(1, Math.floor(page) || 1);
    $('pdfPageInput').value = pdfPage;
    const frame = $('boardFrame');
    if (state.currentFile && state.currentFile.ext === 'pdf') {
        // The _p parameter forces the PDF viewer to reload at the new page;
        // changing only the #page hash is ignored by some browsers.
        frame.src = fileUrl(state.currentFile, false) + '&_p=' + pdfPage + '#page=' + pdfPage;
    }
    redrawAll();
    if (emitIt && state.socket && state.me && state.me.role === 'teacher') {
        state.socket.emit('pdf-page', pdfPage);
    }
}
function resizeCanvas() {
    const wrap = $('boardWrap');
    if (!wrap || !canvas) return;
    canvas.width = wrap.clientWidth;
    canvas.height = wrap.clientHeight;
    redrawAll();
}
function redrawAll() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    currentLines().forEach(drawLine);
}
function drawLine(line) {
    ctx.strokeStyle = line.color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(line.x0 * canvas.width, line.y0 * canvas.height);
    ctx.lineTo(line.x1 * canvas.width, line.y1 * canvas.height);
    ctx.stroke();
}
function boardPos(event) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height
    };
}
function setBoardMode(mode, emitIt) {
    boardMode = mode;
    const wrap = $('boardWrap');
    wrap.classList.remove('mode-whiteboard', 'mode-blackboard');
    if (mode === 'whiteboard') wrap.classList.add('mode-whiteboard');
    if (mode === 'blackboard') wrap.classList.add('mode-blackboard');
    const showFile = mode === 'file' && state.currentFile;
    $('boardImage').style.display =
        showFile && ['jpg', 'jpeg', 'png', 'webp'].includes(state.currentFile.ext) ? 'block' : 'none';
    $('boardFrame').classList.toggle('hidden', !(showFile && state.currentFile.ext === 'pdf'));
    const teacherFile = showFile && state.me && state.me.role === 'teacher';
    $('pdfControls').classList.toggle('hidden', !teacherFile);
    $('pdfNav').style.display = teacherFile && state.currentFile.ext === 'pdf' ? 'flex' : 'none';
    $('boardFileName').classList.toggle('hidden',
        !(showFile && !['jpg', 'jpeg', 'png', 'webp', 'pdf'].includes(state.currentFile.ext)));
    penColor = mode === 'blackboard' ? '#ffffff' : '#e53935';
    $('penColor').value = penColor;
    $('modeFileBtn').classList.toggle('active', mode === 'file');
    $('modeWhiteBtn').classList.toggle('active', mode === 'whiteboard');
    $('modeBlackBtn').classList.toggle('active', mode === 'blackboard');
    redrawAll();
    if (emitIt && state.socket && state.me && state.me.role === 'teacher') {
        state.socket.emit('set-board-mode', mode);
    }
}
$('modeFileBtn').addEventListener('click', () => setBoardMode('file', true));
$('modeWhiteBtn').addEventListener('click', () => setBoardMode('whiteboard', true));
$('modeBlackBtn').addEventListener('click', () => setBoardMode('blackboard', true));
$('penColor').addEventListener('input', (e) => { penColor = e.target.value; });
$('penBtn').addEventListener('click', () => setPenActive(!penActive));
$('pdfPrevBtn').addEventListener('click', () => setPdfPage(pdfPage - 1, true));
$('pdfNextBtn').addEventListener('click', () => setPdfPage(pdfPage + 1, true));
function goToTypedPage() {
    const p = parseInt($('pdfPageInput').value, 10);
    if (Number.isFinite(p) && p >= 1) setPdfPage(p, true);
    else $('pdfPageInput').value = pdfPage;
}
$('pdfPageInput').addEventListener('change', goToTypedPage);
$('pdfPageInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { goToTypedPage(); e.target.blur(); }
});
$('hideFileBtn').addEventListener('click', () => {
    clearDisplayedFile();
    if (state.socket) state.socket.emit('hide-file');
});
$('clearBtn').addEventListener('click', () => {
    if (boardMode === 'file') {
        linesByMode.file = linesByMode.file.filter((l) => (l.page || 1) !== pdfPage);
    } else {
        linesByMode[boardMode].length = 0;
    }
    redrawAll();
    if (state.socket) {
        state.socket.emit('clear-board', boardMode === 'file' ? pdfPage : null);
    }
});

function canDraw() { return penActive && state.me && state.me.role === 'teacher'; }
canvas.addEventListener('pointerdown', (event) => {
    if (!canDraw()) return;
    drawing = true;
    lastPoint = boardPos(event);
    canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener('pointermove', (event) => {
    if (!drawing || !canDraw() || !lastPoint) return;
    const pos = boardPos(event);
    const line = { x0: lastPoint.x, y0: lastPoint.y, x1: pos.x, y1: pos.y, color: penColor, page: pdfPage };
    linesByMode[boardMode].push(line);
    drawLine(line);
    if (state.socket) state.socket.emit('draw', line);
    lastPoint = pos;
});
window.addEventListener('pointerup', () => { drawing = false; lastPoint = null; });
new ResizeObserver(resizeCanvas).observe($('boardWrap'));
window.addEventListener('resize', resizeCanvas);

// ---------- Files ----------
function fileUrl(file, download) {
    return '/api/classes/' + state.myClass.id + '/files/' + file.id +
        '/download?token=' + encodeURIComponent(state.myToken) + (download ? '' : '&inline=1');
}
function clearDisplayedFile() {
    state.currentFile = null;
    setPenActive(false);
    pdfPage = 1;
    $('pdfPageInput').value = '1';
    $('boardImage').removeAttribute('src');
    $('boardFrame').removeAttribute('src');
    $('boardFileName').textContent = '';
    setBoardMode(boardMode, false);
}
function showFile(file) {
    state.currentFile = file;
    setPenActive(false);
    pdfPage = 1;
    $('pdfPageInput').value = '1';
    const img = $('boardImage');
    const frame = $('boardFrame');
    const nameBox = $('boardFileName');
    if (['jpg', 'jpeg', 'png', 'webp'].includes(file.ext)) {
        img.src = fileUrl(file, false);
        frame.removeAttribute('src');
        nameBox.textContent = '';
    } else if (file.ext === 'pdf') {
        frame.src = fileUrl(file, false);
        img.removeAttribute('src');
        nameBox.textContent = '';
    } else {
        nameBox.textContent = '📎 ' + file.name;
        img.removeAttribute('src');
        frame.removeAttribute('src');
    }
    setBoardMode(boardMode, false);
}

function renderFileBar() {
    const bar = $('fileBar');
    bar.innerHTML = '';
    state.files.forEach((file) => {
        const chip = document.createElement('span');
        chip.className = 'file-chip';
        const name = document.createElement('span');
        name.className = 'fname';
        name.textContent = '📎 ' + file.name;
        name.title = file.name;
        chip.appendChild(name);
        const view = document.createElement('button');
        view.textContent = t('view');
        view.addEventListener('click', () => {
            showFile(file);
            if (state.me && state.me.role === 'teacher') {
                setBoardMode('file', true);
                if (state.socket) state.socket.emit('show-file', file.id);
            } else setBoardMode('file', false);
        });
        chip.appendChild(view);
        const down = document.createElement('a');
        down.textContent = t('download');
        down.href = fileUrl(file, true);
        chip.appendChild(down);
        if (state.me && (state.me.role === 'teacher' || file.ownerName === state.me.name)) {
            const del = document.createElement('button');
            del.className = 'del';
            del.textContent = t('delete');
            del.addEventListener('click', async () => {
                if (!confirm(t('confirmDeleteFile'))) return;
                try {
                    await api('/api/classes/' + state.myClass.id + '/files/' + file.id,
                        { method: 'DELETE' }, state.myToken);
                } catch (e) { toast(e.message); }
            });
            chip.appendChild(del);
        }
        bar.appendChild(chip);
    });
}

$('fileInput').addEventListener('change', (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (file) uploadFile(file);
});
const boardWrap = $('boardWrap');
boardWrap.addEventListener('dragover', (e) => e.preventDefault());
boardWrap.addEventListener('drop', (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
});

function uploadFile(file) {
    const form = new FormData();
    form.append('file', file);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/classes/' + state.myClass.id + '/files');
    xhr.setRequestHeader('Authorization', 'Bearer ' + state.myToken);
    const progress = $('uploadProgress');
    const bar = $('uploadBar');
    progress.classList.remove('hidden');
    bar.style.width = '0%';
    xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) bar.style.width = Math.round((e.loaded / e.total) * 100) + '%';
    };
    xhr.onload = () => {
        progress.classList.add('hidden');
        let data = {};
        try { data = JSON.parse(xhr.responseText); } catch (e) { /* ignore */ }
        if (xhr.status >= 200 && xhr.status < 300) toast(t('fileUploaded'));
        else toast(data.error || 'Error');
    };
    xhr.onerror = () => {
        progress.classList.add('hidden');
        toast('Error');
    };
    xhr.send(form);
}

// ---------- Voice (audio only, free speaking) ----------
// Every pair in the class is connected as soon as the second one joins, with a
// two-way audio slot. Turning the mic on or off only swaps the track in that
// slot, so listeners never depend on their own microphone.
let rtcConfig = { iceServers: [] }; // sent by the server (STUN + TURN)
let localStream = null;
let micOn = false;
let handRaised = false;
const voicePeers = {};

function updateMicUi() {
    const btn = $('micBtn');
    btn.classList.toggle('on', micOn);
    btn.classList.toggle('off', !micOn);
}
function localTrack() {
    return localStream ? localStream.getAudioTracks()[0] : null;
}
function sendTrackToPeers() {
    publishToRoom();
    Object.values(voicePeers).forEach(({ sender }) => {
        if (sender) sender.replaceTrack(localTrack()).catch(() => {});
    });
}

async function turnMicOn() {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    } catch (e) {
        toast(t('micDenied'));
        return;
    }
    micOn = true;
    updateMicUi();
    sendTrackToPeers();
    if (state.socket) state.socket.emit('voice-mic', true);
}
function turnMicOff() {
    if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
        localStream = null;
    }
    sendTrackToPeers();
    if (micOn && state.socket) state.socket.emit('voice-mic', false);
    micOn = false;
    updateMicUi();
}
$('micBtn').addEventListener('click', () => {
    if (micOn) turnMicOff();
    else turnMicOn();
});

$('handBtn').addEventListener('click', () => {
    handRaised = !handRaised;
    $('handBtn').classList.toggle('raised', handRaised);
    if (state.socket) state.socket.emit('raise-hand', handRaised);
});

function getPeer(id) {
    if (voicePeers[id]) return voicePeers[id];
    const pc = new RTCPeerConnection(rtcConfig);
    const entry = { pc, audioEl: null, sender: null, caller: false, pendingIce: [] };
    voicePeers[id] = entry;
    pc.ontrack = (event) => {
        if (!entry.audioEl) {
            entry.audioEl = document.createElement('audio');
            entry.audioEl.autoplay = true;
            entry.audioEl.style.display = 'none';
            document.body.appendChild(entry.audioEl);
        }
        entry.audioEl.srcObject = new MediaStream([event.track]);
        entry.audioEl.play().catch(() => {});
    };
    pc.onicecandidate = (event) => {
        if (event.candidate && state.socket) {
            state.socket.emit('voice-ice', { to: id, candidate: event.candidate });
        }
    };
    // If the network path breaks, the caller negotiates a new one.
    pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' && entry.caller) {
            sendOffer(id, entry, { iceRestart: true });
        }
    };
    return entry;
}
async function sendOffer(id, entry, options) {
    try {
        await entry.pc.setLocalDescription(await entry.pc.createOffer(options));
        if (state.socket) {
            state.socket.emit('voice-offer', { to: id, offer: entry.pc.localDescription });
        }
    } catch (e) { console.warn('voice offer failed', e); }
}
function startCall(id) {
    const entry = getPeer(id);
    entry.caller = true;
    entry.sender = entry.pc.addTransceiver('audio', { direction: 'sendrecv' }).sender;
    if (localTrack()) entry.sender.replaceTrack(localTrack()).catch(() => {});
    sendOffer(id, entry);
}
function closePeer(id) {
    const entry = voicePeers[id];
    if (!entry) return;
    try { entry.pc.close(); } catch (e) { /* already closed */ }
    if (entry.audioEl) {
        entry.audioEl.srcObject = null;
        entry.audioEl.remove();
    }
    delete voicePeers[id];
}
// Network candidates can arrive before the remote description is applied.
async function flushIce(entry) {
    while (entry.pendingIce.length) {
        try { await entry.pc.addIceCandidate(entry.pendingIce.shift()); } catch (e) { /* stale */ }
    }
}
async function onVoiceOffer(data) {
    const entry = getPeer(data.from);
    try {
        await entry.pc.setRemoteDescription(data.offer);
        const transceiver = entry.pc.getTransceivers()[0];
        transceiver.direction = 'sendrecv';
        entry.sender = transceiver.sender;
        await entry.sender.replaceTrack(localTrack());
        await entry.pc.setLocalDescription();
        if (state.socket) {
            state.socket.emit('voice-answer', { to: data.from, answer: entry.pc.localDescription });
        }
        await flushIce(entry);
    } catch (e) { console.warn('voice answer failed', e); }
}
async function onVoiceAnswer(data) {
    const entry = voicePeers[data.from];
    if (!entry) return;
    try {
        await entry.pc.setRemoteDescription(data.answer);
        await flushIce(entry);
    } catch (e) { /* stale answer */ }
}
async function onVoiceIce(data) {
    // A candidate never arrives before its offer on the same socket.
    const entry = voicePeers[data.from];
    if (!entry) return;
    entry.pendingIce.push(data.candidate);
    if (entry.pc.remoteDescription) await flushIce(entry);
}
// ---------- Voice through LiveKit (used when the server has it configured) ----------
let voiceRoom = null;
let publishedTrack = null;
let publishQueue = Promise.resolve();

// Makes the room's published track match the microphone. Calls run one at a
// time so that fast on/off clicks cannot leave a track behind.
function publishToRoom() {
    publishQueue = publishQueue.then(async () => {
        const room = voiceRoom;
        if (!room || room.state !== 'connected') return;
        const track = localTrack() || null;
        if (track === publishedTrack) return;
        if (publishedTrack) await room.localParticipant.unpublishTrack(publishedTrack);
        publishedTrack = null;
        if (track) {
            await room.localParticipant.publishTrack(track, { source: LivekitClient.Track.Source.Microphone });
            publishedTrack = track;
        }
    }).catch((e) => console.warn('voice publish failed', e));
}
function leaveVoiceRoom() {
    const room = voiceRoom;
    voiceRoom = null;
    publishedTrack = null;
    if (room) room.disconnect();
}
async function joinVoiceRoom({ url, token }) {
    leaveVoiceRoom();
    const room = new LivekitClient.Room();
    voiceRoom = room;
    room.on(LivekitClient.RoomEvent.TrackSubscribed, (track) => {
        document.body.appendChild(track.attach()).dataset.voice = '1';
    });
    room.on(LivekitClient.RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((el) => el.remove());
    });
    try {
        await room.connect(url, token);
        if (voiceRoom !== room) return room.disconnect();
        publishToRoom();
    } catch (e) {
        console.warn('voice connect failed', e);
        if (voiceRoom === room) toast(t('voiceFailed'));
    }
}
document.addEventListener('click', () => {
    if (voiceRoom && !voiceRoom.canPlaybackAudio) voiceRoom.startAudio().catch(() => {});
});

// If the browser blocked autoplay, any tap on the page starts the audio.
document.addEventListener('click', () => {
    Object.values(voicePeers).forEach(({ audioEl }) => {
        if (audioEl && audioEl.paused) audioEl.play().catch(() => {});
    });
});

// ---------- Start ----------
applyLang();
applyTheme();
prepareInvite();
