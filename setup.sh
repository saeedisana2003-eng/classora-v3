#!/usr/bin/env bash
# Run on the server (Ubuntu/Debian) inside this folder:  sudo bash setup.sh
set -e
cd "$(dirname "$0")"
if ! command -v docker >/dev/null; then curl -fsSL https://get.docker.com | sh; fi
if [ ! -f .env ]; then
  read -rp "Main site domain (e.g. app.example.ir): " APP_DOMAIN
  read -rp "Voice domain (e.g. live.example.ir): " LIVE_DOMAIN
  cat > .env <<EOT
APP_NAME=Classora
APP_DOMAIN=$APP_DOMAIN
LIVE_DOMAIN=$LIVE_DOMAIN
ADMIN_PASSWORD=$(openssl rand -base64 12 | tr -d '/+=')
LIVEKIT_API_KEY=key$(openssl rand -hex 6)
LIVEKIT_API_SECRET=$(openssl rand -hex 24)
EOT
  chmod 600 .env
  echo "Admin password saved in .env (ADMIN_PASSWORD). Admin panel: https://$APP_DOMAIN/admin"
fi
if command -v ufw >/dev/null && ufw status | grep -q active; then
  ufw allow 80,443,7881/tcp; ufw allow 50000:52000/udp
fi
docker compose up -d --build
echo "Done. Open https://$(grep ^APP_DOMAIN .env | cut -d= -f2)"
