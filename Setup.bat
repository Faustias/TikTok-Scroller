@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo ==================================================
echo   TikTok Collection Scroller - First-Time Setup
echo ==================================================
echo.

REM 1. Check Node.js
where node >nul 2>&1
if errorlevel 1 (
    echo [1/3] Node.js not found. Installing via winget...
    winget install --id OpenJS.NodeJS.LTS -e --accept-package-agreements --accept-source-agreements
    if errorlevel 1 (
        echo.
        echo [ERROR] Could not install Node.js automatically.
        echo Please install Node.js LTS from https://nodejs.org/ and run Setup.bat again.
        pause
        exit /b 1
    )
    set "PATH=%ProgramFiles%\nodejs;%PATH%"
) else (
    for /f "delims=" %%v in ('node -v') do echo [1/3] Node.js found: %%v
)

REM 2. Check yt-dlp
where yt-dlp >nul 2>&1
if errorlevel 1 (
    echo [2/3] yt-dlp not found. Installing via winget...
    winget install --id yt-dlp.yt-dlp -e --accept-package-agreements --accept-source-agreements
    if errorlevel 1 (
        echo.
        echo [ERROR] Could not install yt-dlp automatically.
        echo Please install yt-dlp from https://github.com/yt-dlp/yt-dlp/releases and run Setup.bat again.
        pause
        exit /b 1
    )
    set "PATH=%LOCALAPPDATA%\Microsoft\WinGet\Links;%PATH%"
) else (
    for /f "delims=" %%v in ('yt-dlp --version') do echo [2/3] yt-dlp found: %%v
)

REM 3. Create Desktop and local shortcuts with custom icon
echo [3/3] Creating shortcut with custom icon...
powershell -NoProfile -Command "$ws = New-Object -ComObject WScript.Shell; $dir = '%~dp0'.TrimEnd('\'); $vbs = Join-Path $dir 'TikTokScroller.vbs'; $ico = Join-Path $dir 'TikTokScroller.ico'; foreach ($dest in @((Join-Path $dir 'TikTok Scroller.lnk'), (Join-Path ([Environment]::GetFolderPath('Desktop')) 'TikTok Scroller.lnk'))) { $s = $ws.CreateShortcut($dest); $s.TargetPath = 'wscript.exe'; $s.Arguments = '\"' + $vbs + '\"'; $s.WorkingDirectory = $dir; $s.IconLocation = $ico + ',0'; $s.Description = 'TikTok Collection Scroller'; $s.Save() }"

echo.
echo Setup complete! Launching TikTok Collection Scroller...
timeout /t 2 /nobreak >nul
start "" wscript.exe "%~dp0TikTokScroller.vbs"
endlocal
