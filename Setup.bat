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
    echo [1/4] Node.js not found. Installing via winget...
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
    for /f "delims=" %%v in ('node -v') do echo [1/4] Node.js found: %%v
)

REM 2. Check yt-dlp
where yt-dlp >nul 2>&1
if errorlevel 1 (
    echo [2/4] yt-dlp not found. Installing via winget...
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
    for /f "delims=" %%v in ('yt-dlp --version') do echo [2/4] yt-dlp found: %%v
)

REM 3. Download DoomScroll PiP & Desktop Window module (Rust + Tauri v2) from GitHub Releases
echo [3/4] Downloading DoomScroll PiP ^& Desktop Window module (Rust)...
powershell -NoProfile -Command "try { $dest = Join-Path '%~dp0' 'pip-tauri\tt-doomscroll-pip.exe'; New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null; $rel = Invoke-RestMethod -Uri 'https://api.github.com/repos/Faustias/TikTok-Scroller/releases/latest' -Headers @{ 'User-Agent' = 'TikTokScroller-Setup' } -TimeoutSec 15; $asset = $rel.assets | Where-Object { $_.name -match 'tt-doomscroll-pip.*\.exe$' } | Select-Object -First 1; if ($asset -and $asset.browser_download_url) { Invoke-WebRequest -UseBasicParsing -Uri $asset.browser_download_url -OutFile $dest -TimeoutSec 60; Write-Host '       Rust module installed successfully.' } else { Write-Host '       [WARN] Pre-built Rust module not found in Releases yet (using Browser fallback).' } } catch { Write-Host ('       [WARN] Could not download Rust module: ' + $_.Exception.Message + ' (using Browser fallback).') }"

REM 4. Create Desktop and local shortcuts with custom icon
echo [4/4] Creating shortcut with custom icon...
powershell -NoProfile -Command "$ws = New-Object -ComObject WScript.Shell; $dir = '%~dp0'.TrimEnd('\'); $vbs = Join-Path $dir 'TikTokScroller.vbs'; $ico = Join-Path $dir 'TikTokScroller.ico'; foreach ($dest in @((Join-Path $dir 'TikTok Scroller.lnk'), (Join-Path ([Environment]::GetFolderPath('Desktop')) 'TikTok Scroller.lnk'))) { $s = $ws.CreateShortcut($dest); $s.TargetPath = 'wscript.exe'; $s.Arguments = '\"' + $vbs + '\"'; $s.WorkingDirectory = $dir; $s.IconLocation = $ico + ',0'; $s.Description = 'TikTok Collection Scroller'; $s.Save() }"

echo.
echo Setup complete! Launching TikTok Collection Scroller...
timeout /t 2 /nobreak >nul
start "" wscript.exe "%~dp0TikTokScroller.vbs"
endlocal
