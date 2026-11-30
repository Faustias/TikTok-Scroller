![TikTok Scroller Banner](assets/banner.png)

# TikTok Collection Scroller

A lightweight, zero-lag PC desktop scroller for large TikTok saved collections.

🔗 **Repository:** [github.com/Faustias/TikTok-Scroller](https://github.com/Faustias/TikTok-Scroller)

TikTok's official web and mobile apps struggle with large collections (500–2000+ videos): videos fail to load, memory usage climbs rapidly, and scrolling gets progressively slower. **TikTok Collection Scroller** solves this by streaming your collection cleanly on PC without downloading gigabytes of videos to disk.

## Features

- **Zero memory leak / zero lag**: Only **1 `<video>` element** is ever active in memory. Watching video #2000 uses the exact same RAM as video #1.
- **Background streaming loader + local cache**: Uses `yt-dlp --flat-playlist` to progressively discover all videos in a collection while you start watching from video #1 immediately. Lists are cached locally in `data/store.json`.
- **Instant transitions**: Prefetches stream URLs for the next 2 videos in the background and proxies streams locally with full HTTP `Range` support (smooth seeking, H.264 hardware decoding).
- **Virtualized sidebar**: Renders only ~20 visible rows even for 10,000+ videos, with instant search and jump-to-number (`#`).
- **Remembers your position**: Automatically saves which video you stopped on for every collection.
- **Resizable centered player**: Drag the top-left corner handle outside the player to scale it up or down while keeping it centered (double-click to reset).
- **Private collections support**: Supports browser cookies (`Firefox`, etc.) or exported `cookies.txt`.
- **Saved Videos, Reposts & Liked Videos**: Import official TikTok data export (`user_data_tiktok.json` / `.txt`) or use the built-in 1-click **Browser Capture** helper on `tiktok.com` to stream your Reposts and Favorites directly into the app.
- **Built-in Updates & Dependencies panel**: Red button next to `?` lets you install/update `yt-dlp`, `Node.js`, and check/apply app updates from GitHub.
- **Bilingual UI**: English (default) and Russian (`EN` / `RU` switcher in the bottom-right corner).
- **Zero npm dependencies**: Pure Node.js backend + vanilla HTML/CSS/JS frontend.

## Quick Start (Windows)

1. Download or clone this repository.
2. Double-click **`Setup.bat`** - it checks for `Node.js` and `yt-dlp` (installing them via `winget` if missing), creates a Desktop shortcut with the app icon, and launches the app.
3. Next time, launch directly from the **TikTok Scroller** Desktop shortcut or **`TikTokScroller.vbs`** (no console window).

### Manual Start (any OS)

Requires **Node.js 20+** and **`yt-dlp`** in `PATH`:

```bash
node server.js
```

Then open `http://127.0.0.1:47832` in your browser.

## Updating `yt-dlp`

If TikTok changes its webpage structure and videos stop loading, update `yt-dlp` without redownloading this app:
- Click **`?` → Update yt-dlp** inside the app, OR
- Run **`Update-yt-dlp.bat`** (or `yt-dlp -U` in terminal).

## Keyboard Shortcuts

| Action | Shortcut |
| :--- | :--- |
| Next video | `↓` / `S` / `Mouse Wheel Down` |
| Previous video | `↑` / `W` / `Mouse Wheel Up` |
| Play / Pause | `Space` / Click video |
| Seek ±5 sec | `←` / `→` |
| Mute / Unmute | `M` |
| Auto-advance | `A` |
| Random video | `R` |
| Open original on TikTok | `O` |
| Toggle sidebar | `B` |

---

## Русский (кратко)

Локальная программа для ПК, которая заменяет скроллер больших коллекций TikTok без зависаний и скачивания всех видео на диск.

- **Установка на Windows**: запустите **`Setup.bat`** - он сам проверит и установит `Node.js` и `yt-dlp` через `winget`, создаст ярлык на рабочем столе и откроет программу.
- **Язык**: переключение **EN / RU** находится в правом нижнем углу окна.
- **Обновление `yt-dlp`**: кнопка **«Обновить yt-dlp»** внутри окна `?` или файл **`Update-yt-dlp.bat`**.

## License

[MIT](LICENSE)
