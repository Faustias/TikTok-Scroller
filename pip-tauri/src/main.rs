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
struct DynamicOpacityConfig {
    enabled: Option<bool>,
    hover_opacity: Option<f64>,
    idle_opacity: Option<f64>,
    in_lock: Option<bool>,
    in_unlocked: Option<bool>,
}

#[derive(Debug, Deserialize, Default, Clone)]
#[serde(rename_all = "camelCase")]
struct DoomConfig {
    opacity: Option<f64>,
    lock_and_scroll: Option<bool>,
    dynamic_opacity: Option<DynamicOpacityConfig>,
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
    use windows_sys::Win32::System::Threading::GetCurrentThreadId;
    use windows_sys::Win32::UI::Input::KeyboardAndMouse::{
        GetAsyncKeyState, RegisterHotKey, UnregisterHotKey, MOD_ALT, MOD_CONTROL, MOD_NOREPEAT,
        MOD_SHIFT, MOD_WIN, VK_LBUTTON, VK_RBUTTON,
    };
    use windows_sys::Win32::UI::WindowsAndMessaging::{
        CallNextHookEx, GetCursorPos, GetMessageW, GetWindowLongPtrW, GetWindowRect, IsIconic,
        IsWindow, IsWindowVisible, PeekMessageW, PostMessageW, PostThreadMessageW,
        SetLayeredWindowAttributes, SetWindowLongPtrW, SetWindowPos, SetWindowsHookExW, ShowWindow,
        UnhookWindowsHookEx, GWL_EXSTYLE, HHOOK, HWND_TOPMOST, LWA_ALPHA, MSG, MSLLHOOKSTRUCT,
        PM_REMOVE, SWP_FRAMECHANGED, SWP_NOACTIVATE, SWP_NOMOVE, SWP_NOSIZE, SW_SHOWNOACTIVATE,
        WH_MOUSE_LL, WM_APP, WM_CLOSE, WM_HOTKEY, WM_MOUSEWHEEL, WM_QUIT, WS_EX_APPWINDOW,
        WS_EX_LAYERED, WS_EX_TOOLWINDOW, WS_EX_TOPMOST, WS_EX_TRANSPARENT,
    };

    const WM_HOOK_ENABLE: u32 = WM_APP + 1;
    const WM_HOOK_DISABLE: u32 = WM_APP + 2;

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

    // Dedicated zero-sleep GetMessageW thread that installs WH_MOUSE_LL ONLY while Hold is pressed.
    // When Hold is released, no global mouse hook exists at all -> 100% native cursor FPS!
    fn spawn_mouse_hook_thread() -> u32 {
        let (tx, rx) = std::sync::mpsc::channel::<u32>();
        thread::spawn(move || unsafe {
            let mut msg = std::mem::zeroed::<MSG>();
            // Ensure thread message queue exists before sending thread ID
            PeekMessageW(&mut msg, std::ptr::null_mut(), 0, 0, 0);
            let tid = GetCurrentThreadId();
            let _ = tx.send(tid);

            let mut hook: HHOOK = std::ptr::null_mut();
            while GetMessageW(&mut msg, std::ptr::null_mut(), 0, 0) > 0 {
                match msg.message {
                    WM_HOOK_ENABLE => {
                        if hook.is_null() {
                            hook = SetWindowsHookExW(
                                WH_MOUSE_LL,
                                Some(low_level_mouse_proc),
                                std::ptr::null_mut(),
                                0,
                            );
                        }
                    }
                    WM_HOOK_DISABLE => {
                        if !hook.is_null() {
                            UnhookWindowsHookEx(hook);
                            hook = std::ptr::null_mut();
                        }
                    }
                    _ => {}
                }
            }
            if !hook.is_null() {
                UnhookWindowsHookEx(hook);
            }
        });
        rx.recv().unwrap_or(0)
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

    pub fn run_controller_loop(
        hwnd_raw: isize,
        base_url: String,
        webview: tauri::WebviewWindow,
        is_tiktok_site: bool,
    ) {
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

        let mut last_alpha: i32 = 230;
        let mut applied_alpha: i32 = -1;
        let mut cur_alpha: f32 = 230.0;
        let mut dyn_enabled = false;
        let mut dyn_hover_alpha: u8 = 64;
        let mut dyn_idle_alpha: u8 = 242;
        let mut dyn_in_lock = true;
        let mut dyn_in_unlocked = false;
        let mut last_locked = false;
        let mut lock_and_scroll = false;
        let mut wheel_hook_on = false;
        let mut temp_unlocked = false;
        let mut last_hold_active = false;
        let mut last_zoom: f64 = 1.0;

        // Drag state: 0=none, 1=move, 2=rmb-resize, 3=free-pending, 4=free-move, 5=TL, 6=TR, 7=BL, 8=BR corner resize
        let mut drag_mode = 0u8;
        let mut start_cur = POINT { x: 0, y: 0 };
        let mut start_rect = RECT { left: 0, top: 0, right: 0, bottom: 0 };
        let mut tick: u64 = 0;

        let detect_corner = |cur: POINT, r: RECT| -> u8 {
            let pad = 34;
            let near_l = (cur.x - r.left).abs() <= pad;
            let near_r = (cur.x - r.right).abs() <= pad;
            let near_t = (cur.y - r.top).abs() <= pad;
            let near_b = (cur.y - r.bottom).abs() <= pad;
            if near_l && near_t { 5 }
            else if near_r && near_t { 6 }
            else if near_l && near_b { 7 }
            else if near_r && near_b { 8 }
            else { 0 }
        };

        let apply_corner_resize = |hwnd: HWND, mode: u8, cur: POINT, sc: POINT, sr: RECT| {
            let dx = cur.x - sc.x;
            let dy = cur.y - sc.y;
            let start_h = (sr.bottom - sr.top).max(1);
            let delta_h = match mode {
                5 => -dy - ((dx as f64) * (16.0 / 9.0)).round() as i32, // TL
                6 => -dy + ((dx as f64) * (16.0 / 9.0)).round() as i32, // TR
                7 => dy - ((dx as f64) * (16.0 / 9.0)).round() as i32,  // BL
                _ => dy + ((dx as f64) * (16.0 / 9.0)).round() as i32,  // BR
            };
            let new_h = (start_h + delta_h).clamp(240, 1200);
            let new_w = ((new_h as f64) * (9.0 / 16.0)).round() as i32;
            let new_x = match mode {
                5 | 7 => sr.right - new_w,
                _ => sr.left,
            };
            let new_y = match mode {
                5 | 6 => sr.bottom - new_h,
                _ => sr.top,
            };
            unsafe {
                SetWindowPos(hwnd, HWND_TOPMOST, new_x, new_y, new_w, new_h, SWP_NOACTIVATE);
            }
        };

        let hook_tid = spawn_mouse_hook_thread();
        let mut last_wheel_tick: u64 = 0;

        let sync_web_flags = |wv: &tauri::WebviewWindow, locked: bool, hold: bool| {
            let js = format!(
                "if(document.body){{document.body.classList.toggle('__tt-locked',{});document.body.classList.toggle('__tt-hold-active',{});}}",
                if locked { "true" } else { "false" },
                if hold { "true" } else { "false" }
            );
            let _ = wv.eval(&js);
        };

        loop {
            unsafe {
                if IsWindow(hwnd) == 0 {
                    break;
                }
                // 1. Poll global hotkeys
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
                                let a = if applied_alpha >= 0 { applied_alpha as u8 } else { last_alpha as u8 };
                                apply_overlay(hwnd, a, last_locked && !temp_unlocked);
                                sync_web_flags(&webview, last_locked, last_hold_active);
                                send_command(&base_url, "toggleLock");
                            } else {
                                send_command(&base_url, action);
                            }
                        }
                    }
                }

                // 2. Hold-to-Move (LMB) / Resize (RMB) / Global Wheel Scroll + Free LMB drag when unlocked
                let hold_active = test_hold(&hold_vks);
                if hold_active != last_hold_active {
                    last_hold_active = hold_active;
                    sync_web_flags(&webview, last_locked, hold_active);
                }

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
                        let a = if applied_alpha >= 0 { applied_alpha as u8 } else { last_alpha as u8 };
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
                                let corner = if lmb { detect_corner(cur, r) } else { 0 };
                                // Leave top 48px bar free for opacity slider & top buttons (unless grabbing a corner or RMB resizing)
                                let in_top_controls = lmb && corner == 0 && cur.y >= r.top && cur.y <= r.top + 48;
                                if !in_top_controls {
                                    drag_mode = if rmb { 2 } else if corner != 0 { corner } else { 1 };
                                    start_cur = cur;
                                    start_rect = r;
                                }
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
                    } else if (5..=8).contains(&drag_mode) {
                        if lmb {
                            apply_corner_resize(hwnd, drag_mode, cur, start_cur, start_rect);
                        } else {
                            drag_mode = 0;
                        }
                    }
                } else {
                    if temp_unlocked {
                        temp_unlocked = false;
                        let a = if applied_alpha >= 0 { applied_alpha as u8 } else { last_alpha as u8 };
                        apply_overlay(hwnd, a, last_locked);
                    }
                    if drag_mode == 1 || drag_mode == 2 {
                        drag_mode = 0;
                    }
                    if !last_locked {
                        if drag_mode == 0 && lmb {
                            let mut r = RECT { left: 0, top: 0, right: 0, bottom: 0 };
                            if GetWindowRect(hwnd, &mut r) != 0 {
                                let corner = detect_corner(cur, r);
                                if corner != 0 {
                                    drag_mode = corner;
                                    start_cur = cur;
                                    start_rect = r;
                                } else if cur.x >= r.left
                                    && cur.x <= r.right
                                    && cur.y >= r.top + 44
                                    && cur.y <= r.bottom - 54
                                {
                                    drag_mode = 3;
                                    start_cur = cur;
                                    start_rect = r;
                                }
                            }
                        } else if (5..=8).contains(&drag_mode) {
                            if lmb {
                                apply_corner_resize(hwnd, drag_mode, cur, start_cur, start_rect);
                            } else {
                                drag_mode = 0;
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

                // 2b. Dynamic Opacity + Lock-and-Scroll wheel hook + Native WebView2 responsive zoom
                let mut wr = RECT { left: 0, top: 0, right: 0, bottom: 0 };
                let has_rect = GetWindowRect(hwnd, &mut wr) != 0;
                let hovered = has_rect
                    && cur.x >= wr.left
                    && cur.x <= wr.right
                    && cur.y >= wr.top
                    && cur.y <= wr.bottom;

                // Enable dedicated zero-sleep wheel hook ONLY when Hold is pressed OR (Lock & Scroll + Locked + hovering over PiP)
                let want_wheel_hook = hold_active || (lock_and_scroll && last_locked && hovered);
                if want_wheel_hook != wheel_hook_on {
                    wheel_hook_on = want_wheel_hook;
                    HOLD_ACTIVE.store(want_wheel_hook, Ordering::Relaxed);
                    if hook_tid != 0 {
                        let msg_id = if want_wheel_hook { WM_HOOK_ENABLE } else { WM_HOOK_DISABLE };
                        PostThreadMessageW(hook_tid, msg_id, 0, 0);
                    }
                }

                if is_tiktok_site && has_rect && (tick % 6 == 0 || drag_mode == 2 || (5..=8).contains(&drag_mode)) {
                    let sf = webview.scale_factor().unwrap_or(1.0).max(0.5);
                    let logical_w = ((wr.right - wr.left) as f64) / sf;
                    let desired_zoom = if logical_w < 560.0 {
                        ((logical_w / 560.0).clamp(0.45, 1.0) * 50.0).round() / 50.0
                    } else {
                        1.0
                    };
                    if (desired_zoom - last_zoom).abs() >= 0.015 {
                        last_zoom = desired_zoom;
                        let _ = webview.set_zoom(desired_zoom);
                    }
                }

                let use_dyn = dyn_enabled && ((last_locked && dyn_in_lock) || (!last_locked && dyn_in_unlocked));
                let target_alpha: f32 = if use_dyn {
                    if hold_active || drag_mode != 0 {
                        dyn_idle_alpha as f32
                    } else if hovered {
                        dyn_hover_alpha as f32
                    } else {
                        dyn_idle_alpha as f32
                    }
                } else {
                    last_alpha.clamp(12, 255) as f32
                };
                let diff = target_alpha - cur_alpha;
                if diff.abs() <= 22.0 {
                    cur_alpha = target_alpha;
                } else {
                    cur_alpha += diff.signum() * 22.0;
                }
                let next_alpha = cur_alpha.round().clamp(12.0, 255.0) as u8;
                if next_alpha as i32 != applied_alpha {
                    applied_alpha = next_alpha as i32;
                    SetLayeredWindowAttributes(hwnd, 0, next_alpha, LWA_ALPHA);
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
                            lock_and_scroll = cfg.lock_and_scroll.unwrap_or(false);

                            if let Some(d) = cfg.dynamic_opacity {
                                dyn_enabled = d.enabled.unwrap_or(false);
                                dyn_hover_alpha = (d.hover_opacity.unwrap_or(0.25).clamp(0.05, 1.0) * 255.0).round() as u8;
                                dyn_idle_alpha = (d.idle_opacity.unwrap_or(0.95).clamp(0.10, 1.0) * 255.0).round() as u8;
                                dyn_in_lock = d.in_lock.unwrap_or(true);
                                dyn_in_unlocked = d.in_unlocked.unwrap_or(false);
                            }

                            last_alpha = alpha as i32;
                            if locked != last_locked || applied_alpha < 0 {
                                last_locked = locked;
                                let a = if applied_alpha >= 0 { applied_alpha as u8 } else { alpha };
                                apply_overlay(hwnd, a, locked && !temp_unlocked);
                                sync_web_flags(&webview, last_locked, last_hold_active);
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
            if hook_tid != 0 {
                PostThreadMessageW(hook_tid, WM_HOOK_DISABLE, 0, 0);
                PostThreadMessageW(hook_tid, WM_QUIT, 0, 0);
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
  let autoSkipEndedLives = true;
  let dynOpacityEnabled = false;
  let isLocked = false;
  let showSidebar = false;
  let liveSkipCooldownUntil = 0;

  const injectCss = () => {
    if (document.getElementById('__tt-clean-pip-css')) return;
    const style = document.createElement('style');
    style.id = '__tt-clean-pip-css';
    style.textContent = `
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        background: #000 !important;
        overflow-x: hidden !important;
        scrollbar-width: none !important;
      }
      ::-webkit-scrollbar { display: none !important; }
      body:not(.__tt-show-sidebar) [data-tt-sidebar="1"] {
        display: none !important;
        width: 0 !important;
        min-width: 0 !important;
        pointer-events: none !important;
      }
      body:not(.__tt-show-sidebar) [data-tt-main-col="1"] {
        margin-left: 0 !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        left: 0 !important;
        width: 100vw !important;
        max-width: 100vw !important;
        min-width: 0 !important;
      }
      [class*="DownloadApp"],
      [class*="GetApp"],
      [class*="Promo"],
      [class*="LoginBanner"],
      [class*="BottomBanner"] {
        display: none !important;
      }
      video {
        width: 100% !important;
        height: 100% !important;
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
        background: rgba(12, 14, 20, 0.84);
        border: 1px solid rgba(255, 255, 255, 0.22);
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
      #__tt-pip-top-bar {
        position: fixed;
        top: 8px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 2147483647;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 5px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(15, 17, 25, 0.8);
        backdrop-filter: blur(12px);
        opacity: 0;
        transition: opacity 0.15s;
      }
      #__tt-pip-opacity {
        width: 58px;
        height: 4px;
        accent-color: #fe2c55;
        cursor: pointer;
      }
      #__tt-pip-dyn-btn,
      #__tt-pip-lock,
      #__tt-pip-close {
        height: 24px;
        padding: 0 7px;
        border-radius: 7px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
        font: 700 11px system-ui, sans-serif;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 3px;
        transition: background 0.15s, border-color 0.15s, color 0.15s;
      }
      #__tt-pip-close {
        width: 24px;
        padding: 0;
        font-size: 12px;
      }
      #__tt-pip-dyn-btn[aria-pressed="true"] {
        background: rgba(37, 244, 238, 0.22);
        border-color: rgba(37, 244, 238, 0.65);
        color: #25f4ee;
      }
      #__tt-pip-lock:hover,
      #__tt-pip-close:hover {
        background: rgba(254, 44, 85, 0.85);
        border-color: rgba(254, 44, 85, 0.95);
      }
      body.__tt-locked #__tt-pip-lock {
        background: rgba(254, 44, 85, 0.86);
        border-color: rgba(254, 44, 85, 0.95);
      }
      .__tt-corner-arrow {
        position: fixed;
        z-index: 2147483647;
        width: 24px;
        height: 24px;
        border-radius: 7px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        background: rgba(17, 19, 27, 0.9);
        color: #e6ebf5;
        font: 700 13px system-ui, sans-serif;
        display: grid;
        place-items: center;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.14s ease, transform 0.14s ease;
      }
      .__tt-corner-arrow.tl { top: 6px; left: 6px; }
      .__tt-corner-arrow.tr { top: 6px; right: 6px; }
      .__tt-corner-arrow.bl { bottom: 6px; left: 6px; }
      .__tt-corner-arrow.br { bottom: 6px; right: 6px; }
      .__tt-corner-arrow.near {
        opacity: 1 !important;
      }
      #__tt-pip-sidebar-btn {
        position: fixed;
        top: 50%;
        left: 6px;
        transform: translateY(-50%);
        z-index: 2147483647;
        width: 24px;
        height: 44px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(17, 19, 27, 0.78);
        color: #fff;
        font: 700 16px system-ui, sans-serif;
        cursor: pointer;
        display: grid;
        place-items: center;
        opacity: 0;
        transition: opacity 0.15s, left 0.15s, background 0.15s;
      }
      #__tt-pip-sidebar-btn:hover {
        background: rgba(254, 44, 85, 0.85);
      }
      body.__tt-show-sidebar #__tt-pip-sidebar-btn {
        left: 78px;
      }
      body:hover #__tt-pip-top-bar,
      body:hover #__tt-pip-sidebar-btn,
      body.__tt-hold-active #__tt-pip-top-bar,
      body.__tt-hold-active #__tt-pip-sidebar-btn { opacity: 1 !important; }
      /* Pure-video Lock mode: hide every UI element that is NOT video/canvas and does NOT contain video/canvas.
         Never sets opacity:0 or visibility:hidden on video ancestors, so Chromium GPU compositor never culls <video>! */
      body.__tt-locked:not(.__tt-hold-active) *:not(video):not(:has(video)):not(canvas):not(:has(canvas)):not(#__tt-pip-flash) {
        opacity: 0 !important;
        pointer-events: none !important;
      }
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

  let sidebarBtn = null;
  let sidebarCollapseTimer = null;
  const updateSidebarUI = () => {
    document.body?.classList.toggle('__tt-show-sidebar', showSidebar);
    if (sidebarBtn) sidebarBtn.textContent = showSidebar ? '‹' : '›';
  };
  const syncSidebarLockCollapse = () => {
    const holding = Boolean(document.body?.classList.contains('__tt-hold-active'));
    if (isLocked && !holding && showSidebar) {
      if (!sidebarCollapseTimer) {
        sidebarCollapseTimer = setTimeout(() => {
          sidebarCollapseTimer = null;
          const stillHolding = Boolean(document.body?.classList.contains('__tt-hold-active'));
          if (isLocked && !stillHolding && showSidebar) {
            showSidebar = false;
            updateSidebarUI();
          }
        }, 1000);
      }
    } else if (sidebarCollapseTimer) {
      clearTimeout(sidebarCollapseTimer);
      sidebarCollapseTimer = null;
    }
  };

  let lockBtnEl = null;
  let dynBtnEl = null;
  let opacityEl = null;
  let cornerEls = {};
  const updateLockBtnUI = () => {
    if (!lockBtnEl) return;
    lockBtnEl.textContent = isLocked ? '🔒' : '🔓';
    lockBtnEl.title = isLocked ? 'Unlock PiP' : 'Lock PiP (click-through)';
  };
  const updateDynBtnUI = () => {
    if (!dynBtnEl) return;
    dynBtnEl.setAttribute('aria-pressed', dynOpacityEnabled ? 'true' : 'false');
    dynBtnEl.title = dynOpacityEnabled ? 'Dynamic Opacity: ON' : 'Dynamic Opacity: OFF';
  };

  const ensureHud = () => {
    if (!document.body || document.getElementById('__tt-pip-flash')) return;
    flashEl = document.createElement('div');
    flashEl.id = '__tt-pip-flash';

    const topBar = document.createElement('div');
    topBar.id = '__tt-pip-top-bar';

    dynBtnEl = document.createElement('button');
    dynBtnEl.id = '__tt-pip-dyn-btn';
    dynBtnEl.type = 'button';
    dynBtnEl.textContent = '◐ Dyn';
    updateDynBtnUI();
    dynBtnEl.onclick = (e) => {
      e.stopPropagation();
      dynOpacityEnabled = !dynOpacityEnabled;
      updateDynBtnUI();
      fetch(BASE + '/api/doomscroll/config', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dynamicOpacity: { enabled: dynOpacityEnabled } }),
      }).catch(() => {});
      flash(dynOpacityEnabled ? '◐ Dynamic Opacity ON' : '◐ Dynamic Opacity OFF');
    };

    opacityEl = document.createElement('input');
    opacityEl.id = '__tt-pip-opacity';
    opacityEl.type = 'range';
    opacityEl.min = '0.15';
    opacityEl.max = '1';
    opacityEl.step = '0.05';
    opacityEl.value = '0.9';
    opacityEl.title = 'PiP Opacity';
    opacityEl.oninput = (e) => {
      e.stopPropagation();
      fetch(BASE + '/api/doomscroll/config', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ opacity: Number(opacityEl.value) }),
      }).catch(() => {});
    };

    lockBtnEl = document.createElement('button');
    lockBtnEl.id = '__tt-pip-lock';
    lockBtnEl.type = 'button';
    updateLockBtnUI();
    lockBtnEl.onclick = (e) => {
      e.stopPropagation();
      fetch(BASE + '/api/doomscroll/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: 'toggleLock' }),
      }).catch(() => {});
    };

    const closeBtn = document.createElement('button');
    closeBtn.id = '__tt-pip-close';
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.onclick = (e) => {
      e.stopPropagation();
      fetch(BASE + '/api/doomscroll/close', { method: 'POST' }).catch(() => {});
    };

    topBar.append(dynBtnEl, opacityEl, lockBtnEl, closeBtn);

    sidebarBtn = document.createElement('button');
    sidebarBtn.id = '__tt-pip-sidebar-btn';
    sidebarBtn.type = 'button';
    sidebarBtn.title = 'Toggle TikTok sidebar';
    sidebarBtn.textContent = '›';
    sidebarBtn.onclick = (e) => {
      e.stopPropagation();
      showSidebar = !showSidebar;
      updateSidebarUI();
    };

    const mkCorner = (cls, sym) => {
      const d = document.createElement('div');
      d.className = '__tt-corner-arrow ' + cls;
      d.textContent = sym;
      return d;
    };
    cornerEls = {
      tl: mkCorner('tl', '↖'),
      tr: mkCorner('tr', '↗'),
      bl: mkCorner('bl', '↙'),
      br: mkCorner('br', '↘'),
    };
    window.addEventListener('pointermove', (e) => {
      const pad = 48;
      const w = window.innerWidth;
      const h = window.innerHeight;
      cornerEls.tl.classList.toggle('near', e.clientX <= pad && e.clientY <= pad);
      cornerEls.tr.classList.toggle('near', e.clientX >= w - pad && e.clientY <= pad);
      cornerEls.bl.classList.toggle('near', e.clientX <= pad && e.clientY >= h - pad);
      cornerEls.br.classList.toggle('near', e.clientX >= w - pad && e.clientY >= h - pad);
    });
    window.addEventListener('pointerleave', () => {
      Object.values(cornerEls).forEach((c) => c.classList.remove('near'));
    });

    document.body.append(flashEl, topBar, sidebarBtn, cornerEls.tl, cornerEls.tr, cornerEls.bl, cornerEls.br);
  };

  // Dynamically tag TikTok's left sidebar & main feed container (resilient to hashed CSS class names)
  const tagTikTokLayout = () => {
    if (!document.body) return;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const candidates = document.querySelectorAll('aside, nav, [data-e2e="nav-side-bar"], [class*="SideNav"], [class*="DivSideNav"], [class*="Sidenav"], div');
    for (const el of candidates) {
      if (el.id && el.id.startsWith('__tt-')) continue;
      if (el.getAttribute('data-tt-sidebar') === '1') continue;
      const r = el.getBoundingClientRect();
      if (r.width >= 48 && r.width <= 120 && r.left <= 6 && r.height >= vh * 0.55) {
        if (el.querySelector('a[href="/foryou"], a[href="/"], [data-e2e="nav-foryou"], [data-e2e="tiktok-logo"], svg')) {
          el.setAttribute('data-tt-sidebar', '1');
        }
      }
    }

    const v = getActiveVideo();
    if (v) {
      let cur = v.parentElement;
      let depth = 0;
      while (cur && cur !== document.body && cur !== document.documentElement && depth < 14) {
        const cs = getComputedStyle(cur);
        const ml = parseFloat(cs.marginLeft) || 0;
        const pl = parseFloat(cs.paddingLeft) || 0;
        if (ml >= 40 || pl >= 40 || cur.tagName === 'MAIN' || cur.id === 'main-content-homepage_hot') {
          cur.setAttribute('data-tt-main-col', '1');
        }
        cur = cur.parentElement;
        depth++;
      }
    }
  };

  // Capture-phase drag guard: dragging the frameless window NEVER pauses TikTok video!
  let downScreenX = 0;
  let downScreenY = 0;
  let downWinX = 0;
  let downWinY = 0;
  window.addEventListener('pointerdown', (e) => {
    downScreenX = e.screenX;
    downScreenY = e.screenY;
    downWinX = window.screenX;
    downWinY = window.screenY;
  }, true);

  window.addEventListener('click', (e) => {
    const movedCursor = Math.abs(e.screenX - downScreenX) >= 5 || Math.abs(e.screenY - downScreenY) >= 5;
    const movedWindow = Math.abs(window.screenX - downWinX) >= 3 || Math.abs(window.screenY - downWinY) >= 3;
    if (movedCursor || movedWindow) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  }, true);

  // Hold-modifier + Mouse Wheel inside TikTok PiP window
  let wheelLockUntil = 0;
  window.addEventListener('wheel', (e) => {
    if ((e.ctrlKey || e.altKey || e.shiftKey) && Math.abs(e.deltaY) >= 10) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const now = Date.now();
      if (now < wheelLockUntil) return;
      wheelLockUntil = now + 260;
      if (e.deltaY > 0) goNext();
      else goPrev();
    }
  }, { passive: false, capture: true });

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
    (document.activeElement || document.body || document).dispatchEvent(ev);
    document.dispatchEvent(ev);
    window.dispatchEvent(ev);
  };

  const scrollFeedStep = (dir) => {
    const items = Array.from(document.querySelectorAll('article, [data-e2e="recommend-list-item-container"]'));
    if (items.length > 1) {
      let curIdx = 0;
      let bestDist = Infinity;
      const midY = window.innerHeight / 2;
      items.forEach((it, i) => {
        const r = it.getBoundingClientRect();
        const dist = Math.abs((r.top + r.bottom) / 2 - midY);
        if (dist < bestDist) { bestDist = dist; curIdx = i; }
      });
      const target = items[curIdx + dir];
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return true;
      }
    }
    return false;
  };

  const goNext = () => {
    const btn = document.querySelector('button[data-e2e="arrow-right"], button[aria-label*="next" i], button[aria-label*="следующ" i]');
    if (btn) { btn.click(); return; }
    if (!scrollFeedStep(1)) sendKey('ArrowDown', 40);
  };

  const goPrev = () => {
    const btn = document.querySelector('button[data-e2e="arrow-left"], button[aria-label*="previous" i], button[aria-label*="предыдущ" i]');
    if (btn) { btn.click(); return; }
    if (!scrollFeedStep(-1)) sendKey('ArrowUp', 38);
  };

  const triggerLike = () => {
    const v = getActiveVideo();
    const container = v?.closest('article, [data-e2e="recommend-list-item-container"], [class*="DivItemContainer"]') || document;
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

  // Detect ended LIVE streams in the active viewport slide and auto-skip them
  const isEndedLiveVisible = () => {
    const endNode = document.querySelector('[data-e2e="live-end-container"], [class*="LiveEnd"], [class*="DivLiveEnd"]');
    if (endNode) {
      const r = endNode.getBoundingClientRect();
      if (r.width > 40 && r.height > 20 && r.bottom > 0 && r.top < window.innerHeight) return true;
    }
    const items = Array.from(document.querySelectorAll('article, [data-e2e="recommend-list-item-container"]'));
    let activeSlide = null;
    let bestDist = Infinity;
    const midY = window.innerHeight / 2;
    for (const it of items) {
      const r = it.getBoundingClientRect();
      if (r.height < 60) continue;
      const dist = Math.abs((r.top + r.bottom) / 2 - midY);
      if (dist < bestDist) { bestDist = dist; activeSlide = it; }
    }
    const scope = activeSlide || document.body;
    const txt = (scope?.innerText || '').slice(0, 600);
    return /LIVE\s+has\s+ended|LIVE\s+ended|Трансляция\s+завершен|Прямой\s+эфир\s+завершен|Эфир\s+завершен|Стрим\s+завершен/i.test(txt);
  };

  // Auto-scroll + ended LIVE auto-skip + continuous layout tagging
  const hookedVideos = new WeakSet();
  setInterval(() => {
    injectCss();
    ensureHud();
    tagTikTokLayout();
    syncSidebarLockCollapse();
    if (autoSkipEndedLives && Date.now() >= liveSkipCooldownUntil && isEndedLiveVisible()) {
      liveSkipCooldownUntil = Date.now() + 2600;
      flash('⏭ LIVE ended');
      goNext();
      return;
    }
    const v = getActiveVideo();
    if (!v) return;
    v.loop = !autoScroll;
    if (!hookedVideos.has(v)) {
      hookedVideos.add(v);
      v.addEventListener('ended', () => {
        if (autoScroll) goNext();
      });
    }
  }, 450);

  // Connect to local DoomScroll SSE for global hotkeys & state
  try {
    const es = new EventSource(BASE + '/api/doomscroll/events');
    es.addEventListener('state', (ev) => {
      try {
        const st = JSON.parse(ev.data);
        autoScroll = Boolean(st.config?.autoScroll ?? true);
        autoSkipEndedLives = Boolean(st.config?.autoSkipEndedLives ?? true);
        dynOpacityEnabled = Boolean(st.config?.dynamicOpacity?.enabled ?? false);
        if (opacityEl && st.config?.opacity != null) opacityEl.value = String(st.config.opacity);
        updateDynBtnUI();
        isLocked = Boolean(st.locked);
        document.body?.classList.toggle('__tt-locked', isLocked);
        updateLockBtnUI();
        syncSidebarLockCollapse();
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
          updateLockBtnUI();
          syncSidebarLockCollapse();
          flash(isLocked ? '🔒 Locked' : '🔓 Unlocked');
        }
      } catch {}
    });
  } catch {}
})();
"#;
    tpl.replace("__BASE_URL__", base_url)
}

fn build_tiktok_account_sync_script(base_url: &str) -> String {
    let tpl = r#"
(() => {
  if (window.__ttAccountSyncInit) return;
  window.__ttAccountSyncInit = true;
  const BASE = '__BASE_URL__';
  let lastSent = '';

  const report = (username, nickname, avatar) => {
    const u = String(username || '').replace(/^@/, '').trim();
    const n = String(nickname || '').trim();
    const a = String(avatar || '').trim();
    if (!u && !n) return;
    const sig = u + '|' + n + '|' + a;
    if (sig === lastSent) return;
    lastSent = sig;
    fetch(BASE + '/api/tiktok/account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: u, nickname: n, avatar: a }),
    }).catch(() => {});
  };

  const extractFromPageData = () => {
    try {
      const rehyd = window.__UNIVERSAL_DATA_FOR_REHYDRATION__;
      const u1 = rehyd?.__DEFAULT_SCOPE__?.['webapp.app-context']?.user;
      if (u1 && (u1.uniqueId || u1.nickName)) {
        const av = Array.isArray(u1.avatarUri) ? u1.avatarUri[0] : (u1.avatarUri || '');
        report(u1.uniqueId, u1.nickName, av);
        return true;
      }
    } catch {}
    try {
      const sigiEl = document.getElementById('SIGI_STATE');
      if (sigiEl?.textContent) {
        const sigi = JSON.parse(sigiEl.textContent);
        const u2 = sigi?.AppContext?.appContext?.user;
        if (u2 && (u2.uniqueId || u2.nickName)) {
          const av = Array.isArray(u2.avatarUri) ? u2.avatarUri[0] : (u2.avatarUri || '');
          report(u2.uniqueId, u2.nickName, av);
          return true;
        }
      }
    } catch {}
    return false;
  };

  const fetchAccountApi = async () => {
    try {
      const r = await fetch('/passport/web/account/info/', { credentials: 'include' });
      if (!r.ok) return false;
      const d = await r.json();
      const info = d?.data;
      if (info && (info.username || info.screen_name)) {
        report(info.username || '', info.screen_name || info.username || '', info.avatar_url || '');
        return true;
      }
    } catch {}
    return false;
  };

  const extractFromDom = () => {
    try {
      const profLink = document.querySelector('a[data-e2e="nav-profile"][href*="/@"], a[href*="/@"][data-e2e*="profile"]');
      const href = profLink?.getAttribute('href') || '';
      const m = href.match(/\/@([^/?#]+)/);
      const img = profLink?.querySelector('img') || document.querySelector('[data-e2e="profile-icon"] img');
      if (m && m[1]) {
        report(decodeURIComponent(m[1]), img?.alt || decodeURIComponent(m[1]), img?.src || '');
        return true;
      }
    } catch {}
    return false;
  };

  let attempts = 0;
  const poll = async () => {
    attempts++;
    if (extractFromPageData()) return;
    if (await fetchAccountApi()) return;
    if (extractFromDom()) return;
    if (attempts < 40) setTimeout(poll, 2500);
  };
  setTimeout(poll, 1200);
})();
"#;
    tpl.replace("__BASE_URL__", base_url)
}

fn main() {
    let port = env::var("TT_PORT").unwrap_or_else(|_| "47832".to_string());
    let base_url = format!("http://127.0.0.1:{}", port);
    let target_url = env::var("TT_PIP_URL").unwrap_or_else(|_| format!("{}/pip.html", base_url));
    let login_mode = env::var("TT_LOGIN_MODE").unwrap_or_default() == "1";
    let app_mode = env::var("TT_APP_MODE").unwrap_or_default() == "1";
    let webview_data_dir = env::var("TT_WEBVIEW_DATA_DIR").ok().filter(|s| !s.trim().is_empty());

    tauri::Builder::default()
        .setup(move |app| {
            let parsed_url: tauri::Url = target_url
                .parse()
                .unwrap_or_else(|_| format!("{}/pip.html", base_url).parse().unwrap());

            if app_mode {
                let listener = std::net::TcpListener::bind("127.0.0.1:0").ok();
                let ctrl_port = listener
                    .as_ref()
                    .and_then(|l| l.local_addr().ok())
                    .map(|a| a.port())
                    .unwrap_or(0);
                let init_js = format!(
                    "window.__ttDesktop=true;window.__ttEmbeddedTikTok=true;window.__ttWinCtrl=function(a){{fetch('http://127.0.0.1:{}/'+a,{{mode:'no-cors'}}).catch(function(){{}});}};",
                    ctrl_port
                );
                let window = tauri::window::WindowBuilder::new(app, "main")
                    .title("TikTok Collection Scroller")
                    .inner_size(1280.0, 820.0)
                    .min_inner_size(760.0, 540.0)
                    .decorations(false)
                    .always_on_top(false)
                    .skip_taskbar(false)
                    .resizable(true)
                    .shadow(true)
                    .center()
                    .build()?;

                let mut ui_builder = tauri::webview::WebviewBuilder::new(
                    "main_ui",
                    WebviewUrl::External(parsed_url),
                )
                .initialization_script(&init_js);
                if let Some(ref dir) = webview_data_dir {
                    ui_builder = ui_builder.data_directory(PathBuf::from(dir));
                }
                let ui_wv = window.add_child(
                    ui_builder,
                    tauri::LogicalPosition::new(0.0, 0.0),
                    tauri::LogicalSize::new(1280.0, 820.0),
                )?;

                let tt_init_js = format!(
                    r#"
(() => {{
  if (window.__ttStageEmbedInit) return;
  window.__ttStageEmbedInit = true;
  const BASE = '{0}';
  const inject = () => {{
    if (document.getElementById('__tt-embed-css')) return;
    const s = document.createElement('style');
    s.id = '__tt-embed-css';
    s.textContent = `
      html, body {{ margin: 0 !important; padding: 0 !important; background: #0b0c10 !important; scrollbar-width: none !important; }}
      ::-webkit-scrollbar {{ display: none !important; }}
      [class*="DownloadApp"], [class*="GetApp"], [class*="Promo"], [class*="BottomBanner"] {{ display: none !important; }}
    `;
    (document.head || document.documentElement).appendChild(s);
  }};
  setInterval(inject, 600);

  // Intercept TikTok's own signed API responses for Favorites / Likes / Reposts / Collections
  const capturedVideos = new Map();
  const capturedCols = new Map();
  const addVideo = (v) => {{
    if (!v || !v.id) return;
    const prev = capturedVideos.get(v.id) || {{}};
    capturedVideos.set(v.id, {{ ...prev, ...v }});
  }};
  const parseApiItems = (data) => {{
    const list = data?.itemList || data?.item_list || [];
    for (const it of list) {{
      if (!it?.id) continue;
      const author = it.author?.uniqueId || it.author?.unique_id || '';
      addVideo({{
        id: String(it.id),
        url: 'https://www.tiktok.com/@' + (author || 'user') + '/video/' + it.id,
        author,
        authorName: it.author?.nickname || author || '',
        title: it.desc || '',
        description: it.desc || '',
        duration: it.video?.duration || null,
        thumbnail: it.video?.cover || it.video?.originCover || '',
        likeCount: it.stats?.diggCount ?? null,
        viewCount: it.stats?.playCount ?? null,
        timestamp: it.createTime || null,
      }});
    }}
    const colList = data?.collectionList || data?.collection_list || [];
    if (Array.isArray(colList) && colList.length > 0) {{
      for (const c of colList) {{
        const cid = String(c.collectionId || c.collection_id || c.id || '').trim();
        const name = String(c.name || c.title || '').trim();
        if (!cid || !name) continue;
        capturedCols.set(cid, {{
          id: cid,
          name,
          count: Number(c.total || c.videoCount || c.item_count) || null,
          url: location.pathname.match(/\/@[^/]+/)
            ? ('https://www.tiktok.com' + location.pathname.match(/\/@[^/]+/)[0] + '/collection/' + encodeURIComponent(name) + '-' + cid)
            : '',
        }});
      }}
      if (capturedCols.size > 0) {{
        fetch(BASE + '/api/tiktok/account-collections', {{
          method: 'POST',
          headers: {{ 'Content-Type': 'application/json' }},
          body: JSON.stringify({{ collections: Array.from(capturedCols.values()) }}),
        }}).catch(() => {{}});
      }}
    }}
  }};

  const origFetch = window.fetch;
  window.fetch = async function (...args) {{
    const res = await origFetch.apply(this, args);
    try {{
      const u = String(args[0]?.url || args[0] || '');
      if (/\/api\/(repost|user\/collect|favorite|collection|post)\/(item_list|list)/i.test(u)) {{
        res.clone().json().then(parseApiItems).catch(() => {{}});
      }}
    }} catch {{}}
    return res;
  }};

  const scanDomVideos = () => {{
    document.querySelectorAll('a[href*="/video/"], a[href*="/photo/"]').forEach((a) => {{
      const m = a.href.match(/\/@([^/?#]+)\/(?:video|photo)\/(\d+)/) || a.href.match(/\/(?:video|photo)\/(\d+)/);
      if (!m) return;
      const id = m[2] || m[1];
      const author = m[2] ? decodeURIComponent(m[1]) : '';
      const img = a.querySelector('img');
      addVideo({{ id, url: a.href.split('?')[0], author, title: img?.alt || '', thumbnail: img?.src || '' }});
    }});
    document.querySelectorAll('a[href*="/collection/"]').forEach((a) => {{
      const href = a.href.split('?')[0];
      const m = href.match(/\/collection\/(.+)-(\d+)$/);
      const cid = m ? m[2] : href;
      const name = (a.innerText || '').trim().split(/\r?\n/)[0] || (m ? decodeURIComponent(m[1]) : 'Collection');
      if (cid && name) capturedCols.set(cid, {{ id: cid, name, count: null, url: href }});
    }});
  }};

  const reportStatus = (payload) => {{
    fetch(BASE + '/api/tiktok/sync-status', {{
      method: 'POST',
      headers: {{ 'Content-Type': 'application/json' }},
      body: JSON.stringify(payload),
    }}).catch(() => {{}});
  }};

  const clickTabForCategory = (cat) => {{
    const patterns = {{
      favorites: [/favorites|saved|избранн|сохранен/i, '[data-e2e="favorites-tab"]'],
      likes: [/liked|лайк|понравив/i, '[data-e2e="liked-tab"]'],
      reposts: [/repost|репост/i, '[data-e2e="repost-tab"]'],
      collections: [/favorites|saved|избранн|сохранен/i, '[data-e2e="favorites-tab"]'],
    }}[cat];
    if (!patterns) return false;
    const direct = document.querySelector(patterns[1]);
    if (direct) {{ direct.click(); return true; }}
    const tabs = document.querySelectorAll('[role="tab"], p, span, button, div');
    for (const el of tabs) {{
      const txt = (el.textContent || '').trim();
      if (txt.length > 0 && txt.length < 28 && patterns[0].test(txt)) {{
        const r = el.getBoundingClientRect();
        if (r.top > 80 && r.top < 520 && r.width > 24 && r.height > 14 && r.height < 64) {{
          el.click();
          return true;
        }}
      }}
    }}
    return false;
  }};

  const runPendingSync = async () => {{
    const raw = sessionStorage.getItem('__ttSyncJob');
    if (!raw) return;
    let job;
    try {{ job = JSON.parse(raw); }} catch {{ sessionStorage.removeItem('__ttSyncJob'); return; }}
    if (!job || (Date.now() - (job.ts || 0)) > 120000) {{
      sessionStorage.removeItem('__ttSyncJob');
      return;
    }}
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    reportStatus({{ status: 'running', category: job.cat, scanned: 0, message: 'Opening TikTok tab...' }});

    let knownIds = new Set();
    if (job.inc && job.mergeColId) {{
      try {{
        const kr = await fetch(BASE + '/api/collections/' + encodeURIComponent(job.mergeColId) + '/known-ids');
        const kd = await kr.json();
        if (Array.isArray(kd.ids)) knownIds = new Set(kd.ids);
      }} catch {{}}
    }}

    await sleep(2200);
    if (job.cat !== 'collection-url') {{
      clickTabForCategory(job.cat);
      await sleep(2200);
      if (job.cat === 'collections') {{
        // Click "Collections" sub-tab inside Favorites if present
        for (const el of document.querySelectorAll('button, [role="tab"], span, div')) {{
          const txt = (el.textContent || '').trim();
          if (/^collections$|^коллекции$/i.test(txt)) {{ el.click(); break; }}
        }}
        await sleep(1800);
        scanDomVideos();
        const cols = Array.from(capturedCols.values());
        await fetch(BASE + '/api/tiktok/account-collections', {{
          method: 'POST',
          headers: {{ 'Content-Type': 'application/json' }},
          body: JSON.stringify({{ collections: cols }}),
        }}).catch(() => {{}});
        sessionStorage.removeItem('__ttSyncJob');
        reportStatus({{ status: 'done', category: 'collections', scanned: cols.length, collectionsCount: cols.length }});
        return;
      }}
    }}

    const maxSteps = job.inc ? 8 : 16;
    let prevCount = 0;
    let staleSteps = 0;
    for (let step = 0; step < maxSteps; step++) {{
      if (!sessionStorage.getItem('__ttSyncJob')) return;
      scanDomVideos();
      const all = Array.from(capturedVideos.values());
      reportStatus({{ status: 'running', category: job.cat, scanned: all.length }});

      // For incremental "Fetch new videos", stop early once we hit already-saved videos
      if (job.inc && knownIds.size > 0 && all.length > 0) {{
        const overlap = all.filter((v) => knownIds.has(v.id)).length;
        if (overlap >= 3) break;
      }}

      if (all.length === prevCount) {{
        staleSteps++;
        if (staleSteps >= 3) break;
      }} else {{
        staleSteps = 0;
        prevCount = all.length;
      }}
      window.scrollBy(0, 950);
      await sleep(1300);
    }}

    scanDomVideos();
    const videos = Array.from(capturedVideos.values());
    sessionStorage.removeItem('__ttSyncJob');

    if (videos.length === 0) {{
      reportStatus({{ status: 'error', category: job.cat, message: 'No videos found. Make sure you are signed in to TikTok.' }});
      return;
    }}

    try {{
      const r = await fetch(BASE + '/api/import/videos', {{
        method: 'POST',
        headers: {{ 'Content-Type': 'application/json' }},
        body: JSON.stringify({{
          title: job.title || 'TikTok Account',
          sourceType: job.cat === 'favorites' ? 'saved' : (job.cat === 'likes' ? 'liked' : job.cat),
          videos,
          merge: true,
          mergeColId: job.mergeColId || null,
          prepend: Boolean(job.inc),
        }}),
      }});
      const d = await r.json();
      reportStatus({{
        status: 'done',
        category: job.cat,
        scanned: videos.length,
        added: d.added || 0,
        total: d.total || videos.length,
        collectionId: d.collection?.id || job.mergeColId || null,
      }});
    }} catch (err) {{
      reportStatus({{ status: 'error', category: job.cat, message: String(err) }});
    }}
  }};

  if (document.readyState === 'loading') {{
    window.addEventListener('DOMContentLoaded', () => setTimeout(runPendingSync, 400));
  }} else {{
    setTimeout(runPendingSync, 400);
  }}

  // TikTok Together Live Feed Bridge (reports active For You video & executes remote pause/step)
  if (!window.__ttTogetherLiveBridge) {{
    window.__ttTogetherLiveBridge = true;
    const feedItems = [];
    const origFetch = window.fetch;
    if (typeof origFetch === 'function') {{
      window.fetch = function(...args) {{
        const p = origFetch.apply(this, args);
        try {{
          const reqUrl = typeof args[0] === 'string' ? args[0] : (args[0]?.url || '');
          if (/\/api\/(recommend|post|favorite|related)\/item_list/i.test(reqUrl)) {{
            p.then((r) => r.clone().json()).then((j) => {{
              const arr = j?.itemList || j?.items || [];
              for (const it of arr) {{
                const id = String(it?.id || it?.aweme_id || '');
                if (/^[678]\d{{17,19}}$/.test(id)) {{
                  feedItems.push({{
                    id,
                    author: String(it?.author?.uniqueId || '').toLowerCase(),
                    desc: String(it?.desc || '').trim().slice(0, 80).toLowerCase(),
                  }});
                  if (feedItems.length > 200) feedItems.shift();
                }}
              }}
            }}).catch(() => {{}});
          }}
        }} catch {{}}
        return p;
      }};
    }}
    let lastUrl = '', lastPaused = null, lastPushAt = 0, lastCmdId = 0, suppressReportUntil = 0;
    if (typeof window.__ttStageHidden === 'undefined') window.__ttStageHidden = true;
    const findActiveVideo = () => {{
      const vids = Array.from(document.querySelectorAll('video'));
      let best = null, bestScore = -1e9;
      const midY = window.innerHeight / 2;
      for (const v of vids) {{
        const r = v.getBoundingClientRect();
        if (r.height < 80 || r.width < 80) continue;
        if (r.bottom < window.innerHeight * 0.15 || r.top > window.innerHeight * 0.85) continue;
        const dist = Math.abs((r.top + r.bottom) / 2 - midY);
        const score = (v.paused ? 0 : 400) - dist;
        if (score > bestScore) {{ bestScore = score; best = v; }}
      }}
      return best;
    }};
    const findIdInFiber = (startNode) => {{
      try {{
        let node = startNode;
        let rk = null;
        for (let up = 0; up < 12 && node && !rk; up++) {{
          rk = Object.keys(node).find((k) => k.startsWith('__reactFiber'));
          if (!rk) node = node.parentElement;
        }}
        if (!rk || !node) return null;
        const scanObj = (obj, depth) => {{
          if (!obj || typeof obj !== 'object' || depth > 2) return null;
          for (const [k, val] of Object.entries(obj)) {{
            if (typeof val === 'string' || typeof val === 'number') {{
              const s = String(val);
              if (/^[678]\d{{17,19}}$/.test(s) && /id$/i.test(k)) {{
                const auth = obj.author?.uniqueId || obj.authorName || obj.uniqueId || '';
                return {{ id: s, author: String(auth) }};
              }}
            }} else if (val && typeof val === 'object' && depth < 2 && !Array.isArray(val) && !(val instanceof Node) && k !== 'children' && k !== '_owner' && k !== 'return' && k !== 'child' && k !== 'sibling') {{
              const sub = scanObj(val, depth + 1);
              if (sub) return sub;
            }}
          }}
          return null;
        }};
        let f = node[rk];
        for (let i = 0; i < 35 && f; i++, f = f.return) {{
          const hit = scanObj(f.memoizedProps, 0);
          if (hit) return hit;
        }}
      }} catch {{}}
      return null;
    }};
    const extractInfo = (v) => {{
      if (v && v.currentSrc && v.__ttCachedSrc === v.currentSrc && v.__ttCachedInfo && v.__ttCachedInfo.url) return v.__ttCachedInfo;
      const box = v ? (v.closest('[data-e2e="recommend-list-item-container"], article, [class*="DivItemContainer"]') || document) : document;
      let url = /\/(video|photo)\/\d+/i.test(location.href) ? location.href.split('?')[0] : '';
      if (!url) {{
        const a = box.querySelector('a[href*="/video/"], a[href*="/photo/"]');
        if (a && a.href) url = a.href.split('?')[0];
      }}
      let author = '';
      const authorEl = box.querySelector('[data-e2e="video-author-uniqueid"], a[href^="/@"]');
      if (authorEl) {{
        const href = authorEl.getAttribute('href') || '';
        const m = href.match(/^\/@([^/?#]+)/);
        author = m ? m[1] : (authorEl.textContent || '').trim().replace(/^@/, '');
      }}
      const title = (box.querySelector('[data-e2e="video-desc"]')?.textContent || '').trim().slice(0, 200);
      if (!url) {{
        let vidId = '';
        const idRe = /(?:^|[^\d])([678]\d{{17,19}})(?:[^\d]|$)/;
        let cur = v;
        for (let i = 0; i < 16 && cur && !vidId; i++) {{
          const idAttr = (cur.id || '') + ' ' + (cur.getAttribute?.('data-e2e-vid') || '') + ' ' + (cur.getAttribute?.('data-item-id') || '');
          const m = idAttr.match(idRe);
          if (m) vidId = m[1];
          cur = cur.parentElement;
        }}
        if (!vidId) {{
          const xg = box.querySelector('[id*="xgwrapper"], [id*="video"], [data-e2e-vid]');
          const m = ((xg?.id || '') + ' ' + (xg?.getAttribute?.('data-e2e-vid') || '')).match(idRe);
          if (m) vidId = m[1];
        }}
        if (!vidId) {{
          const fromFiber = (v && findIdInFiber(v)) || (box !== document && findIdInFiber(box));
          if (fromFiber && fromFiber.id) {{
            vidId = fromFiber.id;
            if (!author && fromFiber.author) author = fromFiber.author;
          }}
        }}
        if (!vidId && feedItems.length > 0 && (author || title)) {{
          const aLow = author.toLowerCase();
          const tLow = title.slice(0, 40).toLowerCase();
          const hit = feedItems.find((it) => (aLow && it.author === aLow && (!tLow || it.desc.includes(tLow.slice(0, 18)))) || (tLow.length > 12 && it.desc.includes(tLow)));
          if (hit) vidId = hit.id;
        }}
        if (vidId) url = `https://www.tiktok.com/@${{author || 'i'}}/video/${{vidId}}`;
      }}
      const res = {{ url, author, title }};
      if (v && url && v.currentSrc) {{ v.__ttCachedSrc = v.currentSrc; v.__ttCachedInfo = res; }}
      return res;
    }};
    document.addEventListener('visibilitychange', () => {{
      if (document.visibilityState !== 'visible') return;
      const v = findActiveVideo();
      if (!v || v.paused) return;
      v.style.transform = 'translateZ(0.01px)';
      requestAnimationFrame(() => {{ v.style.transform = ''; }});
      const before = v.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;
      setTimeout(() => {{
        if (document.visibilityState !== 'visible' || v.paused) return;
        const after = v.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;
        if (before >= 0 && after === before) {{
          try {{ const t = v.currentTime; v.pause(); v.currentTime = Math.max(0, t - 0.02); v.play().catch(() => {{}}); }} catch {{}}
        }}
      }}, 450);
    }});
    setInterval(() => {{
      if (window.__ttStageHidden || document.visibilityState !== 'visible') return;
      const v = findActiveVideo();
      if (!v) return;
      const info = extractInfo(v);
      if (!info.url) return;
      const now = Date.now();
      const changed = info.url !== lastUrl || (now >= suppressReportUntil && Boolean(v.paused) !== lastPaused);
      if (changed || now - lastPushAt >= 1100) {{
        lastUrl = info.url;
        lastPaused = Boolean(v.paused);
        lastPushAt = now;
        let upcoming = [];
        try {{
          const curIdM = info.url.match(/\/(?:video|photo)\/(\d+)/i);
          const curId = curIdM ? curIdM[1] : '';
          if (curId && feedItems.length > 0) {{
            const fi = feedItems.findIndex((it) => it.id === curId);
            if (fi >= 0) {{
              for (let k = 1; k <= 3 && fi + k < feedItems.length; k++) {{
                const nxt = feedItems[fi + k];
                upcoming.push(`https://www.tiktok.com/@${{nxt.author || 'i'}}/video/${{nxt.id}}`);
              }}
            }}
          }}
        }} catch {{}}
        fetch(`${{BASE}}/api/together/tiktok-live-state`, {{
          method: 'POST',
          headers: {{ 'Content-Type': 'application/json' }},
          body: JSON.stringify({{
            url: info.url,
            author: info.author,
            title: info.title,
            paused: Boolean(v.paused),
            currentTime: Number.isFinite(v.currentTime) ? v.currentTime : 0,
            upcoming,
          }}),
        }}).catch(() => {{}});
      }}
    }}, 750);
    setInterval(() => {{
      if (window.__ttStageHidden || document.visibilityState !== 'visible') return;
      fetch(`${{BASE}}/api/together/tiktok-live-cmd?since=${{lastCmdId}}`)
        .then((r) => r.ok ? r.json() : null)
        .then((d) => {{
          if (!d || !Array.isArray(d.commands) || d.commands.length === 0) return;
          lastCmdId = d.latestId || lastCmdId;
          for (const c of d.commands) {{
            if (c.cmd === 'playback') {{
              const v = findActiveVideo();
              if (!v) continue;
              suppressReportUntil = Date.now() + 900;
              if (typeof c.currentTime === 'number' && Number.isFinite(c.currentTime) && (c.seek || Math.abs(v.currentTime - c.currentTime) > 0.45)) {{
                try {{ v.currentTime = c.currentTime; }} catch {{}}
              }}
              if (c.paused) {{ try {{ v.pause(); }} catch {{}} lastPaused = true; }}
              else {{ try {{ v.play().catch(() => {{}}); }} catch {{}} lastPaused = false; }}
            }} else if (c.cmd === 'step') {{
              const key = c.delta > 0 ? 'ArrowDown' : 'ArrowUp';
              const code = c.delta > 0 ? 40 : 38;
              document.dispatchEvent(new KeyboardEvent('keydown', {{ key, code: key, keyCode: code, which: code, bubbles: true }}));
            }} else if (c.cmd === 'reaction' && c.emoji) {{
              if (!document.getElementById('__tt-tg-react-css')) {{
                const st = document.createElement('style');
                st.id = '__tt-tg-react-css';
                st.textContent = '@keyframes __ttTgFly{{0%{{opacity:0;transform:translate(0,14px) scale(0.5)}}16%{{opacity:1;transform:translate(calc(var(--d,0px)*0.25),-36px) scale(1.15)}}80%{{opacity:1}}100%{{opacity:0;transform:translate(var(--d,0px),-300px) scale(0.95)}}}}';
                (document.head || document.documentElement).appendChild(st);
              }}
              const el = document.createElement('div');
              const leftPct = 18 + Math.random() * 64;
              const drift = Math.round((Math.random() - 0.5) * 80);
              el.style.cssText = `position:fixed;bottom:92px;left:${{leftPct}}%;z-index:2147483647;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:2px;--d:${{drift}}px;animation:__ttTgFly 2.2s cubic-bezier(0.16,1,0.3,1) forwards;`;
              const em = document.createElement('span');
              em.style.cssText = 'font-size:36px;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.75));';
              em.textContent = String(c.emoji);
              const who = document.createElement('span');
              who.style.cssText = 'font-size:11px;font-weight:700;color:#fff;background:rgba(11,12,16,0.78);padding:2px 8px;border-radius:999px;font-family:Segoe UI,sans-serif;white-space:nowrap;';
              who.textContent = String(c.senderName || '');
              el.append(em, who);
              (document.body || document.documentElement).appendChild(el);
              setTimeout(() => el.remove(), 2250);
            }}
          }}
        }})
        .catch(() => {{}});
    }}, 500);
  }}
}})();
{1}
"#,
                    base_url,
                    build_tiktok_account_sync_script(&base_url)
                );
                let tt_url: tauri::Url = "https://www.tiktok.com/foryou".parse().unwrap();
                let mut tt_builder = tauri::webview::WebviewBuilder::new(
                    "tiktok_stage",
                    WebviewUrl::External(tt_url),
                )
                .initialization_script(&tt_init_js);
                if let Some(ref dir) = webview_data_dir {
                    tt_builder = tt_builder.data_directory(PathBuf::from(dir));
                }
                let tt_wv = window.add_child(
                    tt_builder,
                    tauri::LogicalPosition::new(320.0, 92.0),
                    tauri::LogicalSize::new(960.0, 728.0),
                )?;
                let _ = tt_wv.hide();

                // Keep main_ui child webview synced with outer window size
                let ui_resize = ui_wv.clone();
                window.on_window_event(move |ev| {
                    if let tauri::WindowEvent::Resized(size) = ev {
                        let _ = ui_resize.set_size(*size);
                    }
                });

                #[cfg(windows)]
                {
                    if let Ok(hwnd) = window.hwnd() {
                        unsafe {
                            use windows_sys::Win32::Graphics::Dwm::{
                                DwmSetWindowAttribute, DWMWA_WINDOW_CORNER_PREFERENCE,
                            };
                            let pref: i32 = 2; // DWMWCP_ROUND
                            let _ = DwmSetWindowAttribute(
                                hwnd.0 as windows_sys::Win32::Foundation::HWND,
                                DWMWA_WINDOW_CORNER_PREFERENCE as u32,
                                &pref as *const i32 as *const std::ffi::c_void,
                                std::mem::size_of::<i32>() as u32,
                            );
                        }
                    }
                }

                if let Some(tcp) = listener {
                    let win_ctrl = window.clone();
                    let tt_ctrl = tt_wv.clone();
                    let base_clone = base_url.clone();
                    thread::spawn(move || {
                        use std::io::{Read, Write};
                        let parse_q = |path: &str, key: &str| -> Option<f64> {
                            let q = path.split('?').nth(1)?;
                            for part in q.split('&') {
                                let mut kv = part.splitn(2, '=');
                                if kv.next() == Some(key) {
                                    return kv.next()?.parse::<f64>().ok();
                                }
                            }
                            None
                        };
                        let parse_q_str = |path: &str, key: &str| -> Option<String> {
                            let q = path.split('?').nth(1)?;
                            for part in q.split('&') {
                                let mut kv = part.splitn(2, '=');
                                if kv.next() == Some(key) {
                                    return Some(kv.next()?.to_string());
                                }
                            }
                            None
                        };
                        for stream in tcp.incoming().flatten() {
                            let mut s = stream;
                            let mut buf = [0u8; 512];
                            if let Ok(n) = s.read(&mut buf) {
                                let req = String::from_utf8_lossy(&buf[..n]);
                                let first = req.lines().next().unwrap_or("");
                                let path = first.split_whitespace().nth(1).unwrap_or("");
                                if path.starts_with("/drag") {
                                    let _ = win_ctrl.start_dragging();
                                } else if path.starts_with("/min") {
                                    let _ = win_ctrl.minimize();
                                } else if path.starts_with("/max") {
                                    if win_ctrl.is_maximized().unwrap_or(false) {
                                        let _ = win_ctrl.unmaximize();
                                    } else {
                                        let _ = win_ctrl.maximize();
                                    }
                                } else if path.starts_with("/close") {
                                    let _ = s.write_all(b"HTTP/1.1 204 No Content\r\nConnection: close\r\n\r\n");
                                    let _ = win_ctrl.close();
                                    std::process::exit(0);
                                } else if path.starts_with("/tiktok-show") {
                                    if let (Some(x), Some(y), Some(w), Some(h)) = (
                                        parse_q(path, "x"),
                                        parse_q(path, "y"),
                                        parse_q(path, "w"),
                                        parse_q(path, "h"),
                                    ) {
                                        let _ = tt_ctrl.set_position(tauri::LogicalPosition::new(x, y));
                                        let _ = tt_ctrl.set_size(tauri::LogicalSize::new(w.max(200.0), h.max(200.0)));
                                    }
                                    let _ = tt_ctrl.eval("window.__ttStageHidden=false;");
                                    let _ = tt_ctrl.show();
                                } else if path.starts_with("/tiktok-hide") {
                                    let _ = tt_ctrl.eval("window.__ttStageHidden=true;document.querySelectorAll('video').forEach(v=>{try{v.pause();}catch{}});");
                                    let _ = tt_ctrl.hide();
                                } else if path.starts_with("/tiktok-pip") {
                                    let js = format!(
                                        "(()=>{{const u=/\\/video\\/\\d+/i.test(location.href)?location.href:'https://www.tiktok.com/foryou';document.querySelectorAll('video').forEach(v=>{{try{{v.pause();}}catch{{}}}});fetch('{0}/api/doomscroll/config',{{method:'PATCH',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{source:'tiktok-live'}})}}).then(()=>fetch('{0}/api/doomscroll/launch-tauri',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{targetUrl:u}})}})).catch(()=>{{}});}})();",
                                        base_clone
                                    );
                                    let _ = tt_ctrl.eval(&js);
                                } else if path.starts_with("/tiktok-sync-stop") {
                                    let _ = tt_ctrl.eval("sessionStorage.removeItem('__ttSyncJob');");
                                } else if path.starts_with("/tiktok-sync") {
                                    let cat = parse_q_str(path, "cat").unwrap_or_else(|| "favorites".to_string());
                                    let user = parse_q_str(path, "user").unwrap_or_default();
                                    let merge_col = parse_q_str(path, "colId").unwrap_or_default();
                                    let title = parse_q_str(path, "title").unwrap_or_default();
                                    let target = parse_q_str(path, "url").unwrap_or_default();
                                    let inc = parse_q_str(path, "inc").unwrap_or_default() == "1";
                                    let js = format!(
                                        "(()=>{{const dec=s=>{{try{{return decodeURIComponent(s.replace(/\\+/g,' '));}}catch{{return s;}}}};const cat=dec('{0}');const user=dec('{1}').replace(/^@/,'');const colId=dec('{2}');const title=dec('{3}');const target=dec('{4}');const inc={5};const navUrl=target&&/^https?:\\/\\//i.test(target)?target:(user?'https://www.tiktok.com/@'+user:'https://www.tiktok.com/profile');sessionStorage.setItem('__ttSyncJob',JSON.stringify({{cat,mergeColId:colId||null,title,inc,ts:Date.now()}}));location.href=navUrl;}})();",
                                        cat, user, merge_col, title, target, if inc { "true" } else { "false" }
                                    );
                                    let _ = tt_ctrl.eval(&js);
                                }
                            }
                            let _ = s.write_all(b"HTTP/1.1 204 No Content\r\nConnection: close\r\n\r\n");
                        }
                    });
                }
                return Ok(());
            }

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
                    .initialization_script(&build_tiktok_account_sync_script(&base_url))
                    .build()?;
                return Ok(());
            }

            let is_tiktok_site = target_url.contains("tiktok.com");
            let init_w = if is_tiktok_site { 400.0 } else { 320.0 };
            let init_h = if is_tiktok_site { 710.0 } else { 568.0 };
            builder = builder
                .title("TT DoomScroll PiP")
                .inner_size(init_w, init_h)
                .position(80.0, 80.0)
                .decorations(false)
                .transparent(true)
                .always_on_top(true)
                .skip_taskbar(true)
                .resizable(true)
                .shadow(false);

            if is_tiktok_site {
                let combined_script = format!(
                    "{}\n{}",
                    build_tiktok_clean_script(&base_url),
                    build_tiktok_account_sync_script(&base_url)
                );
                builder = builder.initialization_script(&combined_script);
            }

            let window = builder.build()?;

            #[cfg(windows)]
            {
                if let Ok(hwnd) = window.hwnd() {
                    let hwnd_raw = hwnd.0 as isize;
                    let url_clone = base_url.clone();
                    let wv_clone = window.clone();
                    thread::spawn(move || {
                        win::run_controller_loop(hwnd_raw, url_clone, wv_clone, is_tiktok_site);
                    });
                }
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running TT DoomScroll PiP");
}
