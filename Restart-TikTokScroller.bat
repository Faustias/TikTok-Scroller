@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

REM Stop only the Node.js process running this app's server.js
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Where-Object { $_.CommandLine -like '*TikTokScroller*server.js*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }" >nul 2>&1

timeout /t 1 /nobreak >nul
call "%~dp0Start-TikTokScroller.bat"
endlocal
