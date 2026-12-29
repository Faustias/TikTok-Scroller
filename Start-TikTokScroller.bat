@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

set "PORT=47832"
set "URL=http://127.0.0.1:%PORT%"

REM Check if server is already running
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri '%URL%/api/health' -TimeoutSec 1; exit 0 } catch { exit 1 }" >nul 2>&1
if errorlevel 1 (
    start "" /B node "%~dp0server.js" > "%~dp0data\server.log" 2>&1
    REM Wait up to 6 seconds for server startup
    for /L %%i in (1,1,12) do (
        powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri '%URL%/api/health' -TimeoutSec 1; exit 0 } catch { exit 1 }" >nul 2>&1
        if not errorlevel 1 goto :launch
        timeout /t 1 /nobreak >nul
    )
)

:launch
set "TAURI_APP=%~dp0pip-tauri\tt-doomscroll-pip.exe"
if exist "%TAURI_APP%" (
    set "TT_APP_MODE=1"
    set "TT_PORT=%PORT%"
    set "TT_PIP_URL=%URL%/?desktop=1"
    set "TT_WEBVIEW_DATA_DIR=%~dp0data\tauri-app-profile"
    start "" "%TAURI_APP%"
    goto :eof
)

set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"

set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if exist "%EDGE%" (
    start "" "%EDGE%" --app="%URL%" --window-size=1280,820
    goto :eof
)
if exist "%CHROME%" (
    start "" "%CHROME%" --app="%URL%" --window-size=1280,820
    goto :eof
)

start "" "%URL%"
endlocal
