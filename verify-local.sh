#!/usr/bin/env bash
set -euo pipefail

server_log=$(mktemp)
node server.mjs --http 0 > "$server_log" 2>&1 &
server_pid=$!
cleanup() {
    kill "$server_pid" 2>/dev/null || true
    wait "$server_pid" 2>/dev/null || true
    rm -f "$server_log"
}
trap cleanup EXIT

endpoint=""
for attempt in {1..30}; do
    endpoint=$(sed -n 's/^Local MCP endpoint: //p' "$server_log")
    if [ -n "$endpoint" ]; then
        break
    fi
    if ! kill -0 "$server_pid" 2>/dev/null; then
        cat "$server_log" >&2
        exit 1
    fi
    sleep 0.2
done

if [ -z "$endpoint" ]; then
    cat "$server_log" >&2
    exit 1
fi

node verify.mjs "$endpoint"
for scenario in sep-2640-skills-enumeration sep-2640-skills-manifest sep-2640-skills-directory; do
    ./node_modules/.bin/conformance server --url "$endpoint" --scenario "$scenario" --spec-version 2026-07-28 --force
done
