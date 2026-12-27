#!/usr/bin/env bash
# PostgreSQL on the server (Ubuntu / Debian, e.g. AWS EC2), for this app. Run once from the project folder:
#   sudo bash scripts/setup-postgres.sh
# Installs PostgreSQL (if missing), creates the login "orbobot" with a random password and the database "orbobot"
# (only reachable from this server), writes DATABASE_URL into .env, then runs `npm run db:setup` which creates the
# tables and copies data/kv.json in, and switches the app to the login "orbobot_app" (Row-Level Security applies; the
# "orbobot" login moves to DATABASE_ADMIN_URL). Safe to run again: it keeps the existing database and passwords.
set -euo pipefail
cd "$(dirname "$0")/.."
if ! command -v psql >/dev/null 2>&1; then
  echo "Installing PostgreSQL…"; apt-get update -y && DEBIAN_FRONTEND=noninteractive apt-get install -y postgresql
fi
systemctl enable --now postgresql >/dev/null 2>&1 || service postgresql start
if grep -qE '^(DATABASE_URL|DATABASE_ADMIN_URL)=postgres(ql)?://orbobot:[^@]+@localhost' .env 2>/dev/null; then
  echo "DATABASE_URL already points to the local orbobot database — keeping it."
else
  PW=$(openssl rand -hex 18)
  if sudo -u postgres psql -tAc "select 1 from pg_roles where rolname='orbobot'" | grep -q 1; then
    sudo -u postgres psql -qc "alter role orbobot with login password '$PW'"
  else
    sudo -u postgres psql -qc "create role orbobot with login password '$PW'"
  fi
  sudo -u postgres psql -tAc "select 1 from pg_database where datname='orbobot'" | grep -q 1 || sudo -u postgres createdb -O orbobot orbobot
  URL="postgres://orbobot:$PW@localhost:5432/orbobot"
  if grep -qE '^\s*DATABASE_URL\s*=' .env 2>/dev/null; then sed -i -E "s#^\s*DATABASE_URL\s*=.*#DATABASE_URL=$URL#" .env; else echo "DATABASE_URL=$URL" >> .env; fi
  echo "✓ Database orbobot and login orbobot created; DATABASE_URL written to .env (password not shown)."
fi
# TEN-1: the app's own login "orbobot_app" (no superuser, no BYPASSRLS). Made here by the postgres admin, because the owner
# "orbobot" may not create logins. Skipped once DATABASE_URL already uses it (a re-run keeps its password).
APW=""
if ! grep -qE '^DATABASE_URL=postgres(ql)?://orbobot_app:' .env 2>/dev/null; then
  APW=$(openssl rand -hex 18)
  sudo -u postgres psql -qc "do \$\$ begin if not exists (select 1 from pg_roles where rolname='orbobot_app') then create role orbobot_app login; end if; end \$\$"
  sudo -u postgres psql -qc "alter role orbobot_app login nosuperuser nobypassrls nocreaterole nocreatedb noinherit password '$APW'"
fi
OWNER=$(stat -c %U .); sudo -u "$OWNER" env ORBOBOT_APP_PASSWORD="$APW" npm run db:setup --silent
echo "Restart the app (pm2 restart / systemctl restart / npm start) so it uses PostgreSQL."
