@echo off
cd /d "%~dp0"
where py >nul 2>nul && (
  py server.py
  goto :eof
)
where python >nul 2>nul && (
  python server.py
  goto :eof
)
where node >nul 2>nul && (
  node server.js
  goto :eof
)
echo Could not find Python or Node.js. Install either one, then double-click again.
pause
