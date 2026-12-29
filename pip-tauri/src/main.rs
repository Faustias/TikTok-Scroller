#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::Deserialize;
use std::collections::HashMap;
use std::env;
use std::path::PathBuf;
use std::thread;
use std::time::Duration;
use tauri::{WebviewUrl, WebviewWindowBuilder};

#[derive(Debug, Deserialize, Default, Clone)]
#[serde(rename_all = "camelCase")]
struct HotkeysConfig {
    next: Option<String>,
    prev: Option<String>,
    like: Option<String>,
    lock: Option<String>,
    play_pause: Option<String>,
    drag_resize: Option<String>,
    close_all: Option<String>,
}

#[derive(Debug, Deserialize, Default, Clone)]
#[serde(rename_all = "camelCase")]
struct DoomConfig {
    opacity: Option<f64>,
    hotkeys: Option<HotkeysConfig>,
}

#[derive(Debug, Deserialize, Default, Clone)]
#[serde(rename_all = "camelCase")]
struct DoomState {
    locked: Option<bool>,
    close_requested: Option<bool>,
    config: Option<DoomConfig>,
}

#[cfg(windows)]
mod win {
    use super::*;
    use std::ffi::c_void;
    use std::mem::size_of;
    use std::sync::atomic::{AtomicBool, AtomicI32, Ordering};
    use windows_sys::Win32::Foundation::{HWND, LPARAM, LRESULT, POINT, RECT, WPARAM};
    use windows_sys::Win32::Graphics::Dwm::{DwmSetWindowAttribute, DWMWA_WINDOW_CORNER_PREFERENCE};
    use windows_sys::Win32::UI::Input::KeyboardAndMouse::{
        GetAsyncKeyState, RegisterHotKey, UnregisterHotKey, MOD_ALT, MOD_CONTROL, MOD_NOREPEAT,
        MOD_SHIFT, MOD_WIN, VK_LBUTTON, VK_RBUTTON,
    };
    use windows_sys::Win32::UI::WindowsAndMessaging::{
        CallNextHookEx, GetCursorPos, GetWindowLongPtrW, GetWindowRect, IsIconic, IsWindow,
        IsWindowVisible, PeekMessageW, PostMessageW, SetLayeredWindowAttributes,
        SetWindowLongPtrW, SetWindowPos, SetWindowsHookExW, ShowWindow, UnhookWindowsHookEx,
        GWL_EXSTYLE, HWND_TOPMOST, LWA_ALPHA, MSG, MSLLHOOKSTRUCT, PM_REMOVE, SWP_FRAMECHANGED,
        SWP_NOACTIVATE, SWP_NOMOVE, SWP_NOSIZE, SW_SHOWNOACTIVATE, WH_MOUSE_LL, WM_CLOSE,
        WM_HOTKEY, WM_MOUSEWHEEL, WS_EX_APPWINDOW, WS_EX_LAYERED, WS_EX_TOOLWINDOW, WS_EX_TOPMOST,
        WS_EX_TRANSPARENT,
    };

    static HOLD_ACTIVE: AtomicBool = AtomicBool::new(false);
    static PENDING_WHEEL_DIR: AtomicI32 = AtomicI32::new(0);

    unsafe extern "system" fn low_level_mouse_proc(
        code: i32,
        wparam: WPARAM,
        lparam: LPARAM,
    ) -> LRESULT {
        if code >= 0 && wparam as u32 == WM_MOUSEWHEEL && HOLD_ACTIVE.load(Ordering::Relaxed) {
            let info = &*(lparam as *const MSLLHOOKSTRUCT);
            let delta = ((info.mouseData >> 16) & 0xFFFF) as u16 as i16;
            if delta < 0 {
                PENDING_WHEEL_DIR.store(1, Ordering::Relaxed);
                return 1; // swallow wheel so background app/game doesn't scroll/zoom
            } else if delta > 0 {
                PENDING_WHEEL_DIR.store(-1, Ordering::Relaxed);
                return 1;
            }
        }
        CallNextHookEx(std::ptr::null_mut(), code, wparam, lparam)
    }

    fn key_name_to_vk(k: &str) -> u32 {
        match k.trim().to_ascii_lowercase().as_str() {
            "ctrl" | "control" => 0x11,
            "alt" => 0x12,
            "shift" => 0x10,
            "down" | "arrowdown" => 0x28,
            "up" | "arrowup" => 0x26,
            "left" | "arrowleft" => 0x25,
            "right" | "arrowright" => 0x27,
            "space" => 0x20,
            "enter" => 0x0D,
            "tab" => 0x09,
            "backspace" => 0x08,
            "delete" => 0x2E,
            "insert" => 0x2D,
            "home" => 0x24,
            "end" => 0x23,
            "pageup" => 0x21,
            "pagedown" => 0x22,
            s if s.starts_with('f') && s.len() <= 3 => {
                if let Ok(n) = s[1..].parse::<u32>() {
                    if (1..=12).contains(&n) {
                        return 0x6F + n;
                    }
                }
                0
            }
            s if s.len() == 1 => {
                let b = s.as_bytes()[0].to_ascii_uppercase();
                if b.is_ascii_alphanumeric() {
                    b as u32
                } else {
                    0
                }
            }
            _ => 0,
        }
    }

    fn parse_hotkey(combo: &str) -> Option<(u32, u32)> {
        let mut mods = MOD_NOREPEAT;
        let mut vk = 0u32;
        for part in combo.split('+') {
            let p = part.trim().to_ascii_lowercase();
            match p.as_str() {
                "ctrl" | "control" => mods |= MOD_CONTROL,
                "alt" => mods |= MOD_ALT,
                "shift" => mods |= MOD_SHIFT,
                "win" | "meta" => mods |= MOD_WIN,
                _ => {
                    let v = key_name_to_vk(&p);
                    if v > 0 {
                        vk = v;
                    }
                }
            }
        }
        if vk == 0 { None } else { Some((mods, vk)) }
    }

    fn parse_hold_vks(combo: &str) -> Vec<i32> {
        combo
            .split('+')
            .map(|p| key_name_to_vk(p) as i32)
            .filter(|&v| v > 0)
            .collect()
    }

    fn is_key_down(vk: i32) -> bool {
        unsafe { (GetAsyncKeyState(vk) as u16 & 0x8000) != 0 }
    }

    fn test_hold(vks: &[i32]) -> bool {
        !vks.is_empty() && vks.iter().all(|&v| is_key_down(v))
    }

    pub fn setup_window(hwnd: HWND) {
        unsafe {
            let mut ex = GetWindowLongPtrW(hwnd, GWL_EXSTYLE);
            ex &= !(WS_EX_APPWINDOW as isize);
            ex |= (WS_EX_LAYERED | WS_EX_TOOLWINDOW | WS_EX_TOPMOST) as isize;
            SetWindowLongPtrW(hwnd, GWL_EXSTYLE, ex);

            // Native Windows 11 rounded corners (DWMWCP_ROUND = 2)
            let pref: i32 = 2;
            let _ = DwmSetWindowAttribute(
                hwnd,
                DWMWA_WINDOW_CORNER_PREFERENCE as u32,
                &pref as *const i32 as *const c_void,
                size_of::<i32>() as u32,
            );

            SetWindowPos(
                hwnd,
                HWND_TOPMOST,
                0,
                0,
                0,
                0,
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE | SWP_FRAMECHANGED,
            );
        }
    }

    fn apply_overlay(hwnd: HWND, alpha: u8, click_through: bool) {
        unsafe {
            let mut ex = GetWindowLongPtrW(hwnd, GWL_EXSTYLE);
            ex |= (WS_EX_LAYERED | WS_EX_TOOLWINDOW) as isize;
            if click_through {
                ex |= WS_EX_TRANSPARENT as isize;
            } else {
                ex &= !(WS_EX_TRANSPARENT as isize);
            }
            SetWindowLongPtrW(hwnd, GWL_EXSTYLE, ex);
            SetLayeredWindowAttributes(hwnd, 0, alpha, LWA_ALPHA);
            SetWindowPos(
                hwnd,
                HWND_TOPMOST,
                0,
                0,
                0,
                0,
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE | SWP_FRAMECHANGED,
            );
        }
    }

    fn keep_above_desktop(hwnd: HWND) {
        unsafe {
            if IsIconic(hwnd) != 0 || IsWindowVisible(hwnd) == 0 {
                ShowWindow(hwnd, SW_SHOWNOACTIVATE);
            }
            SetWindowPos(
                hwnd,
                HWND_TOPMOST,
                0,
                0,
                0,
                0,
                SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE,
            );
        }
    }

    fn send_command(base_url: &str, cmd: &str) {
        let url = format!("{}/api/doomscroll/command", base_url);
        let _ = ureq::post(&url).send_json(ureq::json!({ "command": cmd }));
    }

    pub fn run_controller_loop(hwnd_raw: isize, base_url: String) {
        let hwnd = hwnd_raw as HWND;
        setup_window(hwnd);

        let action_map: HashMap<i32, &'static str> = HashMap::from([
            (1, "next"),
            (2, "prev"),
            (3, "like"),
            (4, "toggleLock"),
            (5, "playPause"),
            (6, "closeAll"),
        ]);
        let mut registered: HashMap<i32, String> = HashMap::new();
        let mut hold_bind_str = String::from("Ctrl+Alt");
        let mut hold_vks = parse_hold_vks(&hold_bind_str);

        let mut last_alpha: i32 = -1;
        let mut last_locked = false;
        let mut temp_unlocked = false;

        // Drag state: 0=none, 1=move, 2=resize, 3=free-pending, 4=free-move
        let mut drag_mode = 0u8;
        let mut start_cur = POINT { x: 0, y: 0 };
        let mut start_rect = RECT { left: 0, top: 0, right: 0, bottom: 0 };
        let mut tick: u64 = 0;

        let mouse_hook = unsafe {
            SetWindowsHookExW(WH_MOUSE_LL, Some(low_level_mouse_proc), std::ptr::null_mut(), 0)
        };
        let mut last_wheel_tick: u64 = 0;

        loop {
            unsafe {
                if IsWindow(hwnd) == 0 {
                    break;
                }
                // 1. Poll global hotkeys & pump messages for WH_MOUSE_LL hook
                let mut msg = std::mem::zeroed::<MSG>();
                while PeekMessageW(&mut msg, std::ptr::null_mut(), 0, 0, PM_REMOVE) != 0 {
                    if msg.message == WM_HOTKEY {
                        let id = msg.wParam as i32;
                        if let Some(&action) = action_map.get(&id) {
                            if action == "closeAll" {
                                send_command(&base_url, "closeAll");
                                PostMessageW(hwnd, WM_CLOSE, 0, 0);
                            } else if action == "toggleLock" {
                                last_locked = !last_locked;
                                let a = if last_alpha >= 0 { last_alpha as u8 } else { 230 };
                                apply_overlay(hwnd, a, last_locked && !temp_unlocked);
                                send_command(&base_url, "toggleLock");
                            } else {
                                send_command(&base_url, action);
                            }
                        }
                    }
                }

                // 2. Hold-to-Move (LMB) / Resize (RMB) / Global Wheel Scroll + Free LMB drag when unlocked
                let hold_active = test_hold(&hold_vks);
                HOLD_ACTIVE.store(hold_active, Ordering::Relaxed);

                let wheel_dir = PENDING_WHEEL_DIR.swap(0, Ordering::Relaxed);
                if wheel_dir != 0 && tick.saturating_sub(last_wheel_tick) >= 14 {
                    last_wheel_tick = tick;
                    send_command(&base_url, if wheel_dir > 0 { "next" } else { "prev" });
                }
                let lmb = is_key_down(VK_LBUTTON as i32);
                let rmb = is_key_down(VK_RBUTTON as i32);
                let mut cur = POINT { x: 0, y: 0 };
                GetCursorPos(&mut cur);

                if hold_active {
                    if last_locked && !temp_unlocked {
                        temp_unlocked = true;
                        let a = if last_alpha >= 0 { last_alpha as u8 } else { 230 };
                        apply_overlay(hwnd, a, false);
                    }
                    if drag_mode == 0 || drag_mode == 3 {
                        if lmb || rmb {
                            let mut r = RECT { left: 0, top: 0, right: 0, bottom: 0 };
                            if GetWindowRect(hwnd, &mut r) != 0
                                && cur.x >= r.left - 24
                                && cur.x <= r.right + 24
                                && cur.y >= r.top - 24
                                && cur.y <= r.bottom + 24
                            {
                                drag_mode = if rmb { 2 } else { 1 };
                                start_cur = cur;
                                start_rect = r;
                            }
                        }
                    } else if drag_mode == 1 {
                        if lmb {
                            let nx = start_rect.left + (cur.x - start_cur.x);
                            let ny = start_rect.top + (cur.y - start_cur.y);
                            let w = start_rect.right - start_rect.left;
                            let h = start_rect.bottom - start_rect.top;
                            SetWindowPos(hwnd, HWND_TOPMOST, nx, ny, w, h, SWP_NOACTIVATE);
                        } else {
                            drag_mode = 0;
                        }
                    } else if drag_mode == 2 {
                        if rmb {
                            let dx = cur.x - start_cur.x;
                            let dy = cur.y - start_cur.y;
                            let start_h = start_rect.bottom - start_rect.top;
                            let delta_h = dy + ((dx as f64) * (16.0 / 9.0)).round() as i32;
                            let new_h = (start_h + delta_h).clamp(240, 1200);
                            let new_w = ((new_h as f64) * (9.0 / 16.0)).round() as i32;
                            SetWindowPos(hwnd, HWND_TOPMOST, start_rect.left, start_rect.top, new_w, new_h, SWP_NOACTIVATE);
                        } else {
                            drag_mode = 0;
                        }
                    }
                } else {
                    if temp_unlocked {
                        temp_unlocked = false;
                        let a = if last_alpha >= 0 { last_alpha as u8 } else { 230 };
                        apply_overlay(hwnd, a, last_locked);
                    }
                    if drag_mode == 1 || drag_mode == 2 {
                        drag_mode = 0;
                    }
                    if !last_locked {
                        if drag_mode == 0 && lmb {
                            let mut r = RECT { left: 0, top: 0, right: 0, bottom: 0 };
                            if GetWindowRect(hwnd, &mut r) != 0
                                && cur.x >= r.left
                                && cur.x <= r.right
                                && cur.y >= r.top + 44
                                && cur.y <= r.bottom - 54
                            {
                                drag_mode = 3;
                                start_cur = cur;
                                start_rect = r;
                            }
                        } else if drag_mode == 3 {
                            if !lmb {
                                drag_mode = 0;
                            } else if (cur.x - start_cur.x).abs() >= 5 || (cur.y - start_cur.y).abs() >= 5 {
                                drag_mode = 4;
                            }
                        } else if drag_mode == 4 {
                            if lmb {
                                let nx = start_rect.left + (cur.x - start_cur.x);
                                let ny = start_rect.top + (cur.y - start_cur.y);
                                let w = start_rect.right - start_rect.left;
                                let h = start_rect.bottom - start_rect.top;
                                SetWindowPos(hwnd, HWND_TOPMOST, nx, ny, w, h, SWP_NOACTIVATE);
                            } else {
                                drag_mode = 0;
                            }
                        }
                    } else {
                        drag_mode = 0;
                    }
                }

                // 3. Win+D / Show Desktop immunity
                if tick % 8 == 0 && drag_mode == 0 {
                    keep_above_desktop(hwnd);
                }

                // 4. Sync state & hotkeys from server.js every ~320ms
                if tick % 20 == 0 {
                    let state_url = format!("{}/api/doomscroll/state", base_url);
                    if let Ok(resp) = ureq::get(&state_url).timeout(Duration::from_secs(2)).call() {
                        if let Ok(st) = resp.into_json::<DoomState>() {
                            if st.close_requested.unwrap_or(false) {
                                PostMessageW(hwnd, WM_CLOSE, 0, 0);
                                break;
                            }
                            let cfg = st.config.unwrap_or_default();
                            let opacity = cfg.opacity.unwrap_or(0.9).clamp(0.15, 1.0);
                            let alpha = (opacity * 255.0).round() as u8;
                            let locked = st.locked.unwrap_or(false);

                            if alpha as i32 != last_alpha || locked != last_locked {
                                last_alpha = alpha as i32;
                                last_locked = locked;
                                apply_overlay(hwnd, alpha, locked && !temp_unlocked);
                            }

                            if let Some(hks) = cfg.hotkeys {
                                let pairs = [
                                    (1, hks.next.unwrap_or_default()),
                                    (2, hks.prev.unwrap_or_default()),
                                    (3, hks.like.unwrap_or_default()),
                                    (4, hks.lock.unwrap_or_default()),
                                    (5, hks.play_pause.unwrap_or_default()),
                                    (6, hks.close_all.unwrap_or_default()),
                                ];
                                for (id, combo) in pairs {
                                    if registered.get(&id).map(|s| s.as_str()) == Some(combo.as_str()) {
                                        continue;
                                    }
                                    UnregisterHotKey(std::ptr::null_mut(), id);
                                    if let Some((mods, vk)) = parse_hotkey(&combo) {
                                        RegisterHotKey(std::ptr::null_mut(), id, mods, vk);
                                    }
                                    registered.insert(id, combo);
                                }
                                if let Some(dr) = hks.drag_resize {
                                    if dr != hold_bind_str {
                                        hold_bind_str = dr;
                                        hold_vks = parse_hold_vks(&hold_bind_str);
                                    }
                                }
                            }
                        }
                    }
                }
            }

            tick = tick.wrapping_add(1);
            thread::sleep(Duration::from_millis(16));
        }

        unsafe {
            if !mouse_hook.is_null() {
                UnhookWindowsHookEx(mouse_hook);
            }
            HOLD_ACTIVE.store(false, Ordering::Relaxed);
            for id in 1..=6 {
                UnregisterHotKey(std::ptr::null_mut(), id);
            }
        }
        let _ = ureq::post(&format!("{}/api/doomscroll/helper-exited", base_url)).call();
    }
}

fn build_tiktok_clean_script(base_url: &str) -> String {
    let tpl = r#"
(() => {
  if (window.__ttCleanPipInit) return;
  window.__ttCleanPipInit = true;
  const BASE = '__BASE_URL__';
  let autoScroll = true;
  let isLocked = false;

  const injectCss = () => {
    if (document.getElementById('__tt-clean-pip-css')) return;
    const style = document.createElement('style');
    style.id = '__tt-clean-pip-css';
    style.textContent = `
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        background: #000 !important;
        overflow: hidden !important;
        scrollbar-width: none !important;
      }
      ::-webkit-scrollbar { display: none !important; }
      [data-e2e="nav-side-bar"],
      [class*="SideNav"],
      [class*="DivSideNavContainer"],
      [class*="DivSideBar"],
      [class*="Header"],
      [class*="TopBar"],
      [class*="DownloadApp"],
      [class*="GetApp"],
      [class*="Promo"],
      [class*="LoginBanner"],
      [class*="BottomBanner"],
      [class*="DivActionItemContainer"],
      [class*="SectionActionBarContainer"],
      [class*="DivFloating"],
      [data-e2e="feed-follow"],
      aside, header, nav {
        display: none !important;
        width: 0 !important;
        height: 0 !important;
        pointer-events: none !important;
      }
      main, [id="main-content-homepage_hot"], [class*="DivBodyContainer"], [class*="DivMainContainer"] {
        margin: 0 !important;
        padding: 0 !important;
        left: 0 !important;
        width: 100vw !important;
        max-width: 100vw !important;
        background: #000 !important;
      }
      [data-e2e="recommend-list-item-container"],
      [class*="DivItemContainer"],
      [class*="DivVideoContainer"],
      [class*="DivPlayerContainer"],
      [class*="DivMediaCard"] {
        margin: 0 !important;
        padding: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        max-width: 100vw !important;
        max-height: 100vh !important;
        border-radius: 0 !important;
        background: #000 !important;
      }
      video {
        width: 100vw !important;
        height: 100vh !important;
        object-fit: contain !important;
        background: #000 !important;
      }
      #__tt-pip-flash {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.9);
        z-index: 2147483647;
        padding: 8px 14px;
        border-radius: 999px;
        background: rgba(12, 14, 20, 0.82);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #fff;
        font: 700 13px system-ui, sans-serif;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.18s, transform 0.18s;
      }
      #__tt-pip-flash.show {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
      }
      #__tt-pip-lock {
        position: fixed;
        top: 8px;
        right: 8px;
        z-index: 2147483647;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(254, 44, 85, 0.82);
        color: #fff;
        font: 700 10px system-ui, sans-serif;
        pointer-events: none;
        display: none;
      }
      #__tt-pip-close {
        position: fixed;
        top: 8px;
        right: 8px;
        z-index: 2147483647;
        width: 26px;
        height: 26px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(17, 19, 27, 0.78);
        color: #fff;
        font: 700 13px system-ui, sans-serif;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.15s;
      }
      body:hover #__tt-pip-close { opacity: 1; }
      body.__tt-locked #__tt-pip-close { display: none !important; }
      body.__tt-locked #__tt-pip-lock { display: block !important; }
    `;
    (document.head || document.documentElement).appendChild(style);
  };

  let flashEl = null;
  let flashTimer = null;
  const flash = (msg) => {
    if (!flashEl) return;
    flashEl.textContent = msg;
    flashEl.classList.add('show');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => flashEl.classList.remove('show'), 900);
  };

  const ensureHud = () => {
    if (!document.body || document.getElementById('__tt-pip-flash')) return;
    flashEl = document.createElement('div');
    flashEl.id = '__tt-pip-flash';
    const lockEl = document.createElement('div');
    lockEl.id = '__tt-pip-lock';
    lockEl.textContent = '🔒 LOCKED';
    const closeBtn = document.createElement('button');
    closeBtn.id = '__tt-pip-close';
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.onclick = () => {
      fetch(BASE + '/api/doomscroll/close', { method: 'POST' }).catch(() => {});
    };
    document.body.append(flashEl, lockEl, closeBtn);
  };

  const getActiveVideo = () => {
    const vids = Array.from(document.querySelectorAll('video'));
    let best = null;
    let bestArea = -1;
    for (const v of vids) {
      const r = v.getBoundingClientRect();
      const visH = Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0));
      const visW = Math.max(0, Math.min(r.right, window.innerWidth) - Math.max(r.left, 0));
      const area = visH * visW;
      if (area > bestArea) { bestArea = area; best = v; }
    }
    return best;
  };

  const sendKey = (key, keyCode) => {
    const ev = new KeyboardEvent('keydown', { key, code: key, keyCode, which: keyCode, bubbles: true, cancelable: true });
    document.dispatchEvent(ev);
    window.dispatchEvent(ev);
  };

  const goNext = () => {
    const btn = document.querySelector('button[data-e2e="arrow-right"], button[aria-label*="next" i]');
    if (btn) btn.click();
    else sendKey('ArrowDown', 40);
  };

  const goPrev = () => {
    const btn = document.querySelector('button[data-e2e="arrow-left"], button[aria-label*="previous" i]');
    if (btn) btn.click();
    else sendKey('ArrowUp', 38);
  };

  const triggerLike = () => {
    const v = getActiveVideo();
    const container = v?.closest('[data-e2e="recommend-list-item-container"], article, [class*="DivItemContainer"]') || document;
    const likeBtn = container.querySelector('[data-e2e="like-icon"], [data-e2e="browse-like-icon"], button[aria-label*="Like" i], button[aria-label*="Нравится" i]');
    if (likeBtn) {
      (likeBtn.closest('button') || likeBtn).click();
    } else {
      sendKey('l', 76);
    }
    flash('♥ Liked');
  };

  const togglePlay = () => {
    const v = getActiveVideo();
    if (!v) return;
    if (v.paused) { v.play().catch(() => {}); flash('▶'); }
    else { v.pause(); flash('❚❚'); }
  };

  // Auto-scroll hook on active video
  const hookedVideos = new WeakSet();
  setInterval(() => {
    injectCss();
    ensureHud();
    const v = getActiveVideo();
    if (!v) return;
    v.loop = !autoScroll;
    if (!hookedVideos.has(v)) {
      hookedVideos.add(v);
      v.addEventListener('ended', () => {
        if (autoScroll) goNext();
      });
    }
  }, 500);

  // Connect to local DoomScroll SSE for global hotkeys & state
  try {
    const es = new EventSource(BASE + '/api/doomscroll/events');
    es.addEventListener('state', (ev) => {
      try {
        const st = JSON.parse(ev.data);
        autoScroll = Boolean(st.config?.autoScroll ?? true);
        isLocked = Boolean(st.locked);
        document.body?.classList.toggle('__tt-locked', isLocked);
      } catch {}
    });
    es.addEventListener('command', (ev) => {
      try {
        const d = JSON.parse(ev.data);
        if (d.command === 'next') goNext();
        else if (d.command === 'prev') goPrev();
        else if (d.command === 'like') triggerLike();
        else if (d.command === 'playPause') togglePlay();
        else if (d.command === 'toggleLock') {
          isLocked = Boolean(d.locked);
          document.body?.classList.toggle('__tt-locked', isLocked);
          flash(isLocked ? '🔒 Locked' : '🔓 Unlocked');
        }
      } catch {}
    });
  } catch {}
})();
"#;
    tpl.replace("__BASE_URL__", base_url)
}

fn main() {
    let port = env::var("TT_PORT").unwrap_or_else(|_| "47832".to_string());
    let base_url = format!("http://127.0.0.1:{}", port);
    let target_url = env::var("TT_PIP_URL").unwrap_or_else(|_| format!("{}/pip.html", base_url));
    let login_mode = env::var("TT_LOGIN_MODE").unwrap_or_default() == "1";
    let webview_data_dir = env::var("TT_WEBVIEW_DATA_DIR").ok().filter(|s| !s.trim().is_empty());

    tauri::Builder::default()
        .setup(move |app| {
            let parsed_url: tauri::Url = target_url
                .parse()
                .unwrap_or_else(|_| format!("{}/pip.html", base_url).parse().unwrap());

            let mut builder = WebviewWindowBuilder::new(app, "main", WebviewUrl::External(parsed_url));

            if let Some(dir) = webview_data_dir {
                builder = builder.data_directory(PathBuf::from(dir));
            }

            if login_mode {
                let _ = builder
                    .title("TikTok Login - TT Scroller")
                    .inner_size(480.0, 720.0)
                    .decorations(true)
                    .always_on_top(false)
                    .center()
                    .build()?;
                return Ok(());
            }

            let is_tiktok_site = target_url.contains("tiktok.com");
            builder = builder
                .title("TT DoomScroll PiP")
                .inner_size(320.0, 568.0)
                .position(80.0, 80.0)
                .decorations(false)
                .transparent(true)
                .always_on_top(true)
                .skip_taskbar(true)
                .resizable(true)
                .shadow(false);

            if is_tiktok_site {
                builder = builder.initialization_script(&build_tiktok_clean_script(&base_url));
            }

            let window = builder.build()?;

            #[cfg(windows)]
            {
                if let Ok(hwnd) = window.hwnd() {
                    let hwnd_raw = hwnd.0 as isize;
                    let url_clone = base_url.clone();
                    thread::spawn(move || {
                        win::run_controller_loop(hwnd_raw, url_clone);
                    });
                }
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running TT DoomScroll PiP");
}
