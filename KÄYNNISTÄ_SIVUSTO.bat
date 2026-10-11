@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js puuttuu. Asenna Node.js ja yrita uudelleen.
  pause
  exit /b 1
)
start "DiskreettiLab-palvelin" /min cmd /c "node server.mjs"
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:4173"
