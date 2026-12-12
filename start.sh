#!/bin/sh
cd "$(dirname "$0")"
if command -v python3 >/dev/null 2>&1; then exec python3 server.py
elif command -v python >/dev/null 2>&1; then exec python server.py
elif command -v node >/dev/null 2>&1; then exec node server.js
else echo "Install Python or Node.js first."; exit 1
fi
