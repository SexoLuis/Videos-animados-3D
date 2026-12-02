#!/usr/bin/env bash
# Crea un PostgreSQL efímero, aplica las migraciones y ejecuta las pruebas SQL.
# Requiere PostgreSQL 15+ instalado localmente (initdb/pg_ctl en PATH o en /usr/lib/postgresql/*/bin).
set -euo pipefail
cd "$(dirname "$0")/.."

PGBIN="$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1 || true)"
export PATH="${PGBIN:+$PGBIN:}$PATH"

TMP="$(mktemp -d)"
PORT="${PGPORT_TEST:-54329}"
RUNAS=()
if [ "$(id -u)" = "0" ]; then
  chown -R postgres "$TMP"
  RUNAS=(runuser -u postgres --)
fi
cleanup() { "${RUNAS[@]}" pg_ctl -D "$TMP/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$TMP"; }
trap cleanup EXIT

"${RUNAS[@]}" initdb -D "$TMP/data" -U postgres --auth=trust >/dev/null
"${RUNAS[@]}" pg_ctl -D "$TMP/data" -o "-p $PORT -k $TMP -c listen_addresses=''" -w start >/dev/null

PSQL=(psql -X -q -v ON_ERROR_STOP=1 -h "$TMP" -p "$PORT" -U postgres -d postgres)
"${PSQL[@]}" -f supabase/tests/00_local_auth_stub.sql
for f in supabase/migrations/*.sql; do
  echo "→ migración $(basename "$f")"
  "${PSQL[@]}" -f "$f"
done
for f in supabase/tests/[1-9]*.sql; do
  echo "→ prueba $(basename "$f")"
  "${PSQL[@]}" -f "$f"
done
