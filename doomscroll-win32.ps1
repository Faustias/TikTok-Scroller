param(
  [int]$Port = 47832,
  [string]$BrowserPath = "",
  [string]$ProfileDir = "",
  [string]$TargetUrl = "",
  [string]$WindowTitleHint = "TT DoomScroll PiP",
  [switch]$NativePip
)

$ErrorActionPreference = "Stop"

# Compile Win32 + DWM P/Invoke helper in memory (zero external dependencies)
$win32Code = @"
using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;

public static class DoomWin32 {
    public const int GWL_STYLE = -16;
    public const int GWL_EXSTYLE = -20;

    public const long WS_CAPTION = 0x00C00000L;
    public const long WS_THICKFRAME = 0x00040000L;
    public const long WS_MINIMIZEBOX = 0x00020000L;
    public const long WS_MAXIMIZEBOX = 0x00010000L;
    public const long WS_SYSMENU = 0x00080000L;
    public const long WS_BORDER = 0x00800000L;
    public const long WS_POPUP = 0x80000000L;

    public const long WS_EX_LAYERED = 0x00080000L;
    public const long WS_EX_TRANSPARENT = 0x00000020L;
    public const long WS_EX_TOPMOST = 0x00000008L;
    public const long WS_EX_TOOLWINDOW = 0x00000080L;
    public const long WS_EX_APPWINDOW = 0x00040000L;
    public const long WS_EX_DLGMODALFRAME = 0x00000001L;
    public const long WS_EX_CLIENTEDGE = 0x00000200L;
    public const long WS_EX_STATICEDGE = 0x00020000L;
    public const uint LWA_ALPHA = 0x00000002;
    public const int SW_SHOWNOACTIVATE = 4;

    public static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
    public const uint SWP_NOMOVE = 0x0002;
    public const uint SWP_NOSIZE = 0x0001;
    public const uint SWP_NOACTIVATE = 0x0010;
    public const uint SWP_FRAMECHANGED = 0x0020;

    public const uint WM_HOTKEY = 0x0312;
    public const uint PM_REMOVE = 0x0001;
    public const uint WM_CLOSE = 0x0010;

    public const int VK_LBUTTON = 0x01;
    public const int VK_RBUTTON = 0x02;

    [StructLayout(LayoutKind.Sequential)]
    public struct MSG {
        public IntPtr hwnd;
        public uint message;
        public IntPtr wParam;
        public IntPtr lParam;
        public uint time;
        public int pt_x;
        public int pt_y;
    }

    [StructLayout(LayoutKind.Sequential)]
    public struct RECT {
        public int Left;
        public int Top;
        public int Right;
        public int Bottom;
    }

    [StructLayout(LayoutKind.Sequential)]
    public struct POINT {
        public int X;
        public int Y;
    }

    public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

    [DllImport("user32.dll")]
    public static extern bool SetProcessDpiAwarenessContext(IntPtr value);

    [DllImport("user32.dll")]
    public static extern bool SetProcessDPIAware();

    [DllImport("user32.dll")]
    public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);

    [DllImport("user32.dll")]
    public static extern bool EnumChildWindows(IntPtr hWndParent, EnumWindowsProc lpEnumFunc, IntPtr lParam);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int GetClassName(IntPtr hWnd, StringBuilder lpClassName, int nMaxCount);

    [DllImport("user32.dll")]
    public static extern bool IsWindow(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool IsWindowVisible(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool IsIconic(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);

    [DllImport("user32.dll", EntryPoint = "GetWindowLong")]
    private static extern int GetWindowLong32(IntPtr hWnd, int nIndex);

    [DllImport("user32.dll", EntryPoint = "GetWindowLongPtr")]
    private static extern IntPtr GetWindowLongPtr64(IntPtr hWnd, int nIndex);

    [DllImport("user32.dll", EntryPoint = "SetWindowLong")]
    private static extern int SetWindowLong32(IntPtr hWnd, int nIndex, int dwNewLong);

    [DllImport("user32.dll", EntryPoint = "SetWindowLongPtr")]
    private static extern IntPtr SetWindowLongPtr64(IntPtr hWnd, int nIndex, IntPtr dwNewLong);

    public static long GetStyle(IntPtr hWnd, int index) {
        return IntPtr.Size == 8 ? GetWindowLongPtr64(hWnd, index).ToInt64() : GetWindowLong32(hWnd, index);
    }

    public static void SetStyle(IntPtr hWnd, int index, long style) {
        if (IntPtr.Size == 8) SetWindowLongPtr64(hWnd, index, new IntPtr(style));
        else SetWindowLong32(hWnd, index, (int)style);
    }

    [DllImport("user32.dll")]
    public static extern bool SetLayeredWindowAttributes(IntPtr hwnd, uint crKey, byte bAlpha, uint dwFlags);

    [DllImport("user32.dll")]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

    [DllImport("user32.dll")]
    public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);

    [DllImport("user32.dll")]
    public static extern bool GetCursorPos(out POINT lpPoint);

    [DllImport("user32.dll")]
    public static extern short GetAsyncKeyState(int vKey);

    [DllImport("user32.dll")]
    public static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

    [DllImport("user32.dll")]
    public static extern bool UnregisterHotKey(IntPtr hWnd, int id);

    [DllImport("user32.dll")]
    public static extern bool PeekMessage(out MSG lpMsg, IntPtr hWnd, uint wMsgFilterMin, uint wMsgFilterMax, uint wRemoveMsg);

    [DllImport("user32.dll")]
    public static extern bool PostMessage(IntPtr hWnd, uint Msg, IntPtr wParam, IntPtr lParam);

    [DllImport("gdi32.dll")]
    public static extern IntPtr CreateRoundRectRgn(int nLeftRect, int nTopRect, int nRightRect, int nBottomRect, int nWidthEllipse, int nHeightEllipse);

    [DllImport("user32.dll")]
    public static extern int SetWindowRgn(IntPtr hWnd, IntPtr hRgn, bool bRedraw);

    [DllImport("user32.dll")]
    public static extern uint GetDpiForWindow(IntPtr hWnd);

    public static void EnableDpiAwareness() {
        try {
            // DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2 = -4
            if (!SetProcessDpiAwarenessContext(new IntPtr(-4))) {
                SetProcessDPIAware();
            }
        } catch {
            try { SetProcessDPIAware(); } catch { }
        }
    }

    public static bool IsKeyDown(int vk) {
        return (GetAsyncKeyState(vk) & 0x8000) != 0;
    }

    public static HashSet<IntPtr> SnapshotVisibleWindows() {
        var set = new HashSet<IntPtr>();
        EnumWindows((hWnd, lParam) => {
            if (IsWindowVisible(hWnd)) set.Add(hWnd);
            return true;
        }, IntPtr.Zero);
        return set;
    }

    public static IntPtr FindNativePipWindow() {
        IntPtr found = IntPtr.Zero;
        string[] names = new string[] {
            "Picture-in-Picture",
            "Picture in picture",
            "Картинка в картинке"
        };
        EnumWindows((hWnd, lParam) => {
            if (!IsWindowVisible(hWnd)) return true;
            var sb = new StringBuilder(256);
            GetWindowText(hWnd, sb, sb.Capacity);
            string title = sb.ToString();
            foreach (string n in names) {
                if (title.Equals(n, StringComparison.OrdinalIgnoreCase) || title.IndexOf(n, StringComparison.OrdinalIgnoreCase) >= 0) {
                    var cls = new StringBuilder(128);
                    GetClassName(hWnd, cls, cls.Capacity);
                    if (cls.ToString().StartsWith("Chrome_WidgetWin", StringComparison.OrdinalIgnoreCase)) {
                        found = hWnd;
                        return false;
                    }
                }
            }
            return true;
        }, IntPtr.Zero);
        return found;
    }

    public static IntPtr FindWindowByTitleOrNew(string needle, HashSet<IntPtr> beforeSet) {
        IntPtr byTitle = IntPtr.Zero;
        IntPtr byNew = IntPtr.Zero;
        EnumWindows((hWnd, lParam) => {
            if (!IsWindowVisible(hWnd)) return true;
            // NEVER attach to the main app window or any window that existed before Launch PiP!
            if (beforeSet != null && beforeSet.Contains(hWnd)) return true;
            var sb = new StringBuilder(256);
            GetWindowText(hWnd, sb, sb.Capacity);
            string title = sb.ToString();
            if (title.IndexOf("TikTok Collection Scroller", StringComparison.OrdinalIgnoreCase) >= 0) return true;
            if (!string.IsNullOrEmpty(needle) && title.IndexOf(needle, StringComparison.OrdinalIgnoreCase) >= 0) {
                byTitle = hWnd;
                return false;
            }
            if (!string.IsNullOrWhiteSpace(title)) {
                RECT r;
                if (GetWindowRect(hWnd, out r) && (r.Right - r.Left) >= 160 && (r.Bottom - r.Top) >= 200) {
                    byNew = hWnd;
                }
            }
            return true;
        }, IntPtr.Zero);
        return byTitle != IntPtr.Zero ? byTitle : byNew;
    }

    // Measure the exact inner web-content rectangle inside Edge/Chrome (strips ALL gray padding & top bar!)
    public static bool GetContentClipRect(IntPtr hWnd, int fallbackTop, int fallbackSide, int fallbackBottom, out RECT clip) {
        clip = new RECT();
        RECT pr;
        if (hWnd == IntPtr.Zero || !IsWindow(hWnd) || !GetWindowRect(hWnd, out pr)) return false;
        int pw = pr.Right - pr.Left;
        int ph = pr.Bottom - pr.Top;
        if (pw < 100 || ph < 100) return false;

        RECT foundChild = new RECT();
        bool hasChild = false;

        EnumChildWindows(hWnd, (child, lParam) => {
            var cls = new StringBuilder(128);
            GetClassName(child, cls, cls.Capacity);
            string name = cls.ToString();
            if (name == "Chrome_RenderWidgetHostHWND") {
                RECT cr;
                if (GetWindowRect(child, out cr)) {
                    int cw = cr.Right - cr.Left;
                    int ch = cr.Bottom - cr.Top;
                    if (cw >= 120 && ch >= 120) {
                        foundChild = cr;
                        hasChild = true;
                        return false;
                    }
                }
            }
            return true;
        }, IntPtr.Zero);

        uint dpi = 96;
        try { dpi = GetDpiForWindow(hWnd); } catch { dpi = 96; }
        if (dpi < 96) dpi = 96;
        double scale = dpi / 96.0;

        if (hasChild) {
            // Convert child screen coords to parent-relative coords + 2px inner trim to kill Edge's anti-aliased gray rim
            int trim = (int)Math.Ceiling(2.0 * scale);
            clip.Left = Math.Max(0, (foundChild.Left - pr.Left) + trim);
            clip.Top = Math.Max(0, (foundChild.Top - pr.Top) + trim);
            clip.Right = Math.Min(pw, (foundChild.Right - pr.Left) - trim);
            clip.Bottom = Math.Min(ph, (foundChild.Bottom - pr.Top) - trim);
            if ((clip.Right - clip.Left) >= 100 && (clip.Bottom - clip.Top) >= 100) {
                return true;
            }
        }

        // Fallback if child HWND not ready yet
        int side = fallbackSide > 0 ? fallbackSide : (int)Math.Round(10.0 * scale);
        int bottom = fallbackBottom > 0 ? fallbackBottom : (int)Math.Round(10.0 * scale);
        int top = fallbackTop > 0 ? fallbackTop : (int)Math.Round(44.0 * scale);
        clip.Left = side;
        clip.Top = top;
        clip.Right = pw - side;
        clip.Bottom = ph - bottom;
        return true;
    }

    public static void ApplyFramelessClip(IntPtr hWnd, int fallbackTop, int fallbackSide, int fallbackBottom) {
        RECT clip;
        if (!GetContentClipRect(hWnd, fallbackTop, fallbackSide, fallbackBottom, out clip)) return;
        IntPtr rgn = CreateRoundRectRgn(clip.Left, clip.Top, clip.Right, clip.Bottom, 18, 18);
        if (rgn != IntPtr.Zero) {
            SetWindowRgn(hWnd, rgn, true);
        }
    }

    public static void MakeFrameless(IntPtr hWnd) {
        if (hWnd == IntPtr.Zero || !IsWindow(hWnd)) return;
        long style = GetStyle(hWnd, GWL_STYLE);
        style &= ~(WS_CAPTION | WS_THICKFRAME | WS_MINIMIZEBOX | WS_MAXIMIZEBOX | WS_SYSMENU | WS_BORDER);
        style |= WS_POPUP;
        SetStyle(hWnd, GWL_STYLE, style);

        long ex = GetStyle(hWnd, GWL_EXSTYLE);
        ex &= ~(WS_EX_DLGMODALFRAME | WS_EX_CLIENTEDGE | WS_EX_STATICEDGE | WS_EX_APPWINDOW);
        ex |= WS_EX_LAYERED | WS_EX_TOOLWINDOW | WS_EX_TOPMOST;
        SetStyle(hWnd, GWL_EXSTYLE, ex);

        SetWindowPos(hWnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE | SWP_FRAMECHANGED);
    }

    public static void KeepAboveDesktop(IntPtr hWnd) {
        if (hWnd == IntPtr.Zero || !IsWindow(hWnd)) return;
        if (IsIconic(hWnd) || !IsWindowVisible(hWnd)) {
            ShowWindow(hWnd, SW_SHOWNOACTIVATE);
        }
        SetWindowPos(hWnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE);
    }

    public static void ApplyOverlay(IntPtr hWnd, byte alpha, bool clickThrough) {
        if (hWnd == IntPtr.Zero || !IsWindow(hWnd)) return;
        long ex = GetStyle(hWnd, GWL_EXSTYLE);
        ex |= WS_EX_LAYERED | WS_EX_TOOLWINDOW;
        if (clickThrough) ex |= WS_EX_TRANSPARENT;
        else ex &= ~WS_EX_TRANSPARENT;
        SetStyle(hWnd, GWL_EXSTYLE, ex);
        SetLayeredWindowAttributes(hWnd, 0, alpha, LWA_ALPHA);
        SetWindowPos(hWnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE | SWP_FRAMECHANGED);
    }

    public static void SetAlpha(IntPtr hWnd, byte alpha) {
        if (hWnd == IntPtr.Zero || !IsWindow(hWnd)) return;
        SetLayeredWindowAttributes(hWnd, 0, alpha, LWA_ALPHA);
    }

    public static void SetBounds(IntPtr hWnd, int x, int y, int w, int h) {
        if (hWnd == IntPtr.Zero || !IsWindow(hWnd)) return;
        SetWindowPos(hWnd, HWND_TOPMOST, x, y, w, h, SWP_NOACTIVATE);
    }

    public static int PollHotKeyId() {
        MSG msg;
        if (PeekMessage(out msg, IntPtr.Zero, WM_HOTKEY, WM_HOTKEY, PM_REMOVE)) {
            return msg.wParam.ToInt32();
        }
        return 0;
    }
}
"@

Add-Type -TypeDefinition $win32Code -Language CSharp
# CRITICAL: Enable Per-Monitor DPI Awareness so GetCursorPos, GetWindowRect, SetWindowPos & SetWindowRgn all match 1:1!
[DoomWin32]::EnableDpiAwareness()

function KeyNameToVk([string]$k) {
  switch -Regex ($k.ToLowerInvariant()) {
    '^(ctrl|control)$'     { return 0x11 }
    '^alt$'                { return 0x12 }
    '^shift$'              { return 0x10 }
    '^(down|arrowdown)$'   { return 0x28 }
    '^(up|arrowup)$'       { return 0x26 }
    '^(left|arrowleft)$'   { return 0x25 }
    '^(right|arrowright)$' { return 0x27 }
    '^space$'              { return 0x20 }
    '^enter$'              { return 0x0D }
    '^tab$'                { return 0x09 }
    '^backspace$'          { return 0x08 }
    '^delete$'             { return 0x2E }
    '^insert$'             { return 0x2D }
    '^home$'               { return 0x24 }
    '^end$'                { return 0x23 }
    '^pageup$'             { return 0x21 }
    '^pagedown$'           { return 0x22 }
    '^f([1-9]|1[0-2])$'    { return (0x6F + [int]$Matches[1]) }
    '^[a-z]$'              { return [int][byte][char]($k.ToUpperInvariant()) }
    '^[0-9]$'              { return [int][byte][char]$k }
    '^numpad([0-9])$'      { return (0x60 + [int]$Matches[1]) }
    default                { return 0 }
  }
}

function Parse-HotKey([string]$combo) {
  if ([string]::IsNullOrWhiteSpace($combo)) { return $null }
  $mods = [uint32]0x4000 # MOD_NOREPEAT
  $vk = [uint32]0
  $parts = $combo -split '\+' | ForEach-Object { $_.Trim() }
  foreach ($p in $parts) {
    switch -Regex ($p.ToLowerInvariant()) {
      '^(ctrl|control)$' { $mods = $mods -bor 0x0002 }
      '^alt$'            { $mods = $mods -bor 0x0001 }
      '^shift$'          { $mods = $mods -bor 0x0004 }
      '^(win|meta)$'     { $mods = $mods -bor 0x0008 }
      default {
        $v = KeyNameToVk $p
        if ($v -gt 0) { $vk = [uint32]$v }
      }
    }
  }
  if ($vk -eq 0) { return $null }
  return @{ Mods = $mods; Vk = $vk }
}

function Parse-HoldVks([string]$combo) {
  $vks = @()
  if ([string]::IsNullOrWhiteSpace($combo)) { return $vks }
  foreach ($p in ($combo -split '\+')) {
    $v = KeyNameToVk ($p.Trim())
    if ($v -gt 0) { $vks += $v }
  }
  return $vks
}

function Test-HoldCombo([int[]]$vks) {
  if (-not $vks -or $vks.Count -eq 0) { return $false }
  foreach ($v in $vks) {
    if (-not [DoomWin32]::IsKeyDown($v)) { return $false }
  }
  return $true
}

$baseUrl = "http://127.0.0.1:$Port"
$launchUrl = if ($TargetUrl) { $TargetUrl } else { "$baseUrl/pip.html" }

$hwnd = [IntPtr]::Zero
if ($NativePip) {
  # Attach directly to Chromium's native borderless Picture-in-Picture window!
  for ($i = 0; $i -lt 150; $i++) {
    $hwnd = [DoomWin32]::FindNativePipWindow()
    if ($hwnd -ne [IntPtr]::Zero) { break }
    Start-Sleep -Milliseconds 100
  }
  if ($hwnd -eq [IntPtr]::Zero) {
    Write-Error "Could not find native Picture-in-Picture window."
    exit 1
  }
  # Ensure WS_EX_LAYERED + WS_EX_TOOLWINDOW (Win+D immunity) without touching native PiP's clean borderless frame
  [DoomWin32]::ApplyOverlay($hwnd, [byte]230, $false)
} else {
  $beforeWindows = [DoomWin32]::SnapshotVisibleWindows()

  if ($BrowserPath -and (Test-Path $BrowserPath)) {
    $args = @(
      "--app=$launchUrl",
      "--window-size=340,610",
      "--window-position=100,100",
      "--new-window"
    )
    if ($ProfileDir) {
      $args += "--user-data-dir=$ProfileDir"
      $args += "--no-first-run"
      $args += "--no-default-browser-check"
    }
    Start-Process -FilePath $BrowserPath -ArgumentList $args | Out-Null
  }

  for ($i = 0; $i -lt 150; $i++) {
    $hwnd = [DoomWin32]::FindWindowByTitleOrNew($WindowTitleHint, $beforeWindows)
    if ($hwnd -ne [IntPtr]::Zero) { break }
    Start-Sleep -Milliseconds 100
  }

  if ($hwnd -eq [IntPtr]::Zero) {
    Write-Error "Could not find DoomScroll PiP window."
    exit 1
  }

  Start-Sleep -Milliseconds 400
  [DoomWin32]::MakeFrameless($hwnd)
  [DoomWin32]::ApplyFramelessClip($hwnd, 0, 0, 0)
}
$topCropPx = 0
$sideCropPx = 0
$bottomCropPx = 0

$actionMap = @{
  1 = "next"
  2 = "prev"
  3 = "like"
  4 = "toggleLock"
  5 = "playPause"
  6 = "closeAll"
}
$registeredCombos = @{}
$holdBindStr = "Ctrl+Alt"
$holdVks = Parse-HoldVks $holdBindStr

function Sync-HotKeys($hotkeys) {
  if (-not $hotkeys) { return }
  $pairs = @(
    @{ Id = 1; Key = $hotkeys.next },
    @{ Id = 2; Key = $hotkeys.prev },
    @{ Id = 3; Key = $hotkeys.like },
    @{ Id = 4; Key = $hotkeys.lock },
    @{ Id = 5; Key = $hotkeys.playPause },
    @{ Id = 6; Key = $hotkeys.closeAll }
  )
  foreach ($item in $pairs) {
    $id = $item.Id
    $combo = [string]$item.Key
    if ($registeredCombos[$id] -eq $combo) { continue }
    [DoomWin32]::UnregisterHotKey([IntPtr]::Zero, $id) | Out-Null
    $parsed = Parse-HotKey $combo
    if ($parsed) {
      [DoomWin32]::RegisterHotKey([IntPtr]::Zero, $id, $parsed.Mods, $parsed.Vk) | Out-Null
      $registeredCombos[$id] = $combo
    } else {
      $registeredCombos[$id] = ""
    }
  }
  if ($hotkeys.dragResize -and ([string]$hotkeys.dragResize -ne $script:holdBindStr)) {
    $script:holdBindStr = [string]$hotkeys.dragResize
    $script:holdVks = Parse-HoldVks $script:holdBindStr
  }
}

function Send-Command([string]$cmd) {
  try {
    $body = (@{ command = $cmd } | ConvertTo-Json -Compress)
    Invoke-RestMethod -Method Post -Uri "$baseUrl/api/doomscroll/command" -ContentType "application/json" -Body $body -TimeoutSec 2 | Out-Null
  } catch { }
}

$lastAlpha = -1
$lastLocked = $false
$tempUnlockedForDrag = $false
$dragMode = "" # "" | "move" | "resize" | "free-move-pending" | "free-move"
$dragStartCursor = New-Object DoomWin32+POINT
$dragStartRect = New-Object DoomWin32+RECT
$pollTick = 0

try {
  while ([DoomWin32]::IsWindow($hwnd)) {
    # 1. Poll global hotkeys
    while ($true) {
      $hkId = [DoomWin32]::PollHotKeyId()
      if ($hkId -eq 0) { break }
      $action = $actionMap[$hkId]
      if ($action -eq "closeAll") {
        Send-Command "closeAll"
        [DoomWin32]::PostMessage($hwnd, [DoomWin32]::WM_CLOSE, [IntPtr]::Zero, [IntPtr]::Zero) | Out-Null
        break
      } elseif ($action -eq "toggleLock") {
        $lastLocked = -not [bool]$lastLocked
        $alphaByte = if ($lastAlpha -ge 0) { [byte]$lastAlpha } else { [byte]230 }
        [DoomWin32]::ApplyOverlay($hwnd, $alphaByte, ($lastLocked -and (-not $tempUnlockedForDrag)))
        Send-Command "toggleLock"
      } elseif ($action) {
        Send-Command $action
      }
    }

    # 2. Mouse Drag & Resize (all in exact 1:1 physical pixels!)
    $holdActive = Test-HoldCombo $script:holdVks
    $lmb = [DoomWin32]::IsKeyDown([DoomWin32]::VK_LBUTTON)
    $rmb = [DoomWin32]::IsKeyDown([DoomWin32]::VK_RBUTTON)
    $cur = New-Object DoomWin32+POINT
    [DoomWin32]::GetCursorPos([ref]$cur) | Out-Null

    if ($holdActive) {
      if ($lastLocked -and (-not $tempUnlockedForDrag)) {
        $tempUnlockedForDrag = $true
        $alphaByte = if ($lastAlpha -ge 0) { [byte]$lastAlpha } else { [byte]230 }
        [DoomWin32]::ApplyOverlay($hwnd, $alphaByte, $false)
      }

      if ($dragMode -eq "" -or $dragMode -eq "free-move-pending") {
        if ($lmb -or $rmb) {
          $r = New-Object DoomWin32+RECT
          if ([DoomWin32]::GetWindowRect($hwnd, [ref]$r)) {
            if ($cur.X -ge ($r.Left - 24) -and $cur.X -le ($r.Right + 24) -and $cur.Y -ge ($r.Top - 24) -and $cur.Y -le ($r.Bottom + 24)) {
              $dragMode = if ($rmb) { "resize" } else { "move" }
              $dragStartCursor = $cur
              $dragStartRect = $r
            }
          }
        }
      } elseif ($dragMode -eq "move") {
        if ($lmb) {
          $nx = $dragStartRect.Left + ($cur.X - $dragStartCursor.X)
          $ny = $dragStartRect.Top + ($cur.Y - $dragStartCursor.Y)
          $w = $dragStartRect.Right - $dragStartRect.Left
          $h = $dragStartRect.Bottom - $dragStartRect.Top
          [DoomWin32]::SetBounds($hwnd, $nx, $ny, $w, $h)
        } else {
          $dragMode = ""
        }
      } elseif ($dragMode -eq "resize") {
        if ($rmb) {
          $dx = $cur.X - $dragStartCursor.X
          $dy = $cur.Y - $dragStartCursor.Y
          $startH = $dragStartRect.Bottom - $dragStartRect.Top
          $deltaH = $dy + [int]([Math]::Round($dx * (16.0 / 9.0)))
          $newH = [Math]::Max(240, [Math]::Min(1200, $startH + $deltaH))
          $newW = [int][Math]::Round($newH * (9.0 / 16.0))
          [DoomWin32]::SetBounds($hwnd, $dragStartRect.Left, $dragStartRect.Top, $newW, $newH)
          if (-not $NativePip) {
            [DoomWin32]::ApplyFramelessClip($hwnd, $topCropPx, $sideCropPx, $bottomCropPx)
          }
        } else {
          $dragMode = ""
        }
      }
    } else {
      if ($tempUnlockedForDrag) {
        $tempUnlockedForDrag = $false
        $alphaByte = if ($lastAlpha -ge 0) { [byte]$lastAlpha } else { [byte]230 }
        [DoomWin32]::ApplyOverlay($hwnd, $alphaByte, [bool]$lastLocked)
      }
      if ($dragMode -eq "move" -or $dragMode -eq "resize") {
        $dragMode = ""
      }

      # Plain LMB drag on middle video area when NOT Locked (native PiP already has built-in native LMB drag!)
      if ((-not $NativePip) -and (-not $lastLocked)) {
        if ($dragMode -eq "" -and $lmb) {
          $r = New-Object DoomWin32+RECT
          $clip = New-Object DoomWin32+RECT
          if ([DoomWin32]::GetWindowRect($hwnd, [ref]$r) -and [DoomWin32]::GetContentClipRect($hwnd, $topCropPx, $sideCropPx, $bottomCropPx, [ref]$clip)) {
            $visLeft = $r.Left + $clip.Left
            $visRight = $r.Left + $clip.Right
            $visTop = $r.Top + $clip.Top
            $visBottom = $r.Top + $clip.Bottom
            # Leave top 44px and bottom 56px for HUD controls/sliders
            if ($cur.X -ge $visLeft -and $cur.X -le $visRight -and $cur.Y -ge ($visTop + 44) -and $cur.Y -le ($visBottom - 56)) {
              $dragMode = "free-move-pending"
              $dragStartCursor = $cur
              $dragStartRect = $r
            }
          }
        } elseif ($dragMode -eq "free-move-pending") {
          if (-not $lmb) {
            $dragMode = ""
          } elseif (([Math]::Abs($cur.X - $dragStartCursor.X) -ge 5) -or ([Math]::Abs($cur.Y - $dragStartCursor.Y) -ge 5)) {
            $dragMode = "free-move"
          }
        } elseif ($dragMode -eq "free-move") {
          if ($lmb) {
            $nx = $dragStartRect.Left + ($cur.X - $dragStartCursor.X)
            $ny = $dragStartRect.Top + ($cur.Y - $dragStartCursor.Y)
            $w = $dragStartRect.Right - $dragStartRect.Left
            $h = $dragStartRect.Bottom - $dragStartRect.Top
            [DoomWin32]::SetBounds($hwnd, $nx, $ny, $w, $h)
          } else {
            $dragMode = ""
          }
        }
      } else {
        $dragMode = ""
      }
    }

    # 2a. Dynamic Opacity (smooth hover fade in Lock and/or Unlocked mode)
    if ($null -eq $script:dynEnabled) {
      $script:dynEnabled = $false
      $script:dynHoverAlpha = 64
      $script:dynIdleAlpha = 242
      $script:dynInLock = $true
      $script:dynInUnlocked = $false
      $script:curAlpha = 230.0
      $script:appliedAlpha = -1
    }
    $useDyn = $script:dynEnabled -and (($lastLocked -and $script:dynInLock) -or ((-not $lastLocked) -and $script:dynInUnlocked))
    $targetAlpha = if ($useDyn) {
      if ($holdActive -or $dragMode -ne "") {
        [double]$script:dynIdleAlpha
      } else {
        $wr = New-Object DoomWin32+RECT
        $hov = ([DoomWin32]::GetWindowRect($hwnd, [ref]$wr)) -and ($cur.X -ge $wr.Left -and $cur.X -le $wr.Right -and $cur.Y -ge $wr.Top -and $cur.Y -le $wr.Bottom)
        if ($hov) { [double]$script:dynHoverAlpha } else { [double]$script:dynIdleAlpha }
      }
    } else {
      if ($lastAlpha -ge 0) { [double]$lastAlpha } else { 230.0 }
    }
    $diffA = $targetAlpha - $script:curAlpha
    if ([Math]::Abs($diffA) -le 22.0) {
      $script:curAlpha = $targetAlpha
    } else {
      $script:curAlpha += ([Math]::Sign($diffA) * 22.0)
    }
    $nextA = [int][Math]::Max(12, [Math]::Min(255, [Math]::Round($script:curAlpha)))
    if ($nextA -ne $script:appliedAlpha) {
      $script:appliedAlpha = $nextA
      [DoomWin32]::SetAlpha($hwnd, [byte]$nextA)
    }

    # 2b. Prevent Win+D / Show Desktop from minimizing PiP
    if (($pollTick % 8) -eq 0 -and $dragMode -eq "") {
      [DoomWin32]::KeepAboveDesktop($hwnd)
      if ((-not $NativePip) -and (($pollTick % 64) -eq 0)) {
        [DoomWin32]::ApplyFramelessClip($hwnd, $topCropPx, $sideCropPx, $bottomCropPx)
      }
    }

    # 3. Every ~320ms sync opacity, lock, hotkeys & close flag from server.js
    if (($pollTick % 20) -eq 0) {
      try {
        $st = Invoke-RestMethod -Uri "$baseUrl/api/doomscroll/state" -TimeoutSec 2
        if ($st.closeRequested) {
          [DoomWin32]::PostMessage($hwnd, [DoomWin32]::WM_CLOSE, [IntPtr]::Zero, [IntPtr]::Zero) | Out-Null
          break
        }
        $opacity = [double]($st.config.opacity)
        if ($opacity -lt 0.15) { $opacity = 0.15 }
        if ($opacity -gt 1.0) { $opacity = 1.0 }
        $alphaByte = [byte][Math]::Round($opacity * 255)
        $locked = [bool]$st.locked

        if (-not $NativePip) {
          $srvCrop = if ($st.topCropPx -and [int]$st.topCropPx -gt 0) { [int]$st.topCropPx } else { 0 }
          $srvSide = if ($st.sideCropPx -and [int]$st.sideCropPx -gt 0) { [int]$st.sideCropPx } else { 0 }
          $srvBottom = if ($st.bottomCropPx -and [int]$st.bottomCropPx -gt 0) { [int]$st.bottomCropPx } else { 0 }
          if ($srvCrop -ne $topCropPx -or $srvSide -ne $sideCropPx -or $srvBottom -ne $bottomCropPx) {
            $topCropPx = $srvCrop
            $sideCropPx = $srvSide
            $bottomCropPx = $srvBottom
            [DoomWin32]::ApplyFramelessClip($hwnd, $topCropPx, $sideCropPx, $bottomCropPx)
          }
        }

        if ($st.config.dynamicOpacity) {
          $d = $st.config.dynamicOpacity
          $script:dynEnabled = [bool]$d.enabled
          $ho = [double]($d.hoverOpacity); if ($ho -lt 0.05) { $ho = 0.05 }; if ($ho -gt 1.0) { $ho = 1.0 }
          $io = [double]($d.idleOpacity); if ($io -lt 0.10) { $io = 0.10 }; if ($io -gt 1.0) { $io = 1.0 }
          $script:dynHoverAlpha = [int][Math]::Round($ho * 255)
          $script:dynIdleAlpha = [int][Math]::Round($io * 255)
          $script:dynInLock = [bool]$d.inLock
          $script:dynInUnlocked = [bool]$d.inUnlocked
        }

        $lastAlpha = $alphaByte
        if ($locked -ne $lastLocked -or $script:appliedAlpha -lt 0) {
          $lastLocked = $locked
          $aUse = if ($script:appliedAlpha -ge 0) { [byte]$script:appliedAlpha } else { $alphaByte }
          [DoomWin32]::ApplyOverlay($hwnd, $aUse, ($locked -and (-not $tempUnlockedForDrag)))
        }
        Sync-HotKeys $st.config.hotkeys
      } catch { }
    }

    $pollTick++
    Start-Sleep -Milliseconds 16
  }
} finally {
  foreach ($id in $actionMap.Keys) {
    [DoomWin32]::UnregisterHotKey([IntPtr]::Zero, $id) | Out-Null
  }
  try {
    Invoke-RestMethod -Method Post -Uri "$baseUrl/api/doomscroll/helper-exited" -TimeoutSec 2 | Out-Null
  } catch { }
}
