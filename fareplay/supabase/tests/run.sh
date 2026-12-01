#!/usr/bin/env bash
# Tests the Supabase migration on a throwaway local Postgres 16.
# Usage: bash supabase/tests/run.sh
set -euo pipefail
cd "$(dirname "$0")/.."
PGBIN=/usr/lib/postgresql/16/bin
DIR=$(mktemp -d)
cleanup() { $PGBIN/pg_ctl -D "$DIR/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$DIR"; }
trap cleanup EXIT
if [ "$(id -u)" = 0 ]; then RUN="runuser -u postgres --"; chown postgres "$DIR"; else RUN=""; fi
$RUN $PGBIN/initdb -D "$DIR/data" -U postgres -A trust >/dev/null
$RUN $PGBIN/pg_ctl -D "$DIR/data" -o "-k $DIR -p 54329 -c listen_addresses=''" -l "$DIR/log" start >/dev/null
PSQL="psql -h $DIR -p 54329 -U postgres -v ON_ERROR_STOP=1 -q -X -o /dev/null"
$PSQL -c 'create database t' postgres
$PSQL -f tests/stub_supabase.sql t
for f in migrations/*.sql; do $PSQL -f "$f" t; done
$PSQL -f tests/test_rides.sql t
psql -h $DIR -p 54329 -U postgres -X -At -c "select json_agg(json_build_object('from', a.id, 'to', b.id, 'q', quote_trip(a.id, b.id))) from places a, places b where a.id <> b.id" t > "$DIR/quotes.json"
echo "SQL tests passed"
(cd .. && SQL_QUOTES_FILE="$DIR/quotes.json" npx vitest run src/lib/pricingParity.test.ts)
