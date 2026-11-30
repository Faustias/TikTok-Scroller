@echo off
chcp 65001 >nul
setlocal

echo Updating yt-dlp to the latest version...
echo.

yt-dlp -U
if errorlevel 1 (
    echo.
    echo Trying pip fallback...
    python -m pip install -U yt-dlp
)

echo.
echo Current yt-dlp version:
yt-dlp --version
echo.
pause
endlocal
