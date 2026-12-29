@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo ==========================================================
echo   Building TT DoomScroll PiP (Rust + Tauri v2)
echo ==========================================================
echo.

where cargo >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Rust (cargo) is not installed on this PC.
    echo Install Rust from https://rustup.rs/ (requires Visual Studio C++ Build Tools)
    echo OR push to GitHub and download the pre-built exe from GitHub Actions!
    echo.
    pause
    exit /b 1
)

cargo build --release
if errorlevel 1 (
    echo.
    echo [ERROR] Build failed. Make sure MSVC C++ Build Tools are installed.
    pause
    exit /b 1
)

echo.
echo Build complete: %~dp0target\release\tt-doomscroll-pip.exe
echo You can now select "Custom Overlay (Rust + Tauri v2)" in DoomScroll PiP settings!
pause
endlocal
