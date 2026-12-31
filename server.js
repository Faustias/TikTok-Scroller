'use strict';

const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 47832;
const HOST = '127.0.0.1';
const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const GITHUB_REPO = 'Faustias/TikTok-Scroller';
const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;

function getAppVersion() {
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
    return String(pkg.version || '1.0.0').replace(/^v/i, '');
  } catch {
    return '1.0.0';
  }
}

fs.mkdirSync(DATA_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// Persistent Store (Atomic JSON)
// ---------------------------------------------------------------------------
const DEFAULT_DOOMSCROLL_CONFIG = {
  engine: 'tauri-rust', // 'tauri-rust' (Recommended) | 'native-pip'
  opacity: 0.9,
  dynamicOpacity: {
    enabled: false,
    hoverOpacity: 0.25,
    idleOpacity: 0.95,
    inLock: true,
    inUnlocked: false,
  },
  autoScroll: true,
  autoScrollPictures: false,
  autoSkipEndedLives: true,
  alwaysOpenInTikTokAccount: false,
  lockAndScroll: false,
  source: 'feed',
  collectionId: null,
  region: 'US',
  hotkeys: {
    next: 'Ctrl+Alt+Down',
    prev: 'Ctrl+Alt+Up',
    like: 'Ctrl+Alt+K',
    lock: 'Ctrl+Alt+L',
    playPause: 'Ctrl+Alt+Space',
    dragResize: 'Ctrl+Alt',
    closeAll: 'Ctrl+Alt+X',
  },
};

let store = {
  collections: [],
  lastCollectionId: null,
  tiktokAccount: null,
  tiktokAccounts: [],
  activeAccountId: 'default',
  doomscroll: {
    ...DEFAULT_DOOMSCROLL_CONFIG,
    dynamicOpacity: { ...DEFAULT_DOOMSCROLL_CONFIG.dynamicOpacity },
    hotkeys: { ...DEFAULT_DOOMSCROLL_CONFIG.hotkeys },
  },
};

let pendingLoginAccountId = null;

function getActiveAccountEntry() {
  if (!Array.isArray(store.tiktokAccounts)) store.tiktokAccounts = [];
  if (store.tiktokAccounts.length === 0 && store.tiktokAccount) {
    store.tiktokAccounts.push({
      id: 'default',
      username: store.tiktokAccount.username || store.tiktokAccount.nickname || 'account',
      nickname: store.tiktokAccount.nickname || store.tiktokAccount.username || 'Account',
      avatar: store.tiktokAccount.avatar || '',
      profileName: 'tauri-webview-profile',
      updatedAt: store.tiktokAccount.updatedAt || Date.now(),
    });
    store.activeAccountId = 'default';
  }
  return store.tiktokAccounts.find((a) => a.id === store.activeAccountId) || store.tiktokAccounts[0] || null;
}

function getActiveWebviewProfileDir() {
  const acc = getActiveAccountEntry();
  const folder = (acc && acc.profileName) ? acc.profileName : 'tauri-webview-profile';
  return path.join(DATA_DIR, folder);
}

function loadStore() {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.collections)) {
        store.collections = parsed.collections;
      }
      if (parsed && typeof parsed.lastCollectionId === 'string') {
        store.lastCollectionId = parsed.lastCollectionId;
      }
      if (parsed && parsed.tiktokAccount && typeof parsed.tiktokAccount === 'object') {
        store.tiktokAccount = parsed.tiktokAccount;
      }
      if (parsed && Array.isArray(parsed.tiktokAccounts)) {
        store.tiktokAccounts = parsed.tiktokAccounts;
      }
      if (parsed && typeof parsed.activeAccountId === 'string') {
        store.activeAccountId = parsed.activeAccountId;
      }
      getActiveAccountEntry();
      if (parsed && parsed.doomscroll && typeof parsed.doomscroll === 'object') {
        store.doomscroll = {
          ...DEFAULT_DOOMSCROLL_CONFIG,
          ...parsed.doomscroll,
          dynamicOpacity: {
            ...DEFAULT_DOOMSCROLL_CONFIG.dynamicOpacity,
            ...(parsed.doomscroll.dynamicOpacity || {}),
          },
          hotkeys: {
            ...DEFAULT_DOOMSCROLL_CONFIG.hotkeys,
            ...(parsed.doomscroll.hotkeys || {}),
          },
        };
      }
    } else if (!fs.existsSync(path.join(ROOT_DIR, 'pip-tauri', 'tt-doomscroll-pip.exe'))) {
      store.doomscroll.engine = 'native-pip';
    }
  } catch (err) {
    console.error('[store] Failed to load store.json:', err.message);
  }
}

let saveTimer = null;
function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saveStoreNow();
  }, 400);
}

function saveStoreNow() {
  try {
    const tmpPath = STORE_PATH + '.tmp';
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpPath, STORE_PATH);
  } catch (err) {
    console.error('[store] Failed to save store.json:', err.message);
  }
}

loadStore();

// ---------------------------------------------------------------------------
// In-Memory State: Active Collection Loads & Resolved Video Stream Cache
// ---------------------------------------------------------------------------
// jobId -> { collectionId, proc, status, count, error, clients: Set<res> }
const activeJobs = new Map();

// videoKey (videoId + '::' + cookiesBrowser) -> { url, headers, meta, expiresAt }
const streamCache = new Map();
const resolvingPromises = new Map();
const STREAM_TTL_MS = 25 * 60 * 1000; // 25 minutes
const VALID_BROWSERS = new Set(['none', 'chrome', 'edge', 'firefox', 'brave', 'opera', 'vivaldi']);

function sanitizeBrowser(browser) {
  const b = String(browser || 'none').toLowerCase().trim();
  return VALID_BROWSERS.has(b) ? b : 'none';
}

function buildCookieArgs(cookiesBrowser, cookiesFile) {
  const args = [];
  if (cookiesFile && typeof cookiesFile === 'string' && fs.existsSync(cookiesFile)) {
    args.push('--cookies', cookiesFile);
  } else {
    const b = sanitizeBrowser(cookiesBrowser);
    if (b !== 'none') {
      args.push('--cookies-from-browser', b);
    }
  }
  return args;
}

function extractHandle(entry, url) {
  const candidates = [entry.uploader, entry.creator, entry.channel, entry.uploader_id, entry.channel_id];
  for (const c of candidates) {
    if (c && !/^\d+$/.test(String(c).trim())) {
      return String(c).trim().replace(/^@/, '');
    }
  }
  const m = String(url || '').match(/\/@([^/?#]+)/);
  if (m) return decodeURIComponent(m[1]);
  return String(entry.uploader_id || '').trim().replace(/^@/, '');
}

function normalizeVideoEntry(entry) {
  if (!entry || typeof entry !== 'object') return null;
  const id = String(entry.id || entry.display_id || '').trim();
  const rawUrl = entry.webpage_url || entry.url || '';
  const handle = extractHandle(entry, rawUrl);
  let url = rawUrl;
  if (!url || !/^https?:\/\//i.test(url)) {
    if (id) {
      url = `https://www.tiktok.com/@${handle || 'user'}/video/${id}`;
    } else {
      return null;
    }
  }

  let thumb = entry.thumbnail || '';
  if (!thumb && Array.isArray(entry.thumbnails) && entry.thumbnails.length > 0) {
    thumb = entry.thumbnails[entry.thumbnails.length - 1]?.url || entry.thumbnails[0]?.url || '';
  }

  return {
    id: id || crypto.createHash('sha1').update(url).digest('hex').slice(0, 16),
    url,
    title: String(entry.title || entry.description || '').trim(),
    description: String(entry.description || entry.title || '').trim(),
    author: handle,
    authorName: String(entry.creator || entry.uploader || handle || '').trim(),
    duration: Number.isFinite(entry.duration) ? Math.round(entry.duration) : null,
    thumbnail: thumb,
    viewCount: Number.isFinite(entry.view_count) ? entry.view_count : null,
    likeCount: Number.isFinite(entry.like_count) ? entry.like_count : null,
    timestamp: Number.isFinite(entry.timestamp) ? entry.timestamp : null,
  };
}

function formatYtDlpError(stderrLines, code) {
  const cleaned = stderrLines
    .filter((l) => !/^Deprecated Feature:/i.test(l) && !/^WARNING:/i.test(l));
  const joined = cleaned.slice(-3).join(' | ');
  if (/Could not copy .* cookie database|Failed to decrypt with DPAPI/i.test(joined)) {
    return 'Браузер (Chrome/Edge) блокирует чтение cookies на Windows. Если коллекция публичная - выберите «Без cookies». Если приватная - выберите Firefox или загрузите файл cookies.txt.';
  }
  return joined || `yt-dlp завершился с кодом ${code}. Проверьте ссылку или настройки Cookies.`;
}

function extractCollectionTitle(url, fallback) {
  if (fallback && fallback.trim()) return fallback.trim();
  try {
    const u = new URL(url);
    const match = u.pathname.match(/\/collection\/([^/?#]+)/i);
    if (match) {
      const decoded = decodeURIComponent(match[1]);
      return decoded.replace(/-\d{10,}$/, '').replace(/[-_]+/g, ' ').trim() || decoded;
    }
    const userMatch = u.pathname.match(/\/@([^/?#]+)/i);
    if (userMatch) return `@${decodeURIComponent(userMatch[1])}`;
  } catch {
    // ignore
  }
  return 'Коллекция TikTok';
}

// ---------------------------------------------------------------------------
// yt-dlp Collection Loader (Streaming line-by-line JSON)
// ---------------------------------------------------------------------------
function startCollectionLoad(collection, { replace = false } = {}) {
  // Stop any existing job for this collection
  for (const [jid, job] of activeJobs.entries()) {
    if (job.collectionId === collection.id && job.status === 'loading') {
      try { job.proc?.kill(); } catch {}
      activeJobs.delete(jid);
    }
  }

  const jobId = crypto.randomUUID();
  const job = {
    id: jobId,
    collectionId: collection.id,
    proc: null,
    status: 'loading',
    added: 0,
    totalFound: 0,
    error: null,
    stderrLines: [],
    clients: new Set(),
  };
  activeJobs.set(jobId, job);

  const broadcast = (event, payload) => {
    const data = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
    for (const res of job.clients) {
      try { res.write(data); } catch {}
    }
  };

  if (replace) {
    collection.videos = [];
    collection.lastIndex = 0;
  }

  const existingIds = new Set(collection.videos.map((v) => v.id));

  // Support manual multi-line URL paste directly without calling yt-dlp flat-playlist
  if (collection.isManualList) {
    job.status = 'done';
    broadcast('done', {
      collectionId: collection.id,
      total: collection.videos.length,
      added: collection.videos.length,
    });
    return job;
  }

  const args = [
    '--flat-playlist',
    '--dump-json',
    '--no-warnings',
    '--ignore-errors',
    '--socket-timeout', '25',
    '--retries', '3',
    '--encoding', 'utf-8',
    ...buildCookieArgs(collection.cookiesBrowser, collection.cookiesFile),
    collection.url,
  ];

  const proc = spawn('yt-dlp', args, {
    windowsHide: true,
    env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
  });
  job.proc = proc;

  let stdoutBuf = '';
  proc.stdout.setEncoding('utf8');
  proc.stdout.on('data', (chunk) => {
    stdoutBuf += chunk;
    let nlIdx;
    while ((nlIdx = stdoutBuf.indexOf('\n')) !== -1) {
      const line = stdoutBuf.slice(0, nlIdx).trim();
      stdoutBuf = stdoutBuf.slice(nlIdx + 1);
      if (!line) continue;

      try {
        const parsed = JSON.parse(line);
        if (parsed.playlist_title && (!collection.title || collection.title === 'Коллекция TikTok')) {
          collection.title = String(parsed.playlist_title).trim();
        }
        const video = normalizeVideoEntry(parsed);
        if (!video) continue;
        job.totalFound += 1;

        if (!existingIds.has(video.id)) {
          existingIds.add(video.id);
          collection.videos.push(video);
          collection.updatedAt = Date.now();
          job.added += 1;
          scheduleSave();
          broadcast('item', {
            collectionId: collection.id,
            title: collection.title,
            video,
            index: collection.videos.length - 1,
            total: collection.videos.length,
          });
        } else {
          broadcast('progress', {
            collectionId: collection.id,
            total: collection.videos.length,
            scanned: job.totalFound,
          });
        }
      } catch {
        // Non-JSON stdout line, ignore
      }
    }
  });

  proc.stderr.setEncoding('utf8');
  proc.stderr.on('data', (chunk) => {
    const lines = chunk.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (const l of lines) {
      job.stderrLines.push(l);
      if (job.stderrLines.length > 20) job.stderrLines.shift();
    }
  });

  proc.on('error', (err) => {
    job.status = 'error';
    job.error = err.code === 'ENOENT'
      ? 'Не найден yt-dlp в системе (PATH). Установите yt-dlp и перезапустите программу.'
      : err.message;
    broadcast('error', { message: job.error });
  });

  proc.on('close', (code) => {
    saveStoreNow();
    if (job.status === 'cancelled') {
      broadcast('done', {
        collectionId: collection.id,
        total: collection.videos.length,
        added: job.added,
        cancelled: true,
      });
      return;
    }

    if (collection.videos.length === 0 && code !== 0) {
      job.status = 'error';
      job.error = formatYtDlpError(job.stderrLines, code);
      broadcast('error', { message: job.error });
    } else {
      job.status = 'done';
      broadcast('done', {
        collectionId: collection.id,
        title: collection.title,
        total: collection.videos.length,
        added: job.added,
        warning: code !== 0 && job.stderrLines.length > 0 ? job.stderrLines[job.stderrLines.length - 1] : null,
      });
    }
  });

  return job;
}

// ---------------------------------------------------------------------------
// yt-dlp Single Video Resolver (with Cache + Deduplicated In-Flight Promises)
// ---------------------------------------------------------------------------
const COOKIE_ATTRS = new Set(['domain', 'path', 'expires', 'max-age', 'samesite', 'priority', 'secure', 'httponly', 'partitioned']);

function buildCookieHeaderFromYtDlp(rawCookies, existingCookie) {
  const pairs = [];
  if (existingCookie && typeof existingCookie === 'string') {
    pairs.push(existingCookie.trim());
  }
  if (rawCookies && typeof rawCookies === 'string') {
    for (const part of rawCookies.split(';')) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const name = trimmed.slice(0, eq).trim();
      if (!name || COOKIE_ATTRS.has(name.toLowerCase())) continue;
      // Strip surrounding quotes (e.g. tt_chain_token="...") which TikTok CDN rejects with 403
      const val = trimmed.slice(eq + 1).trim().replace(/^"|"$/g, '');
      pairs.push(`${name}=${val}`);
    }
  }
  return pairs.join('; ');
}

async function resolvePhotoPost(video) {
  const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(video.url)}`;
  const res = await fetchJsonUrl(apiUrl);
  const data = res && res.data;
  const images = Array.isArray(data?.images) ? data.images.filter((u) => typeof u === 'string' && /^https?:\/\//i.test(u)) : [];
  if (!data || images.length === 0) {
    throw new Error('Photo slideshow images not found');
  }
  const audioUrl = (typeof data.music === 'string' && /^https?:\/\//i.test(data.music))
    ? data.music
    : ((typeof data.music_info?.play === 'string' && /^https?:\/\//i.test(data.music_info.play)) ? data.music_info.play : '');

  const author = String(data.author?.unique_id || video.author || '').replace(/^@/, '');
  return {
    type: 'photo',
    images,
    audioUrl,
    url: audioUrl,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Referer': 'https://www.tiktok.com/',
    },
    meta: {
      id: video.id,
      title: data.title || video.title || '',
      description: data.title || video.description || '',
      author,
      authorName: data.author?.nickname || author || video.authorName || '',
      duration: Number.isFinite(data.music_info?.duration) ? Math.round(data.music_info.duration) : null,
      thumbnail: data.cover || images[0] || video.thumbnail || '',
      viewCount: Number.isFinite(data.play_count) ? data.play_count : video.viewCount,
      likeCount: Number.isFinite(data.digg_count) ? data.digg_count : video.likeCount,
      commentCount: Number.isFinite(data.comment_count) ? data.comment_count : null,
      width: null,
      height: null,
      isPhoto: true,
      photoCount: images.length,
    },
    expiresAt: Date.now() + STREAM_TTL_MS,
  };
}

function resolveVideoStream(video, cookiesBrowser = 'none', cookiesFile = null) {
  const b = sanitizeBrowser(cookiesBrowser);
  const cacheKey = `${video.id}::${b}`;
  const cached = streamCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return Promise.resolve(cached);
  }

  if (resolvingPromises.has(cacheKey)) {
    return resolvingPromises.get(cacheKey);
  }

  if (/\/photo\/\d+/i.test(video.url)) {
    const p = resolvePhotoPost(video).then((photoResult) => {
      if (streamCache.size > 150) {
        const oldestKey = streamCache.keys().next().value;
        if (oldestKey) streamCache.delete(oldestKey);
      }
      streamCache.set(cacheKey, photoResult);
      resolvingPromises.delete(cacheKey);
      return photoResult;
    }).catch((err) => {
      resolvingPromises.delete(cacheKey);
      throw err;
    });
    resolvingPromises.set(cacheKey, p);
    return p;
  }

  const promise = new Promise((resolve, reject) => {
    const args = [
      '--dump-single-json',
      '--no-warnings',
      '--no-playlist',
      '--socket-timeout', '20',
      '--encoding', 'utf-8',
      '-f', 'best[ext=mp4][vcodec^=h264][acodec!=none][format_id!=download]/best[ext=mp4][vcodec^=avc][acodec!=none][format_id!=download]/best[ext=mp4][vcodec^=h264][acodec!=none]/best[ext=mp4][vcodec!=none][acodec!=none]/best',
      ...buildCookieArgs(b, cookiesFile),
      video.url,
    ];

    const proc = spawn('yt-dlp', args, {
      windowsHide: true,
      env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
    });

    let stdout = '';
    let stderr = '';
    proc.stdout.setEncoding('utf8');
    proc.stderr.setEncoding('utf8');
    proc.stdout.on('data', (d) => { stdout += d; });
    proc.stderr.on('data', (d) => { stderr += d; });

    proc.on('error', (err) => {
      resolvingPromises.delete(cacheKey);
      reject(err);
    });

    proc.on('close', async (code) => {
      if (code !== 0 || !stdout.trim()) {
        const lines = stderr.trim().split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const joined = lines.join(' ');
        // If yt-dlp reports no video formats (TikTok Photo Mode / Slideshow), fall back to photo resolver
        if (/No video formats found|photo/i.test(joined) || /\/photo\//i.test(video.url)) {
          try {
            const photoResult = await resolvePhotoPost(video);
            if (streamCache.size > 150) {
              const oldestKey = streamCache.keys().next().value;
              if (oldestKey) streamCache.delete(oldestKey);
            }
            streamCache.set(cacheKey, photoResult);
            resolvingPromises.delete(cacheKey);
            return resolve(photoResult);
          } catch {
            // Fall through to original error
          }
        }
        resolvingPromises.delete(cacheKey);
        return reject(new Error(formatYtDlpError(lines, code)));
      }
      resolvingPromises.delete(cacheKey);

      try {
        const info = JSON.parse(stdout);
        let directUrl = info.url || '';
        let headers = info.http_headers || {};
        let pickedVcodec = info.vcodec;

        // If yt-dlp returned requested_formats (e.g. separate video/audio), pick best browser-compatible H.264 mp4
        if (!directUrl && Array.isArray(info.formats)) {
          const isH264 = (f) => /^(h264|avc)/i.test(String(f.vcodec || ''));
          const h264Mp4 = info.formats
            .filter((f) => f.url && f.ext === 'mp4' && isH264(f) && f.acodec !== 'none' && !String(f.format_id || '').includes('download'))
            .sort((a, bFmt) => (bFmt.tbr || bFmt.height || 0) - (a.tbr || a.height || 0))[0];
          const mp4 = h264Mp4 || info.formats
            .filter((f) => f.url && f.ext === 'mp4' && f.vcodec !== 'none' && f.acodec !== 'none')
            .sort((a, bFmt) => (bFmt.height || 0) - (a.height || 0))[0];
          const fallback = info.formats.find((f) => f.url && f.vcodec !== 'none') || info.formats[0];
          const picked = mp4 || fallback;
          if (picked) {
            directUrl = picked.url;
            headers = picked.http_headers || headers;
            pickedVcodec = picked.vcodec;
          }
        }

        // Photo Mode posts with background music: yt-dlp returns an audio-only (vcodec === 'none') mp3!
        // Fetch the slideshow images via resolvePhotoPost and keep yt-dlp's working audio stream + headers.
        const isAudioOnly = pickedVcodec === 'none' || info.ext === 'mp3' || info.format_id === 'audio';
        if (isAudioOnly) {
          try {
            const photoResult = await resolvePhotoPost(video);
            const cookieHeader = buildCookieHeaderFromYtDlp(info.cookies, headers['Cookie']);
            if (directUrl && !photoResult.audioUrl) {
              photoResult.audioUrl = directUrl;
              photoResult.url = directUrl;
              photoResult.headers = {
                'User-Agent': headers['User-Agent'] || photoResult.headers['User-Agent'],
                'Referer': headers['Referer'] || 'https://www.tiktok.com/',
                ...(headers['Accept-Language'] ? { 'Accept-Language': headers['Accept-Language'] } : {}),
                ...(cookieHeader ? { 'Cookie': cookieHeader } : {}),
              };
            }
            if (streamCache.size > 150) {
              const oldestKey = streamCache.keys().next().value;
              if (oldestKey) streamCache.delete(oldestKey);
            }
            streamCache.set(cacheKey, photoResult);
            return resolve(photoResult);
          } catch {
            // If photo post lookup fails, fall through
          }
        }

        if (!directUrl) {
          return reject(new Error('Прямой видеопоток не найден (возможно, это фото-слайдшоу или удалённое видео).'));
        }

        const cookieHeader = buildCookieHeaderFromYtDlp(info.cookies, headers['Cookie']);

        const result = {
          url: directUrl,
          headers: {
            'User-Agent': headers['User-Agent'] || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
            'Referer': headers['Referer'] || 'https://www.tiktok.com/',
            ...(headers['Accept-Language'] ? { 'Accept-Language': headers['Accept-Language'] } : {}),
            ...(cookieHeader ? { 'Cookie': cookieHeader } : {}),
          },
          meta: {
            id: video.id,
            title: info.title || video.title || '',
            description: info.description || info.title || video.description || '',
            author: extractHandle(info, video.url) || video.author || '',
            authorName: info.creator || info.uploader || video.authorName || '',
            duration: Number.isFinite(info.duration) ? Math.round(info.duration) : video.duration,
            thumbnail: info.thumbnail || video.thumbnail || '',
            viewCount: Number.isFinite(info.view_count) ? info.view_count : video.viewCount,
            likeCount: Number.isFinite(info.like_count) ? info.like_count : video.likeCount,
            commentCount: Number.isFinite(info.comment_count) ? info.comment_count : null,
            width: info.width || null,
            height: info.height || null,
          },
          expiresAt: Date.now() + STREAM_TTL_MS,
        };

        // Keep cache bounded to 150 entries max
        if (streamCache.size > 150) {
          const oldestKey = streamCache.keys().next().value;
          if (oldestKey) streamCache.delete(oldestKey);
        }
        streamCache.set(cacheKey, result);
        resolve(result);
      } catch (parseErr) {
        reject(new Error('Ошибка разбора ответа yt-dlp: ' + parseErr.message));
      }
    });
  });

  resolvingPromises.set(cacheKey, promise);
  return promise;
}

function prefetchNeighbors(collection, index) {
  const targets = [index + 1, index + 2];
  for (const idx of targets) {
    if (idx >= 0 && idx < collection.videos.length) {
      const v = collection.videos[idx];
      const key = `${v.id}::${sanitizeBrowser(collection.cookiesBrowser)}`;
      if (!streamCache.has(key) && !resolvingPromises.has(key) && resolvingPromises.size < 3) {
        resolveVideoStream(v, collection.cookiesBrowser, collection.cookiesFile).catch(() => {});
      }
    }
  }
}

// ---------------------------------------------------------------------------
// HTTP Range Proxy for Video Streams & Thumbnails
// ---------------------------------------------------------------------------
function proxyUrl(targetUrl, customHeaders, req, res, redirectsLeft = 5) {
  let parsedUrl;
  try {
    parsedUrl = new URL(targetUrl);
  } catch {
    res.writeHead(400);
    res.end('Invalid URL');
    return;
  }

  const client = parsedUrl.protocol === 'https:' ? https : http;
  const headers = {
    ...customHeaders,
  };
  if (req.headers.range) {
    headers['Range'] = req.headers.range;
  }

  const upstreamReq = client.request(parsedUrl, { method: 'GET', headers, timeout: 15000 }, (upstreamRes) => {
    const status = upstreamRes.statusCode || 502;
    if ([301, 302, 303, 307, 308].includes(status) && upstreamRes.headers.location && redirectsLeft > 0) {
      upstreamRes.resume();
      const nextUrl = new URL(upstreamRes.headers.location, parsedUrl).toString();
      proxyUrl(nextUrl, customHeaders, req, res, redirectsLeft - 1);
      return;
    }

    const outHeaders = {};
    const passHeaders = ['content-type', 'content-length', 'content-range', 'accept-ranges'];
    for (const h of passHeaders) {
      if (upstreamRes.headers[h]) {
        outHeaders[h] = upstreamRes.headers[h];
      }
    }
    if (!outHeaders['accept-ranges']) {
      outHeaders['accept-ranges'] = 'bytes';
    }
    // Allow Chromium to cache video bytes locally so looping & seeking never stall on CDN
    outHeaders['cache-control'] = 'private, max-age=600';

    res.writeHead(status, outHeaders);
    upstreamRes.on('error', () => {
      try { res.destroy(); } catch {}
    });
    upstreamRes.pipe(res);
  });

  upstreamReq.on('timeout', () => {
    upstreamReq.destroy(new Error('Upstream stream timeout'));
  });

  upstreamReq.on('error', (err) => {
    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Stream proxy error: ' + err.message);
    } else {
      res.destroy();
    }
  });

  req.on('close', () => {
    upstreamReq.destroy();
  });

  upstreamReq.end();
}

// ---------------------------------------------------------------------------
// HTTP Helpers
// ---------------------------------------------------------------------------
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > maxBytes) {
        reject(new Error('Body too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const fullPath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    res.end(content);
  });
}

// ---------------------------------------------------------------------------
// Tools & App Update Helpers (yt-dlp, Node.js, GitHub Releases/Repo)
// ---------------------------------------------------------------------------
function runCmd(cmd, args, opts = {}) {
  return new Promise((resolve) => {
    const proc = spawn(cmd, args, {
      windowsHide: true,
      cwd: opts.cwd || ROOT_DIR,
      env: { ...process.env, PYTHONIOENCODING: 'utf-8' },
    });
    let stdout = '';
    let stderr = '';
    proc.stdout.setEncoding('utf8');
    proc.stderr.setEncoding('utf8');
    proc.stdout.on('data', (d) => { stdout += d; });
    proc.stderr.on('data', (d) => { stderr += d; });
    proc.on('error', (err) => resolve({ code: 1, stdout, stderr: err.message }));
    proc.on('close', (code) => resolve({ code: code ?? 1, stdout, stderr }));
  });
}

function compareSemver(a, b) {
  const pa = String(a || '0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function fetchJsonUrl(targetUrl, redirectsLeft = 4) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const client = parsed.protocol === 'https:' ? https : http;
    const req = client.request(parsed, {
      method: 'GET',
      headers: {
        'User-Agent': 'TikTok-Scroller-Updater',
        'Accept': 'application/vnd.github+json, application/json',
      },
    }, (res) => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirectsLeft > 0) {
        res.resume();
        return resolve(fetchJsonUrl(new URL(res.headers.location, parsed).toString(), redirectsLeft - 1));
      }
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        if (res.statusCode >= 400) {
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        try {
          resolve(JSON.parse(data));
        } catch (err) {
          reject(err);
        }
      });
    });
    req.setTimeout(10000, () => {
      req.destroy(new Error('Request timed out'));
    });
    req.on('error', reject);
    req.end();
  });
}

async function getToolsStatus() {
  const verRes = await runCmd('yt-dlp', ['--version']);
  const ytdlpVersion = verRes.code === 0 ? (verRes.stdout || '').trim().split(/\r?\n/)[0] : null;
  const cargoRes = await runCmd('cargo', ['--version']);
  const cargoInstalled = cargoRes.code === 0;
  return {
    appVersion: getAppVersion(),
    nodeVersion: process.version,
    ytdlpVersion,
    tauriPipInstalled: Boolean(findTauriPipExe()),
    cargoInstalled,
    repoUrl: GITHUB_URL,
  };
}

async function installOrUpdateTauriPip() {
  const destExe = path.join(ROOT_DIR, 'pip-tauri', 'tt-doomscroll-pip.exe');
  const tmpExe = destExe + '.new';
  const oldExe = destExe + '.old';
  fs.mkdirSync(path.dirname(destExe), { recursive: true });

  // 1. Try downloading pre-built tt-doomscroll-pip.exe from latest GitHub Release
  try {
    const rel = await fetchJsonUrl(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    const assets = Array.isArray(rel?.assets) ? rel.assets : [];
    const exeAsset = assets.find((a) => /tt-doomscroll-pip.*\.exe$/i.test(String(a.name || '')));
    if (exeAsset && exeAsset.browser_download_url) {
      // Download to .new first, then swap via rename (Windows allows renaming a running .exe!)
      const psDl = `Invoke-WebRequest -UseBasicParsing -Uri '${String(exeAsset.browser_download_url).replace(/'/g, "''")}' -OutFile '${tmpExe.replace(/'/g, "''")}'`;
      const dlRes = await runCmd('powershell', ['-NoProfile', '-Command', psDl]);
      if (dlRes.code === 0 && fs.existsSync(tmpExe)) {
        try { if (fs.existsSync(oldExe)) fs.unlinkSync(oldExe); } catch {}
        if (fs.existsSync(destExe)) {
          try {
            fs.renameSync(destExe, oldExe);
          } catch {
            // If .old is also locked by an older process, use a unique backup name
            fs.renameSync(destExe, `${destExe}.old.${Date.now()}`);
          }
        }
        fs.renameSync(tmpExe, destExe);
        broadcastDoom('state', getDoomPublicState());
        return { ok: true, method: 'release', path: destExe };
      }
    }
  } catch {
    try { if (fs.existsSync(tmpExe)) fs.unlinkSync(tmpExe); } catch {}
    // No release asset yet, try local cargo build
  }

  // 2. Fallback: build locally if Rust (cargo) is installed
  const cargoCheck = await runCmd('cargo', ['--version']);
  if (cargoCheck.code === 0) {
    const buildRes = await runCmd('cargo', ['build', '--release'], { cwd: path.join(ROOT_DIR, 'pip-tauri') });
    if (buildRes.code === 0 && findTauriPipExe()) {
      broadcastDoom('state', getDoomPublicState());
      return { ok: true, method: 'cargo', path: findTauriPipExe() };
    }
    return {
      ok: false,
      error: (buildRes.stderr || buildRes.stdout || 'cargo build failed').trim().split(/\r?\n/).slice(-3).join(' | '),
    };
  }

  return {
    ok: false,
    error: 'Pre-built tt-doomscroll-pip.exe not found in GitHub Releases and Rust (cargo) is not installed locally. Download it from GitHub Actions or install Rust from rustup.rs.',
  };
}

async function installOrUpdateYtDlp() {
  const check = await runCmd('yt-dlp', ['--version']);
  let res;
  if (check.code !== 0) {
    res = await runCmd('winget', [
      'install', '--id', 'yt-dlp.yt-dlp', '-e',
      '--accept-package-agreements', '--accept-source-agreements',
    ]);
  } else {
    res = await runCmd('yt-dlp', ['-U']);
    const combined = `${res.stdout}\n${res.stderr}`;
    if (res.code !== 0 || /installed yt-dlp with pip|package manager/i.test(combined)) {
      const pipRes = await runCmd('python', ['-m', 'pip', 'install', '-U', 'yt-dlp']);
      if (pipRes.code === 0) res = pipRes;
    }
  }
  const verRes = await runCmd('yt-dlp', ['--version']);
  const version = verRes.code === 0 ? (verRes.stdout || '').trim().split(/\r?\n/)[0] : '';
  streamCache.clear();
  return {
    ok: res.code === 0 || Boolean(version),
    version,
    output: (res.stdout || res.stderr || '').trim().split(/\r?\n/).slice(-3).join(' | '),
  };
}

async function installOrUpdateNodeJs() {
  let res = await runCmd('winget', [
    'upgrade', '--id', 'OpenJS.NodeJS.LTS', '-e',
    '--accept-package-agreements', '--accept-source-agreements',
  ]);
  const combined = `${res.stdout}\n${res.stderr}`;
  if (res.code !== 0 && !/no installed package found|no applicable update|no newer package/i.test(combined)) {
    res = await runCmd('winget', [
      'install', '--id', 'OpenJS.NodeJS.LTS', '-e',
      '--accept-package-agreements', '--accept-source-agreements',
    ]);
  }
  const alreadyLatest = /no applicable update|no newer package|already installed/i.test(`${res.stdout}\n${res.stderr}`);
  return {
    ok: res.code === 0 || alreadyLatest,
    alreadyLatest,
    version: process.version,
    downloadUrl: 'https://nodejs.org/',
    output: (res.stdout || res.stderr || '').trim().split(/\r?\n/).slice(-3).join(' | '),
  };
}

async function checkAppUpdate() {
  const currentVersion = getAppVersion();
  let latestVersion = null;
  let releaseUrl = GITHUB_URL;
  let source = 'github';

  try {
    const rel = await fetchJsonUrl(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    if (rel && rel.tag_name) {
      latestVersion = String(rel.tag_name).replace(/^v/i, '');
      releaseUrl = rel.html_url || `${GITHUB_URL}/releases/latest`;
      source = 'release';
    }
  } catch {
    // No GitHub Releases published yet; fall back to package.json on main/master
  }

  if (!latestVersion) {
    for (const branch of ['main', 'master']) {
      try {
        const pkg = await fetchJsonUrl(`https://raw.githubusercontent.com/${GITHUB_REPO}/${branch}/package.json`);
        if (pkg && pkg.version) {
          latestVersion = String(pkg.version).replace(/^v/i, '');
          releaseUrl = GITHUB_URL;
          source = branch;
          break;
        }
      } catch {
        // try next branch
      }
    }
  }

  if (!latestVersion) {
    return {
      ok: true,
      currentVersion,
      latestVersion: currentVersion,
      updateAvailable: false,
      notPublishedYet: true,
      releaseUrl: GITHUB_URL,
      repoUrl: GITHUB_URL,
    };
  }

  return {
    ok: true,
    currentVersion,
    latestVersion,
    updateAvailable: compareSemver(latestVersion, currentVersion) > 0,
    source,
    releaseUrl,
    repoUrl: GITHUB_URL,
  };
}

async function performAppUpdate() {
  // Prefer git pull if cloned via git
  if (fs.existsSync(path.join(ROOT_DIR, '.git'))) {
    const res = await runCmd('git', ['pull', '--ff-only']);
    if (res.code === 0) {
      return {
        ok: true,
        restartRequired: true,
        newVersion: getAppVersion(),
        output: (res.stdout || res.stderr || 'Updated via git pull').trim(),
      };
    }
  }

  // Fallback: download main.zip from GitHub and overlay files without touching data/ or *.lnk
  const psScript = `
    $ErrorActionPreference = 'Stop'
    $tmp = Join-Path ([System.IO.Path]::GetTempPath()) ('tt-scroller-upd-' + [System.Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Force -Path $tmp | Out-Null
    $zip = Join-Path $tmp 'repo.zip'
    try {
      Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/${GITHUB_REPO}/archive/refs/heads/main.zip' -OutFile $zip
    } catch {
      Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/${GITHUB_REPO}/archive/refs/heads/master.zip' -OutFile $zip
    }
    Expand-Archive -Path $zip -DestinationPath $tmp -Force
    $src = Get-ChildItem -Path $tmp -Directory | Select-Object -First 1
    Get-ChildItem -Path $src.FullName -Force | Where-Object { $_.Name -ne 'data' -and $_.Extension -ne '.lnk' } | ForEach-Object {
      Copy-Item -Path $_.FullName -Destination '${ROOT_DIR.replace(/'/g, "''")}' -Recurse -Force
    }
    Remove-Item -Path $tmp -Recurse -Force -ErrorAction SilentlyContinue
    Write-Output 'Updated from GitHub archive'
  `;
  const res = await runCmd('powershell', ['-NoProfile', '-Command', psScript]);
  return {
    ok: res.code === 0,
    restartRequired: res.code === 0,
    newVersion: getAppVersion(),
    output: (res.stdout || res.stderr || '').trim().split(/\r?\n/).slice(-3).join(' | '),
  };
}

function setCorsForImport(req, res) {
  const origin = req.headers.origin || '';
  if (origin === 'https://www.tiktok.com' || origin === 'https://tiktok.com' || origin === `http://${HOST}:${PORT}`) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Private-Network', 'true');
  }
}

function normalizeImportedVideo(item, fallbackIdx) {
  if (!item) return null;
  if (typeof item === 'string') {
    const line = item.trim();
    if (!/^https?:\/\//i.test(line)) return null;
    const idMatch = line.match(/\/(?:video|photo)\/(\d+)/);
    const authorMatch = line.match(/\/@([^/?#]+)/);
    const id = idMatch ? idMatch[1] : crypto.createHash('sha1').update(line).digest('hex').slice(0, 16);
    const author = authorMatch ? decodeURIComponent(authorMatch[1]) : '';
    const canonicalUrl = idMatch ? `https://www.tiktok.com/@${author || 'user'}/video/${id}` : line;
    return {
      id,
      url: canonicalUrl,
      title: `Video #${fallbackIdx + 1}`,
      description: '',
      author,
      authorName: author,
      duration: null,
      thumbnail: '',
      viewCount: null,
      likeCount: null,
      timestamp: null,
    };
  }

  const rawUrl = String(item.url || item.link || item.Link || '').trim();
  const idMatch = rawUrl.match(/\/(?:video|photo)\/(\d+)/);
  const id = String(item.id || (idMatch ? idMatch[1] : '') || '').trim()
    || (rawUrl ? crypto.createHash('sha1').update(rawUrl).digest('hex').slice(0, 16) : '');
  if (!id) return null;

  const authorMatch = rawUrl.match(/\/@([^/?#]+)/);
  const author = String(item.author || (authorMatch ? decodeURIComponent(authorMatch[1]) : '')).replace(/^@/, '').trim();
  const url = /^https?:\/\//i.test(rawUrl)
    ? (idMatch && rawUrl.includes('tiktokv.com/share/video') ? `https://www.tiktok.com/@${author || 'user'}/video/${id}` : rawUrl)
    : `https://www.tiktok.com/@${author || 'user'}/video/${id}`;

  let ts = Number.isFinite(item.timestamp) ? item.timestamp : null;
  if (ts == null && (item.date || item.Date)) {
    const parsed = Date.parse(String(item.date || item.Date));
    if (Number.isFinite(parsed)) ts = Math.floor(parsed / 1000);
  }

  return {
    id,
    url,
    title: String(item.title || item.description || '').trim() || `Video #${fallbackIdx + 1}`,
    description: String(item.description || item.title || '').trim(),
    author,
    authorName: String(item.authorName || author || '').trim(),
    duration: Number.isFinite(item.duration) ? Math.round(item.duration) : null,
    thumbnail: String(item.thumbnail || '').trim(),
    viewCount: Number.isFinite(item.viewCount) ? item.viewCount : null,
    likeCount: Number.isFinite(item.likeCount) ? item.likeCount : null,
    timestamp: ts,
  };
}

function pickBrowserSafeImageUrl(...urlLists) {
  const all = [];
  for (const list of urlLists) {
    if (Array.isArray(list)) {
      for (const u of list) {
        if (typeof u === 'string' && /^https?:\/\//i.test(u)) all.push(u);
      }
    }
  }
  if (all.length === 0) return '';
  // Prefer browser-universal formats (.jpeg/.jpg/.png/.webp/.gif) over TikTok's .image (often HEIC)
  const safe = all.find((u) => /\.(jpe?g|png|webp|gif)(?:[?#]|$)/i.test(u));
  return safe || all[0];
}

function extractCommentMedia(c) {
  const images = [];
  if (Array.isArray(c.image_list)) {
    for (const img of c.image_list) {
      const u = pickBrowserSafeImageUrl(
        img?.medium_url?.url_list,
        img?.crop_url?.url_list,
        img?.origin_url?.url_list
      );
      if (u) {
        images.push(`/api/thumb?url=${encodeURIComponent(u)}`);
      }
    }
  } else if (Array.isArray(c.images)) {
    for (const img of c.images) {
      const u = typeof img === 'string'
        ? img
        : pickBrowserSafeImageUrl(
            img?.medium_url?.url_list,
            img?.crop_url?.url_list,
            img?.origin_url?.url_list,
            img?.url ? [img.url] : []
          );
      if (u && /^https?:\/\//i.test(u)) {
        images.push(`/api/thumb?url=${encodeURIComponent(u)}`);
      }
    }
  }

  let sticker = '';
  const stk = c.sticker;
  if (stk && typeof stk === 'object') {
    const sUrl = pickBrowserSafeImageUrl(
      stk.animate_url?.url_list,
      stk.static_url?.url_list,
      stk.thumbnail_url?.url_list,
      stk.url ? [stk.url] : []
    );
    if (sUrl) {
      sticker = `/api/thumb?url=${encodeURIComponent(sUrl)}`;
    }
  } else if (typeof stk === 'string' && /^https?:\/\//i.test(stk)) {
    sticker = `/api/thumb?url=${encodeURIComponent(stk)}`;
  }

  return { images, sticker };
}

async function fetchVideoComments(video, cursor = 0, count = 20) {
  const safeCount = Math.min(50, Math.max(5, Number(count) || 20));
  const safeCursor = Math.max(0, Number(cursor) || 0);

  // 1. Primary: TikTok Web comments API
  try {
    if (/^\d+$/.test(String(video.id || ''))) {
      const apiUrl = `https://www.tiktok.com/api/comment/list/?aid=1988&aweme_id=${encodeURIComponent(video.id)}&count=${safeCount}&cursor=${safeCursor}`;
      const data = await fetchJsonUrl(apiUrl);
      if (Array.isArray(data?.comments)) {
        const comments = data.comments.map((c) => {
          const u = c.user || {};
          const rawAvatar = u.avatar_thumb?.url_list?.[0] || u.avatar_medium?.url_list?.[0] || '';
          const media = extractCommentMedia(c);
          return {
            id: String(c.cid || ''),
            text: String(c.text || ''),
            author: String(u.unique_id || '').replace(/^@/, ''),
            authorName: String(u.nickname || u.unique_id || 'User'),
            avatar: rawAvatar ? `/api/thumb?url=${encodeURIComponent(rawAvatar)}` : '',
            images: media.images,
            sticker: media.sticker,
            likes: Number(c.digg_count) || 0,
            replyCount: Number(c.reply_comment_total) || 0,
            createTime: Number(c.create_time) || null,
            pinned: Boolean(c.author_pin),
          };
        });
        return {
          ok: true,
          comments,
          total: Number.isFinite(data.total) ? data.total : null,
          hasMore: Boolean(data.has_more),
          nextCursor: Number.isFinite(data.cursor) ? data.cursor : (safeCursor + comments.length),
        };
      }
    }
  } catch {
    // Fall back to TikWM comments API
  }

  // 2. Fallback: TikWM comments API
  const fallbackUrl = `https://www.tikwm.com/api/comment/list?url=${encodeURIComponent(video.url)}&count=${safeCount}&cursor=${safeCursor}`;
  const res = await fetchJsonUrl(fallbackUrl);
  const d = res?.data || {};
  const list = Array.isArray(d.comments) ? d.comments : [];
  const comments = list.map((c) => {
    const u = c.user || {};
    const rawAvatar = u.avatar || '';
    const media = extractCommentMedia(c);
    return {
      id: String(c.id || ''),
      text: String(c.text || ''),
      author: String(u.unique_id || '').replace(/^@/, ''),
      authorName: String(u.nickname || u.unique_id || 'User'),
      avatar: rawAvatar ? `/api/thumb?url=${encodeURIComponent(rawAvatar)}` : '',
      images: media.images,
      sticker: media.sticker,
      likes: Number(c.digg_count) || 0,
      replyCount: Number(c.reply_total) || 0,
      createTime: Number(c.create_time) || null,
      pinned: false,
    };
  });
  return {
    ok: true,
    comments,
    total: Number.isFinite(d.total) ? d.total : null,
    hasMore: Boolean(d.hasMore),
    nextCursor: Number.isFinite(d.cursor) ? d.cursor : (safeCursor + comments.length),
  };
}

// ---------------------------------------------------------------------------
// DoomScroll PiP Runtime State & Win32 Helper Manager
// ---------------------------------------------------------------------------
const doomState = {
  running: false,
  locked: false,
  closeRequested: false,
  topCropPx: 0,
  sideCropPx: 0,
  bottomCropPx: 0,
  helperProc: null,
  clients: new Set(),
};

function findTauriPipExe() {
  const candidates = [
    path.join(ROOT_DIR, 'pip-tauri', 'tt-doomscroll-pip.exe'),
    path.join(ROOT_DIR, 'pip-tauri', 'target', 'release', 'tt-doomscroll-pip.exe'),
    path.join(ROOT_DIR, 'tt-doomscroll-pip.exe'),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return '';
}

function getDoomPublicState() {
  return {
    running: doomState.running,
    locked: doomState.locked,
    closeRequested: doomState.closeRequested,
    topCropPx: doomState.topCropPx,
    sideCropPx: doomState.sideCropPx,
    bottomCropPx: doomState.bottomCropPx,
    tauriPipBuilt: Boolean(findTauriPipExe()),
    config: store.doomscroll,
  };
}

function broadcastDoom(event, payload) {
  const frame = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of doomState.clients) {
    try { res.write(frame); } catch {}
  }
}

function findChromiumBrowser() {
  const candidates = [
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Microsoft\\Edge\\Application\\msedge.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Microsoft\\Edge\\Application\\msedge.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Google\\Chrome\\Application\\chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Google\\Chrome\\Application\\chrome.exe'),
    path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
  ];
  for (const p of candidates) {
    if (p && fs.existsSync(p)) return p;
  }
  return '';
}

function killAllPipProcessesSync() {
  try {
    // Gracefully close PiP/Login windows only (NEVER touch main "TikTok Collection Scroller" desktop window!)
    spawn('powershell', [
      '-NoProfile', '-Command',
      "$procs = Get-CimInstance Win32_Process | Where-Object { ($_.Name -in @('msedge.exe','chrome.exe') -and $_.CommandLine -like '*pip-profile*') -or ($_.Name -eq 'powershell.exe' -and $_.CommandLine -like '*doomscroll-win32*') -or ($_.Name -eq 'tt-doomscroll-pip.exe') }; $targets = @(); foreach ($p in $procs) { try { $gp = Get-Process -Id $p.ProcessId -ErrorAction SilentlyContinue; if ($gp -and $gp.MainWindowTitle -ne 'TikTok Collection Scroller') { $targets += $gp; $gp.CloseMainWindow() | Out-Null } } catch {} }; Start-Sleep -Milliseconds 600; foreach ($gp in $targets) { Stop-Process -Id $gp.Id -Force -ErrorAction SilentlyContinue }",
    ], { windowsHide: true, detached: true, stdio: 'ignore' }).unref();
  } catch {}
}

function launchTauriPip(overrideUrl = '') {
  const exePath = findTauriPipExe();
  if (!exePath) {
    return {
      ok: false,
      error: 'tt-doomscroll-pip.exe is not built yet. Run pip-tauri/Build-TauriPiP.bat or download it from GitHub Actions.',
    };
  }
  const hasOverride = typeof overrideUrl === 'string' && /^https?:\/\/(www\.)?tiktok\.com\//i.test(overrideUrl.trim());
  if (!hasOverride && doomState.running && doomState.helperProc && !doomState.helperProc.killed) {
    doomState.closeRequested = false;
    broadcastDoom('state', getDoomPublicState());
    return { ok: true, alreadyRunning: true, ...getDoomPublicState() };
  }
  // Ensure no leftover duplicate PiP windows exist
  killAllPipProcessesSync();

  const isTikTokLive = hasOverride || store.doomscroll.source === 'tiktok-live';
  const targetUrl = hasOverride
    ? overrideUrl.trim()
    : (isTikTokLive ? 'https://www.tiktok.com/foryou' : `http://${HOST}:${PORT}/pip.html`);
  const webviewDataDir = getActiveWebviewProfileDir();
  fs.mkdirSync(webviewDataDir, { recursive: true });

  doomState.running = true;
  doomState.locked = false;
  doomState.closeRequested = false;

  const proc = spawn(exePath, [], {
    windowsHide: false,
    cwd: path.dirname(exePath),
    env: {
      ...process.env,
      TT_PORT: String(PORT),
      TT_PIP_URL: targetUrl,
      TT_WEBVIEW_DATA_DIR: webviewDataDir,
    },
  });
  doomState.helperProc = proc;

  proc.on('close', () => {
    if (doomState.helperProc === proc) {
      doomState.helperProc = null;
      doomState.running = false;
      doomState.locked = false;
      doomState.closeRequested = false;
      broadcastDoom('state', getDoomPublicState());
    }
  });

  broadcastDoom('state', getDoomPublicState());
  return { ok: true, ...getDoomPublicState() };
}

function attachNativePipHelper() {
  if (doomState.running && doomState.helperProc && !doomState.helperProc.killed) {
    doomState.closeRequested = false;
    broadcastDoom('state', getDoomPublicState());
    return { ok: true, alreadyRunning: true, ...getDoomPublicState() };
  }

  const helperScript = path.join(ROOT_DIR, 'doomscroll-win32.ps1');
  doomState.running = true;
  doomState.locked = false;
  doomState.closeRequested = false;

  const proc = spawn('powershell', [
    '-NoProfile',
    '-ExecutionPolicy', 'Bypass',
    '-File', helperScript,
    '-Port', String(PORT),
    '-NativePip',
  ], {
    windowsHide: true,
    cwd: ROOT_DIR,
  });
  doomState.helperProc = proc;

  proc.on('close', () => {
    if (doomState.helperProc === proc) {
      doomState.helperProc = null;
      doomState.running = false;
      doomState.locked = false;
      doomState.closeRequested = false;
      broadcastDoom('state', getDoomPublicState());
    }
  });

  broadcastDoom('state', getDoomPublicState());
  return { ok: true, ...getDoomPublicState() };
}

function launchDoomScrollPip() {
  if (doomState.running && doomState.helperProc && !doomState.helperProc.killed) {
    doomState.closeRequested = false;
    broadcastDoom('state', getDoomPublicState());
    return { ok: true, alreadyRunning: true, ...getDoomPublicState() };
  }

  const helperScript = path.join(ROOT_DIR, 'doomscroll-win32.ps1');
  const browserPath = findChromiumBrowser();
  const profileDir = path.join(DATA_DIR, 'pip-profile');
  fs.mkdirSync(profileDir, { recursive: true });

  doomState.running = true;
  doomState.locked = false;
  doomState.closeRequested = false;

  const isTikTokLive = store.doomscroll.source === 'tiktok-live';
  const targetUrl = isTikTokLive ? 'https://www.tiktok.com/foryou' : `http://${HOST}:${PORT}/pip.html`;
  const titleHint = isTikTokLive ? 'TikTok' : 'TT DoomScroll PiP';

  const psArgs = [
    '-NoProfile',
    '-ExecutionPolicy', 'Bypass',
    '-File', helperScript,
    '-Port', String(PORT),
    '-BrowserPath', browserPath,
    '-ProfileDir', profileDir,
    '-TargetUrl', targetUrl,
    '-WindowTitleHint', titleHint,
  ];

  const proc = spawn('powershell', psArgs, {
    windowsHide: true,
    cwd: ROOT_DIR,
  });
  doomState.helperProc = proc;

  proc.on('close', () => {
    if (doomState.helperProc === proc) {
      doomState.helperProc = null;
      doomState.running = false;
      doomState.locked = false;
      doomState.closeRequested = false;
      broadcastDoom('state', getDoomPublicState());
    }
  });

  broadcastDoom('state', getDoomPublicState());
  return { ok: true, ...getDoomPublicState() };
}

async function fetchDoomFeed(region = 'US', count = 12) {
  const safeRegion = /^[A-Z]{2}$/i.test(String(region || '')) ? String(region).toUpperCase() : 'US';
  const safeCount = Math.min(20, Math.max(4, Number(count) || 12));
  const apiUrl = `https://www.tikwm.com/api/feed/list?region=${encodeURIComponent(safeRegion)}&count=${safeCount}`;
  const res = await fetchJsonUrl(apiUrl);
  const rawList = Array.isArray(res?.data) ? res.data : [];

  const likedCol = store.collections.find((c) => c.url === 'doomscroll://likes');
  const likedIds = new Set((likedCol?.videos || []).map((v) => v.id));

  const items = [];
  for (const it of rawList) {
    const id = String(it.video_id || it.aweme_id || '').trim();
    const playUrl = typeof it.play === 'string' && /^https?:\/\//i.test(it.play) ? it.play : '';
    // Skip photo-only / zero-duration entries so DoomScroll PiP plays real videos cleanly
    if (!id || !playUrl || (Array.isArray(it.images) && it.images.length > 0) || !it.duration) continue;

    const author = String(it.author?.unique_id || '').replace(/^@/, '');
    const webpageUrl = `https://www.tiktok.com/@${author || 'user'}/video/${id}`;
    const thumb = typeof it.cover === 'string' && /^https?:\/\//i.test(it.cover) ? it.cover : '';

    // Cache direct MP4 stream for /api/doomscroll/stream/:id
    if (streamCache.size > 200) {
      const oldestKey = streamCache.keys().next().value;
      if (oldestKey) streamCache.delete(oldestKey);
    }
    streamCache.set(`feed::${id}`, {
      url: playUrl,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Referer': 'https://www.tiktok.com/',
      },
      expiresAt: Date.now() + STREAM_TTL_MS,
    });

    items.push({
      id,
      url: webpageUrl,
      streamUrl: `/api/doomscroll/stream/${encodeURIComponent(id)}`,
      title: String(it.title || '').trim(),
      description: String(it.title || '').trim(),
      author,
      authorName: String(it.author?.nickname || author || 'TikTok'),
      duration: Number.isFinite(it.duration) ? Math.round(it.duration) : null,
      thumbnail: thumb,
      likeCount: Number.isFinite(it.digg_count) ? it.digg_count : null,
      viewCount: Number.isFinite(it.play_count) ? it.play_count : null,
      liked: likedIds.has(id),
    });
  }
  return items;
}

// ---------------------------------------------------------------------------
// API Router
// ---------------------------------------------------------------------------
const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${HOST}:${PORT}`);
  const pathname = urlObj.pathname;

  try {
    // CORS preflight for TikTok browser capture script & clean TikTok PiP SSE/close/command/launch/account sync
    if (
      req.method === 'OPTIONS' &&
      (pathname === '/api/import/videos' ||
        pathname === '/api/doomscroll/events' ||
        pathname === '/api/doomscroll/close' ||
        pathname === '/api/doomscroll/command' ||
        pathname === '/api/doomscroll/launch-tauri' ||
        pathname === '/api/doomscroll/config' ||
        pathname === '/api/tiktok/account' ||
        pathname === '/api/tiktok/account-collections' ||
        pathname === '/api/tiktok/sync-status' ||
        /^\/api\/collections\/[^/]+\/known-ids$/.test(pathname))
    ) {
      setCorsForImport(req, res);
      res.writeHead(204);
      res.end();
      return;
    }

    // Import videos from JSON/TXT export or browser capture (Saved, Reposts, Likes)
    if (req.method === 'POST' && pathname === '/api/import/videos') {
      setCorsForImport(req, res);
      const body = await readJsonBody(req);
      const title = String(body.title || 'Imported Videos').trim();
      const sourceType = String(body.sourceType || 'import').trim();
      const rawVideos = Array.isArray(body.videos) ? body.videos : [];
      if (rawVideos.length === 0) {
        return sendJson(res, 400, { error: 'No videos found to import.' });
      }

      const normalized = [];
      const seen = new Set();
      for (let i = 0; i < rawVideos.length; i++) {
        const v = normalizeImportedVideo(rawVideos[i], i);
        if (v && !seen.has(v.id)) {
          seen.add(v.id);
          normalized.push(v);
        }
      }
      if (normalized.length === 0) {
        return sendJson(res, 400, { error: 'No valid TikTok video URLs found.' });
      }

      // Merge into explicit mergeColId OR existing collection by title if merge=true
      let col = body.mergeColId
        ? store.collections.find((c) => c.id === body.mergeColId)
        : (body.merge
          ? store.collections.find((c) => c.isManualList && c.title.toLowerCase() === title.toLowerCase())
          : null);

      let added = 0;
      if (col) {
        const existingIds = new Set(col.videos.map((v) => v.id));
        const fresh = [];
        for (const v of normalized) {
          if (!existingIds.has(v.id)) {
            existingIds.add(v.id);
            fresh.push(v);
          }
        }
        added = fresh.length;
        if (added > 0) {
          if (body.prepend) {
            col.videos.unshift(...fresh);
            if (col.lastIndex > 0) col.lastIndex += added;
          } else {
            col.videos.push(...fresh);
          }
        }
        col.updatedAt = Date.now();
      } else {
        col = {
          id: 'col_' + crypto.randomBytes(6).toString('hex'),
          url: `import://${sourceType}`,
          title,
          cookiesBrowser: 'none',
          cookiesFile: null,
          isManualList: true,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          lastIndex: 0,
          videos: normalized,
        };
        added = normalized.length;
        store.collections.unshift(col);
      }

      saveStoreNow();
      return sendJson(res, 200, {
        ok: true,
        collection: col,
        added,
        total: col.videos.length,
      });
    }
    // Health check
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, collections: store.collections.length, version: getAppVersion() });
    }

    // TikTok Account Login & Multi-Account Management
    if (req.method === 'GET' && pathname === '/api/tiktok/account') {
      const tauriProfile = getActiveWebviewProfileDir();
      const edgeProfile = path.join(DATA_DIR, 'pip-profile');
      const hasTauriSession = fs.existsSync(path.join(tauriProfile, 'EBWebView', 'Default', 'Network', 'Cookies'))
        || fs.existsSync(path.join(tauriProfile, 'EBWebView', 'Default', 'Cookies'));
      const hasEdgeSession = fs.existsSync(path.join(edgeProfile, 'Default', 'Network', 'Cookies'))
        || fs.existsSync(path.join(edgeProfile, 'Default', 'Cookies'));
      const activeAcc = getActiveAccountEntry();
      return sendJson(res, 200, {
        ok: true,
        hasSession: hasTauriSession || hasEdgeSession || Boolean(store.tiktokAccount) || Boolean(activeAcc),
        account: activeAcc || store.tiktokAccount || null,
        accounts: store.tiktokAccounts || [],
        activeAccountId: store.activeAccountId || 'default',
      });
    }

    if (req.method === 'GET' && pathname === '/api/tiktok/accounts') {
      getActiveAccountEntry();
      return sendJson(res, 200, {
        ok: true,
        accounts: store.tiktokAccounts || [],
        activeAccountId: store.activeAccountId || 'default',
      });
    }

    if (req.method === 'POST' && pathname === '/api/tiktok/accounts/add') {
      const tauriExe = findTauriPipExe();
      const newId = 'acc_' + crypto.randomBytes(4).toString('hex');
      const profileName = `tauri-webview-profile-${newId}`;
      const webviewDataDir = path.join(DATA_DIR, profileName);
      fs.mkdirSync(webviewDataDir, { recursive: true });
      pendingLoginAccountId = newId;
      store.tiktokAccounts.push({
        id: newId,
        username: '',
        nickname: 'New Account (signing in...)',
        avatar: '',
        profileName,
        updatedAt: Date.now(),
      });
      store.activeAccountId = newId;
      scheduleSave();
      if (tauriExe) {
        spawn(tauriExe, [], {
          detached: true,
          stdio: 'ignore',
          cwd: path.dirname(tauriExe),
          env: {
            ...process.env,
            TT_LOGIN_MODE: '1',
            TT_PIP_URL: 'https://www.tiktok.com/login',
            TT_WEBVIEW_DATA_DIR: webviewDataDir,
          },
        }).unref();
        return sendJson(res, 200, { ok: true, accountId: newId, accounts: store.tiktokAccounts, activeAccountId: store.activeAccountId });
      }
      return sendJson(res, 400, { error: 'Rust + Tauri PiP binary is required for multi-account login.' });
    }

    if (req.method === 'POST' && pathname === '/api/tiktok/accounts/switch') {
      const body = await readJsonBody(req);
      const targetId = String(body.accountId || '').trim();
      const found = (store.tiktokAccounts || []).find((a) => a.id === targetId);
      if (!found) return sendJson(res, 404, { error: 'Account not found' });
      store.activeAccountId = found.id;
      store.tiktokAccount = {
        username: found.username || found.nickname,
        nickname: found.nickname || found.username,
        avatar: found.avatar || '',
        updatedAt: Date.now(),
      };
      saveStoreNow();
      broadcastDoom('tiktok-account', {
        hasSession: true,
        account: store.tiktokAccount,
        accounts: store.tiktokAccounts,
        activeAccountId: store.activeAccountId,
      });
      return sendJson(res, 200, {
        ok: true,
        account: store.tiktokAccount,
        accounts: store.tiktokAccounts,
        activeAccountId: store.activeAccountId,
      });
    }

    const delAccMatch = pathname.match(/^\/api\/tiktok\/accounts\/([^/]+)$/);
    if (req.method === 'DELETE' && delAccMatch) {
      const targetId = decodeURIComponent(delAccMatch[1]);
      const idx = (store.tiktokAccounts || []).findIndex((a) => a.id === targetId);
      if (idx === -1) return sendJson(res, 404, { error: 'Account not found' });
      const [removed] = store.tiktokAccounts.splice(idx, 1);
      if (removed && removed.profileName) {
        try { fs.rmSync(path.join(DATA_DIR, removed.profileName), { recursive: true, force: true }); } catch {}
      }
      if (store.activeAccountId === targetId) {
        const nextAcc = store.tiktokAccounts[0] || null;
        store.activeAccountId = nextAcc ? nextAcc.id : 'default';
        store.tiktokAccount = nextAcc ? {
          username: nextAcc.username,
          nickname: nextAcc.nickname,
          avatar: nextAcc.avatar,
          updatedAt: Date.now(),
        } : null;
      }
      saveStoreNow();
      broadcastDoom('tiktok-account', {
        hasSession: Boolean(store.tiktokAccount),
        account: store.tiktokAccount,
        accounts: store.tiktokAccounts,
        activeAccountId: store.activeAccountId,
      });
      return sendJson(res, 200, {
        ok: true,
        accounts: store.tiktokAccounts,
        activeAccountId: store.activeAccountId,
        account: store.tiktokAccount,
      });
    }

    if (req.method === 'POST' && pathname === '/api/tiktok/account') {
      setCorsForImport(req, res);
      const body = await readJsonBody(req);
      const username = String(body.username || '').replace(/^@/, '').trim();
      const nickname = String(body.nickname || '').trim();
      const avatar = typeof body.avatar === 'string' && /^https?:\/\//i.test(body.avatar.trim())
        ? body.avatar.trim()
        : '';
      if (!username && !nickname) {
        return sendJson(res, 400, { error: 'Missing account info' });
      }
      const accObj = {
        username: username || nickname,
        nickname: nickname || username,
        avatar,
        updatedAt: Date.now(),
      };
      store.tiktokAccount = accObj;

      if (!Array.isArray(store.tiktokAccounts)) store.tiktokAccounts = [];
      const targetId = pendingLoginAccountId || store.activeAccountId || 'default';
      let entry = store.tiktokAccounts.find((a) => a.id === targetId);
      if (!entry) {
        entry = store.tiktokAccounts.find((a) => a.username && a.username.toLowerCase() === accObj.username.toLowerCase());
      }
      if (entry) {
        entry.username = accObj.username;
        entry.nickname = accObj.nickname;
        entry.avatar = accObj.avatar;
        entry.updatedAt = accObj.updatedAt;
        store.activeAccountId = entry.id;
      } else {
        const id = pendingLoginAccountId || 'default';
        store.tiktokAccounts.push({
          id,
          ...accObj,
          profileName: id === 'default' ? 'tauri-webview-profile' : `tauri-webview-profile-${id}`,
        });
        store.activeAccountId = id;
      }
      pendingLoginAccountId = null;

      scheduleSave();
      broadcastDoom('tiktok-account', {
        hasSession: true,
        account: store.tiktokAccount,
        accounts: store.tiktokAccounts,
        activeAccountId: store.activeAccountId,
      });
      return sendJson(res, 200, {
        ok: true,
        account: store.tiktokAccount,
        accounts: store.tiktokAccounts,
        activeAccountId: store.activeAccountId,
      });
    }

    // Account Collections list & Sync status (reported by embedded logged-in TikTok WebView2)
    if (req.method === 'GET' && pathname === '/api/tiktok/account-collections') {
      return sendJson(res, 200, { ok: true, collections: store.tiktokAccountCollections || [] });
    }

    if (req.method === 'POST' && pathname === '/api/tiktok/account-collections') {
      setCorsForImport(req, res);
      const body = await readJsonBody(req);
      const list = Array.isArray(body.collections) ? body.collections : [];
      const cleaned = [];
      const seen = new Set();
      for (const c of list) {
        const id = String(c.id || c.url || '').trim();
        const name = String(c.name || '').trim();
        if (!id || !name || seen.has(id)) continue;
        seen.add(id);
        cleaned.push({
          id,
          name,
          count: Number.isFinite(Number(c.count)) ? Number(c.count) : null,
          url: String(c.url || '').trim(),
        });
      }
      store.tiktokAccountCollections = cleaned;
      scheduleSave();
      broadcastDoom('tiktok-account-collections', { collections: cleaned });
      return sendJson(res, 200, { ok: true, collections: cleaned });
    }

    if (req.method === 'POST' && pathname === '/api/tiktok/sync-status') {
      setCorsForImport(req, res);
      const body = await readJsonBody(req);
      broadcastDoom('tiktok-sync', body || {});
      return sendJson(res, 200, { ok: true });
    }

    const knownIdsMatch = pathname.match(/^\/api\/collections\/([^/]+)\/known-ids$/);
    if (req.method === 'GET' && knownIdsMatch) {
      setCorsForImport(req, res);
      const colId = decodeURIComponent(knownIdsMatch[1]);
      const col = store.collections.find((c) => c.id === colId);
      if (!col) return sendJson(res, 404, { error: 'Collection not found' });
      const ids = col.videos.slice(0, 300).map((v) => v.id);
      return sendJson(res, 200, { ok: true, ids, total: col.videos.length });
    }

    if (req.method === 'POST' && pathname === '/api/tiktok/login') {
      const tauriExe = findTauriPipExe();
      if (tauriExe) {
        const webviewDataDir = getActiveWebviewProfileDir();
        fs.mkdirSync(webviewDataDir, { recursive: true });
        spawn(tauriExe, [], {
          detached: true,
          stdio: 'ignore',
          cwd: path.dirname(tauriExe),
          env: {
            ...process.env,
            TT_LOGIN_MODE: '1',
            TT_PIP_URL: 'https://www.tiktok.com/login',
            TT_WEBVIEW_DATA_DIR: webviewDataDir,
          },
        }).unref();
        return sendJson(res, 200, { ok: true, engine: 'tauri-rust' });
      }

      const browserPath = findChromiumBrowser();
      if (!browserPath) {
        return sendJson(res, 500, { error: 'Microsoft Edge or Google Chrome not found.' });
      }
      const profileDir = path.join(DATA_DIR, 'pip-profile');
      fs.mkdirSync(profileDir, { recursive: true });
      spawn(browserPath, [
        '--app=https://www.tiktok.com/login',
        '--window-size=480,720',
        `--user-data-dir=${profileDir}`,
        '--no-first-run',
        '--no-default-browser-check',
        '--new-window',
      ], { detached: true, stdio: 'ignore' }).unref();
      return sendJson(res, 200, { ok: true, engine: 'chromium' });
    }

    if (req.method === 'POST' && pathname === '/api/tiktok/logout') {
      if (doomState.running) {
        doomState.closeRequested = true;
        broadcastDoom('command', { command: 'close' });
      }
      killAllPipProcessesSync();
      store.tiktokAccount = null;
      saveStoreNow();
      const activeDir = getActiveWebviewProfileDir();
      for (const dir of [activeDir, path.join(DATA_DIR, 'pip-profile')]) {
        try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
      }
      broadcastDoom('tiktok-account', { hasSession: false, account: null });
      return sendJson(res, 200, { ok: true, hasSession: false, account: null });
    }

    // DoomScroll PiP state & config
    if (req.method === 'GET' && pathname === '/api/doomscroll/state') {
      return sendJson(res, 200, getDoomPublicState());
    }

    if (req.method === 'PATCH' && pathname === '/api/doomscroll/config') {
      setCorsForImport(req, res);
      const body = await readJsonBody(req);
      const cfg = store.doomscroll;
      if (body.engine === 'native-pip' || body.engine === 'tauri-rust') {
        cfg.engine = body.engine;
      }
      if (Number.isFinite(Number(body.opacity))) {
        cfg.opacity = Math.min(1, Math.max(0.15, Number(body.opacity)));
      }
      if (body.dynamicOpacity && typeof body.dynamicOpacity === 'object') {
        if (!cfg.dynamicOpacity || typeof cfg.dynamicOpacity !== 'object') {
          cfg.dynamicOpacity = { ...DEFAULT_DOOMSCROLL_CONFIG.dynamicOpacity };
        }
        const d = body.dynamicOpacity;
        if (typeof d.enabled === 'boolean') cfg.dynamicOpacity.enabled = d.enabled;
        if (Number.isFinite(Number(d.hoverOpacity))) {
          cfg.dynamicOpacity.hoverOpacity = Math.min(1, Math.max(0.05, Number(d.hoverOpacity)));
        }
        if (Number.isFinite(Number(d.idleOpacity))) {
          cfg.dynamicOpacity.idleOpacity = Math.min(1, Math.max(0.1, Number(d.idleOpacity)));
        }
        if (typeof d.inLock === 'boolean') cfg.dynamicOpacity.inLock = d.inLock;
        if (typeof d.inUnlocked === 'boolean') cfg.dynamicOpacity.inUnlocked = d.inUnlocked;
      }
      if (typeof body.autoScroll === 'boolean') {
        cfg.autoScroll = body.autoScroll;
      }
      if (typeof body.autoScrollPictures === 'boolean') {
        cfg.autoScrollPictures = body.autoScrollPictures;
      }
      if (typeof body.autoSkipEndedLives === 'boolean') {
        cfg.autoSkipEndedLives = body.autoSkipEndedLives;
      }
      if (typeof body.alwaysOpenInTikTokAccount === 'boolean') {
        cfg.alwaysOpenInTikTokAccount = body.alwaysOpenInTikTokAccount;
      }
      if (typeof body.lockAndScroll === 'boolean') {
        cfg.lockAndScroll = body.lockAndScroll;
      }
      if (body.source === 'feed' || body.source === 'collection' || body.source === 'tiktok-live') {
        cfg.source = body.source;
      }
      if (typeof body.collectionId === 'string' || body.collectionId === null) {
        cfg.collectionId = body.collectionId;
      }
      if (typeof body.region === 'string' && /^[A-Z]{2}$/i.test(body.region.trim())) {
        cfg.region = body.region.trim().toUpperCase();
      }
      if (body.hotkeys && typeof body.hotkeys === 'object') {
        for (const k of ['next', 'prev', 'like', 'lock', 'playPause', 'dragResize', 'closeAll']) {
          if (typeof body.hotkeys[k] === 'string') {
            cfg.hotkeys[k] = body.hotkeys[k].trim();
          }
        }
      }
      if (typeof body.locked === 'boolean') {
        doomState.locked = body.locked;
      }
      scheduleSave();
      const pub = getDoomPublicState();
      broadcastDoom('state', pub);
      return sendJson(res, 200, pub);
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/launch-tauri') {
      setCorsForImport(req, res);
      let overrideUrl = '';
      try {
        const body = await readJsonBody(req);
        if (body && typeof body.targetUrl === 'string') overrideUrl = body.targetUrl.trim();
      } catch {}
      const result = launchTauriPip(overrideUrl);
      return sendJson(res, result.ok ? 200 : 400, result);
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/attach-native-pip') {
      const result = attachNativePipHelper();
      return sendJson(res, 200, result);
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/launch') {
      const result = launchDoomScrollPip();
      return sendJson(res, 200, result);
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/close') {
      setCorsForImport(req, res);
      doomState.closeRequested = true;
      doomState.running = false;
      doomState.locked = false;
      broadcastDoom('command', { command: 'close' });
      broadcastDoom('state', getDoomPublicState());
      // Gracefully close so WebView2 flushes TikTok login cookies cleanly
      killAllPipProcessesSync();
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/helper-exited') {
      doomState.running = false;
      doomState.locked = false;
      doomState.closeRequested = false;
      doomState.helperProc = null;
      broadcastDoom('state', getDoomPublicState());
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/metrics') {
      const body = await readJsonBody(req);
      const crop = Math.round(Number(body.topCropPx) || 0);
      const side = Math.round(Number(body.sideCropPx) || 0);
      const bottom = Math.round(Number(body.bottomCropPx) || 0);
      if (crop >= 0 && crop <= 120) doomState.topCropPx = crop;
      if (side >= 0 && side <= 40) doomState.sideCropPx = side;
      if (bottom >= 0 && bottom <= 40) doomState.bottomCropPx = bottom;
      return sendJson(res, 200, { ok: true, topCropPx: doomState.topCropPx, sideCropPx: doomState.sideCropPx, bottomCropPx: doomState.bottomCropPx });
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/command') {
      setCorsForImport(req, res);
      const body = await readJsonBody(req);
      const command = String(body.command || '').trim();
      if (!command) return sendJson(res, 400, { error: 'Missing command' });
      if (command === 'closeAll') {
        doomState.closeRequested = true;
        doomState.running = false;
        doomState.locked = false;
        broadcastDoom('command', { command: 'close' });
        broadcastDoom('state', getDoomPublicState());
        killAllPipProcessesSync();
        return sendJson(res, 200, { ok: true, command: 'closeAll' });
      }
      if (command === 'toggleLock') {
        doomState.locked = !doomState.locked;
        broadcastDoom('state', getDoomPublicState());
      }
      if (command === 'openInApp' || command === 'jumpTo') {
        broadcastDoom('command', {
          command,
          collectionId: body.collectionId || null,
          index: Number.isInteger(body.index) ? body.index : null,
          video: body.video || null,
        });
        return sendJson(res, 200, { ok: true, command });
      }
      broadcastDoom('command', { command, locked: doomState.locked });
      return sendJson(res, 200, { ok: true, command, locked: doomState.locked });
    }

    if (req.method === 'GET' && pathname === '/api/doomscroll/events') {
      setCorsForImport(req, res);
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      });
      res.write(`event: state\ndata: ${JSON.stringify(getDoomPublicState())}\n\n`);
      doomState.clients.add(res);
      req.on('close', () => {
        doomState.clients.delete(res);
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/doomscroll/feed') {
      const region = urlObj.searchParams.get('region') || store.doomscroll.region || 'US';
      const count = Number(urlObj.searchParams.get('count')) || 12;
      try {
        const items = await fetchDoomFeed(region, count);
        return sendJson(res, 200, { ok: true, items, region });
      } catch (err) {
        return sendJson(res, 502, { error: err.message || 'Failed to fetch TikTok feed' });
      }
    }

    const doomStreamMatch = pathname.match(/^\/api\/doomscroll\/stream\/([^/]+)$/);
    if (req.method === 'GET' && doomStreamMatch) {
      const vid = decodeURIComponent(doomStreamMatch[1]);
      const cached = streamCache.get(`feed::${vid}`);
      if (!cached || !cached.url) {
        res.writeHead(404);
        res.end('Feed stream expired or not found');
        return;
      }
      return proxyUrl(cached.url, cached.headers, req, res);
    }

    if (req.method === 'POST' && pathname === '/api/doomscroll/like') {
      const body = await readJsonBody(req);
      const v = body.video;
      if (!v || !v.id) {
        return sendJson(res, 400, { error: 'Missing video data' });
      }
      let col = store.collections.find((c) => c.url === 'doomscroll://likes');
      if (!col) {
        col = {
          id: 'col_' + crypto.randomBytes(6).toString('hex'),
          url: 'doomscroll://likes',
          title: 'DoomScroll Likes',
          cookiesBrowser: 'none',
          cookiesFile: null,
          isManualList: true,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          lastIndex: 0,
          videos: [],
        };
        store.collections.unshift(col);
      }
      const existingIdx = col.videos.findIndex((x) => x.id === String(v.id));
      let liked = false;
      if (existingIdx !== -1) {
        col.videos.splice(existingIdx, 1);
        liked = false;
      } else {
        col.videos.unshift({
          id: String(v.id),
          url: v.url || `https://www.tiktok.com/@${v.author || 'user'}/video/${v.id}`,
          title: String(v.title || v.description || '').trim(),
          description: String(v.description || v.title || '').trim(),
          author: String(v.author || '').replace(/^@/, ''),
          authorName: String(v.authorName || v.author || ''),
          duration: Number.isFinite(v.duration) ? v.duration : null,
          thumbnail: String(v.thumbnail || ''),
          viewCount: Number.isFinite(v.viewCount) ? v.viewCount : null,
          likeCount: Number.isFinite(v.likeCount) ? v.likeCount : null,
          timestamp: Math.floor(Date.now() / 1000),
        });
        liked = true;
      }
      col.updatedAt = Date.now();
      scheduleSave();
      return sendJson(res, 200, { ok: true, liked, total: col.videos.length, collectionId: col.id });
    }

    // Tools & app version status
    if (req.method === 'GET' && pathname === '/api/tools/status') {
      const status = await getToolsStatus();
      return sendJson(res, 200, status);
    }

    // Install / update yt-dlp
    if (req.method === 'POST' && (pathname === '/api/tools/ytdlp' || pathname === '/api/update-ytdlp')) {
      const result = await installOrUpdateYtDlp();
      return sendJson(res, result.ok ? 200 : 500, result);
    }

    // Install / update Node.js LTS
    if (req.method === 'POST' && pathname === '/api/tools/nodejs') {
      const result = await installOrUpdateNodeJs();
      return sendJson(res, result.ok ? 200 : 500, result);
    }

    // Install / update Rust + Tauri DoomScroll PiP overlay
    if (req.method === 'POST' && pathname === '/api/tools/tauri-pip') {
      const result = await installOrUpdateTauriPip();
      return sendJson(res, result.ok ? 200 : 400, result);
    }

    // Check GitHub for app updates
    if (req.method === 'GET' && pathname === '/api/app/check-update') {
      const result = await checkAppUpdate();
      return sendJson(res, 200, result);
    }

    // Self-update app from GitHub (preserves data/)
    if (req.method === 'POST' && pathname === '/api/app/update') {
      const result = await performAppUpdate();
      return sendJson(res, result.ok ? 200 : 500, result);
    }

    // List all saved collections (summary without full video arrays for fast startup)
    if (req.method === 'GET' && pathname === '/api/collections') {
      const list = store.collections.map((c) => {
        const activeJob = Array.from(activeJobs.values()).find(
          (j) => j.collectionId === c.id && j.status === 'loading'
        );
        return {
          id: c.id,
          url: c.url,
          title: c.title,
          cookiesBrowser: c.cookiesBrowser || 'none',
          videoCount: c.videos.length,
          lastIndex: c.lastIndex || 0,
          createdAt: c.createdAt,
          updatedAt: c.updatedAt,
          loadingJobId: activeJob ? activeJob.id : null,
        };
      });
      return sendJson(res, 200, { collections: list, lastCollectionId: store.lastCollectionId || null });
    }

    // Create or open a collection by URL (or multi-line list of video URLs)
    if (req.method === 'POST' && pathname === '/api/collections') {
      const body = await readJsonBody(req);
      const rawInput = String(body.url || '').trim();
      const cookiesBrowser = sanitizeBrowser(body.cookiesBrowser);
      let cookiesFile = body.cookiesFile ? String(body.cookiesFile).trim() : null;
      const cookiesText = typeof body.cookiesText === 'string' && body.cookiesText.trim() ? body.cookiesText : null;
      const customTitle = body.title ? String(body.title).trim() : '';

      if (cookiesText) {
        const cookiePath = path.join(DATA_DIR, 'cookies.txt');
        fs.writeFileSync(cookiePath, cookiesText, 'utf8');
        cookiesFile = cookiePath;
      }

      if (!rawInput) {
        return sendJson(res, 400, { error: 'Вставьте ссылку на коллекцию TikTok.' });
      }

      // Check if user pasted multiple TikTok video links (one per line)
      const lines = rawInput.split(/\r?\n/).map((l) => l.trim()).filter((l) => /^https?:\/\//i.test(l));
      if (lines.length > 1) {
        const col = {
          id: 'col_' + crypto.randomBytes(6).toString('hex'),
          url: 'manual-list',
          title: customTitle || `Список видео (${lines.length})`,
          cookiesBrowser,
          cookiesFile,
          isManualList: true,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          lastIndex: 0,
          videos: lines.map((line, i) => {
            const match = line.match(/\/video\/(\d+)/);
            const authorMatch = line.match(/\/@([^/?#]+)/);
            return {
              id: match ? match[1] : `manual_${Date.now()}_${i}`,
              url: line,
              title: `Видео #${i + 1}`,
              description: '',
              author: authorMatch ? authorMatch[1] : '',
              authorName: authorMatch ? authorMatch[1] : '',
              duration: null,
              thumbnail: '',
              viewCount: null,
              likeCount: null,
              timestamp: null,
            };
          }),
        };
        store.collections.unshift(col);
        saveStoreNow();
        const job = startCollectionLoad(col);
        return sendJson(res, 200, { collection: col, jobId: job.id });
      }

      const normalizedUrl = lines[0] || rawInput;
      if (!/^https?:\/\//i.test(normalizedUrl)) {
        return sendJson(res, 400, { error: 'Ссылка должна начинаться с http:// или https://' });
      }

      // Reuse existing collection if URL matches
      let col = store.collections.find((c) => c.url === normalizedUrl);
      if (col) {
        col.cookiesBrowser = cookiesBrowser;
        if (cookiesFile !== null) col.cookiesFile = cookiesFile;
        if (customTitle) col.title = customTitle;
        col.updatedAt = Date.now();
        saveStoreNow();
        const job = startCollectionLoad(col, { replace: false });
        return sendJson(res, 200, { collection: col, jobId: job.id, reused: true });
      }

      col = {
        id: 'col_' + crypto.randomBytes(6).toString('hex'),
        url: normalizedUrl,
        title: extractCollectionTitle(normalizedUrl, customTitle),
        cookiesBrowser,
        cookiesFile,
        isManualList: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        lastIndex: 0,
        videos: [],
      };
      store.collections.unshift(col);
      saveStoreNow();

      const job = startCollectionLoad(col, { replace: false });
      return sendJson(res, 200, { collection: col, jobId: job.id });
    }

    // Get full collection details
    const colMatch = pathname.match(/^\/api\/collections\/([^/]+)$/);
    if (colMatch) {
      const colId = decodeURIComponent(colMatch[1]);
      const colIdx = store.collections.findIndex((c) => c.id === colId);
      if (colIdx === -1) return sendJson(res, 404, { error: 'Коллекция не найдена' });
      const col = store.collections[colIdx];

      if (req.method === 'GET') {
        store.lastCollectionId = col.id;
        scheduleSave();
        const activeJob = Array.from(activeJobs.values()).find(
          (j) => j.collectionId === col.id && j.status === 'loading'
        );
        return sendJson(res, 200, {
          collection: col,
          loadingJobId: activeJob ? activeJob.id : null,
        });
      }

      if (req.method === 'PATCH') {
        const body = await readJsonBody(req);
        store.lastCollectionId = col.id;
        if (Number.isInteger(body.lastIndex) && body.lastIndex >= 0) {
          col.lastIndex = Math.min(body.lastIndex, Math.max(0, col.videos.length - 1));
        }
        if (typeof body.title === 'string' && body.title.trim()) {
          col.title = body.title.trim();
        }
        if (typeof body.cookiesBrowser === 'string') {
          col.cookiesBrowser = sanitizeBrowser(body.cookiesBrowser);
        }
        col.updatedAt = Date.now();
        scheduleSave();
        return sendJson(res, 200, { ok: true, lastIndex: col.lastIndex });
      }

      if (req.method === 'DELETE') {
        for (const [jid, job] of activeJobs.entries()) {
          if (job.collectionId === col.id) {
            job.status = 'cancelled';
            try { job.proc?.kill(); } catch {}
            activeJobs.delete(jid);
          }
        }
        store.collections.splice(colIdx, 1);
        saveStoreNow();
        return sendJson(res, 200, { ok: true });
      }
    }

    // Sync / Refresh collection
    const syncMatch = pathname.match(/^\/api\/collections\/([^/]+)\/sync$/);
    if (req.method === 'POST' && syncMatch) {
      const colId = decodeURIComponent(syncMatch[1]);
      const col = store.collections.find((c) => c.id === colId);
      if (!col) return sendJson(res, 404, { error: 'Коллекция не найдена' });
      const body = await readJsonBody(req);
      if (body.cookiesBrowser) {
        col.cookiesBrowser = sanitizeBrowser(body.cookiesBrowser);
      }
      const job = startCollectionLoad(col, { replace: Boolean(body.replace) });
      return sendJson(res, 200, { jobId: job.id });
    }

    // Stop active collection loading job
    const stopMatch = pathname.match(/^\/api\/jobs\/([^/]+)\/stop$/);
    if (req.method === 'POST' && stopMatch) {
      const job = activeJobs.get(stopMatch[1]);
      if (job && job.status === 'loading') {
        job.status = 'cancelled';
        try { job.proc?.kill(); } catch {}
      }
      return sendJson(res, 200, { ok: true });
    }

    // SSE stream for collection loading progress
    const sseMatch = pathname.match(/^\/api\/jobs\/([^/]+)\/events$/);
    if (req.method === 'GET' && sseMatch) {
      const job = activeJobs.get(sseMatch[1]);
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      });
      if (!job) {
        res.write(`event: done\ndata: ${JSON.stringify({ finished: true })}\n\n`);
        res.end();
        return;
      }

      if (job.status === 'done') {
        const col = store.collections.find((c) => c.id === job.collectionId);
        res.write(`event: done\ndata: ${JSON.stringify({ collectionId: job.collectionId, total: col ? col.videos.length : 0, added: job.added })}\n\n`);
        res.end();
        return;
      }
      if (job.status === 'error') {
        res.write(`event: error\ndata: ${JSON.stringify({ message: job.error })}\n\n`);
        res.end();
        return;
      }

      job.clients.add(res);
      req.on('close', () => {
        job.clients.delete(res);
      });
      return;
    }

    // Batch metadata enrichment via TikWM (real titles, covers, authors, views, duration)
    const enrichMatch = pathname.match(/^\/api\/collections\/([^/]+)\/enrich-meta$/);
    if (req.method === 'POST' && enrichMatch) {
      const colId = decodeURIComponent(enrichMatch[1]);
      const col = store.collections.find((c) => c.id === colId);
      if (!col) return sendJson(res, 404, { error: 'Collection not found' });
      const body = await readJsonBody(req);
      const rawIndices = Array.isArray(body.indices) ? body.indices : [];
      const force = Boolean(body.force);
      const indices = rawIndices
        .map((n) => Number(n))
        .filter((n) => Number.isInteger(n) && n >= 0 && n < col.videos.length)
        .slice(0, 12);

      const updated = [];
      let dirty = false;
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

      for (let i = 0; i < indices.length; i++) {
        const idx = indices[i];
        const v = col.videos[idx];
        if (!v || !v.url) continue;
        const isPlaceholder = !v.title || /^(Video|Видео)\s*#\d+$/i.test(v.title.trim());
        if (!force && !isPlaceholder && v.thumbnail) continue;
        if (!force && v._oembedTried && (Date.now() - v._oembedTried) < 10 * 60 * 1000) continue;
        v._oembedTried = Date.now();

        let applied = false;
        // 1. Primary: TikWM API (works even for imported @user/video/ID links & gives views/duration/cover)
        for (let attempt = 0; attempt < 2 && !applied; attempt++) {
          try {
            const tw = await fetchJsonUrl(`https://www.tikwm.com/api/?url=${encodeURIComponent(v.url)}`);
            if (tw && tw.code === 0 && tw.data) {
              const d = tw.data;
              const cover = d.cover || d.origin_cover || d.ai_dynamic_cover || '';
              if (d.title && (isPlaceholder || (force && !v.title))) {
                v.title = String(d.title).trim();
                if (!v.description) v.description = v.title;
              }
              if (d.author?.unique_id && (!v.author || v.author === 'user')) {
                v.author = String(d.author.unique_id).replace(/^@/, '').trim();
              }
              if (d.author?.nickname && (!v.authorName || v.authorName === 'user')) {
                v.authorName = String(d.author.nickname).trim();
              }
              if (cover && (force || !v.thumbnail)) {
                v.thumbnail = String(cover).trim();
              }
              if (Number.isFinite(d.duration) && d.duration > 0 && !v.duration) {
                v.duration = Math.round(d.duration);
              }
              if (Number.isFinite(d.play_count)) v.viewCount = d.play_count;
              if (Number.isFinite(d.digg_count)) v.likeCount = d.digg_count;
              dirty = true;
              applied = true;
              updated.push({
                index: idx,
                title: v.title,
                description: v.description,
                author: v.author,
                authorName: v.authorName,
                thumbnail: v.thumbnail,
                duration: v.duration,
                viewCount: v.viewCount,
                likeCount: v.likeCount,
              });
            } else if (tw && tw.code === -1 && /limit/i.test(String(tw.msg || '')) && attempt === 0) {
              await sleep(1100);
            } else {
              break;
            }
          } catch {
            break;
          }
        }

        // Respect TikWM's ~1 req/sec rate limit between items
        if (i + 1 < indices.length) {
          await sleep(1050);
        }
      }

      if (dirty) scheduleSave();
      return sendJson(res, 200, { ok: true, updated });
    }

    // Fetch video comments on demand (only when user opens comments drawer)
    const commentsMatch = pathname.match(/^\/api\/collections\/([^/]+)\/video\/(\d+)\/comments$/);
    if (req.method === 'GET' && commentsMatch) {
      const colId = decodeURIComponent(commentsMatch[1]);
      const idx = Number(commentsMatch[2]);
      const col = store.collections.find((c) => c.id === colId);
      if (!col || !col.videos[idx]) {
        return sendJson(res, 404, { error: 'Video not found' });
      }
      const cursor = Number(urlObj.searchParams.get('cursor')) || 0;
      const count = Number(urlObj.searchParams.get('count')) || 20;
      try {
        const result = await fetchVideoComments(col.videos[idx], cursor, count);
        return sendJson(res, 200, result);
      } catch (err) {
        return sendJson(res, 502, { error: err.message || 'Failed to load comments' });
      }
    }

    // Resolve video metadata + ensure stream is ready + prefetch next 2 videos
    const resolveMatch = pathname.match(/^\/api\/collections\/([^/]+)\/video\/(\d+)$/);
    if (req.method === 'GET' && resolveMatch) {
      const colId = decodeURIComponent(resolveMatch[1]);
      const idx = Number(resolveMatch[2]);
      const col = store.collections.find((c) => c.id === colId);
      if (!col || !col.videos[idx]) {
        return sendJson(res, 404, { error: 'Видео не найдено' });
      }
      const video = col.videos[idx];

      // Save progress automatically (collection + video index)
      store.lastCollectionId = col.id;
      col.lastIndex = idx;
      scheduleSave();

      // Trigger background prefetch of next 2 videos right away
      prefetchNeighbors(col, idx);

      try {
        const resolved = await resolveVideoStream(video, col.cookiesBrowser, col.cookiesFile);
        // Enrich stored metadata if it was sparse or placeholder "Video #N"
        if (resolved.meta) {
          if (resolved.meta.description && !video.description) video.description = resolved.meta.description;
          const isPlaceholderTitle = !video.title || /^(Video|Видео)\s*#\d+$/i.test(video.title.trim());
          if (resolved.meta.title && isPlaceholderTitle) video.title = resolved.meta.title;
          else if (resolved.meta.description && isPlaceholderTitle) video.title = resolved.meta.description;
          if (resolved.meta.author && !video.author) video.author = resolved.meta.author;
          if (resolved.meta.authorName && !video.authorName) video.authorName = resolved.meta.authorName;
          if (resolved.meta.duration && !video.duration) video.duration = resolved.meta.duration;
          if (resolved.meta.thumbnail && !video.thumbnail) video.thumbnail = resolved.meta.thumbnail;
          if (resolved.meta.likeCount != null) video.likeCount = resolved.meta.likeCount;
          if (resolved.meta.viewCount != null) video.viewCount = resolved.meta.viewCount;
          scheduleSave();
        }
        if (resolved.type === 'photo') {
          return sendJson(res, 200, {
            ok: true,
            type: 'photo',
            images: resolved.images.map((u) => `/api/thumb?url=${encodeURIComponent(u)}`),
            audioUrl: resolved.audioUrl
              ? `/api/stream/${encodeURIComponent(col.id)}/${idx}?v=${encodeURIComponent(video.id)}`
              : null,
            meta: resolved.meta,
          });
        }
        return sendJson(res, 200, {
          ok: true,
          type: 'video',
          streamUrl: `/api/stream/${encodeURIComponent(col.id)}/${idx}?v=${encodeURIComponent(video.id)}`,
          meta: resolved.meta,
        });
      } catch (err) {
        return sendJson(res, 502, {
          error: err.message || 'Не удалось загрузить видеопоток',
          webpageUrl: video.url,
        });
      }
    }

    // Stream video bytes with HTTP Range support
    const streamMatch = pathname.match(/^\/api\/stream\/([^/]+)\/(\d+)$/);
    if (req.method === 'GET' && streamMatch) {
      const colId = decodeURIComponent(streamMatch[1]);
      const idx = Number(streamMatch[2]);
      const col = store.collections.find((c) => c.id === colId);
      if (!col || !col.videos[idx]) {
        res.writeHead(404);
        res.end('Video not found');
        return;
      }
      const video = col.videos[idx];
      try {
        const resolved = await resolveVideoStream(video, col.cookiesBrowser, col.cookiesFile);
        return proxyUrl(resolved.url, resolved.headers, req, res);
      } catch (err) {
        res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(err.message);
        return;
      }
    }

    // Resolve ANY standalone TikTok URL (used by TikTok Together queue, shared collections, and For You sync)
    if (req.method === 'GET' && pathname === '/api/resolve-url') {
      const targetUrl = String(urlObj.searchParams.get('url') || '').trim();
      if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
        return sendJson(res, 400, { error: 'Invalid TikTok URL' });
      }
      const idMatch = targetUrl.match(/\/(?:video|photo)\/(\d+)/i);
      const vidId = idMatch ? idMatch[1] : crypto.createHash('sha1').update(targetUrl).digest('hex').slice(0, 14);
      const tempVideo = { id: vidId, url: targetUrl };
      try {
        const resolved = await resolveVideoStream(tempVideo, 'none', null);
        if (resolved.type === 'photo') {
          return sendJson(res, 200, {
            ok: true,
            type: 'photo',
            images: resolved.images.map((u) => `/api/thumb?url=${encodeURIComponent(u)}`),
            audioUrl: resolved.audioUrl
              ? `/api/stream-url?url=${encodeURIComponent(targetUrl)}`
              : null,
            meta: resolved.meta,
          });
        }
        return sendJson(res, 200, {
          ok: true,
          type: 'video',
          streamUrl: `/api/stream-url?url=${encodeURIComponent(targetUrl)}`,
          meta: resolved.meta,
        });
      } catch (err) {
        return sendJson(res, 502, {
          error: err.message || 'Could not resolve video stream',
          webpageUrl: targetUrl,
        });
      }
    }

    // Prefetch / pre-resolve upcoming TikTok URLs in background (rate-limited to 1 at a time so it never clogs CPU/network)
    if (req.method === 'POST' && pathname === '/api/prefetch-urls') {
      const body = await readJsonBody(req);
      const rawUrls = Array.isArray(body.urls) ? body.urls : [];
      const urls = rawUrls
        .map((u) => String(u || '').trim())
        .filter((u) => /^https?:\/\//i.test(u))
        .slice(0, 2);
      const results = [];
      if (urls[0]) {
        const targetUrl = urls[0];
        const idMatch = targetUrl.match(/\/(?:video|photo)\/(\d+)/i);
        const vidId = idMatch ? idMatch[1] : crypto.createHash('sha1').update(targetUrl).digest('hex').slice(0, 14);
        try {
          const resolved = await resolveVideoStream({ id: vidId, url: targetUrl }, 'none', null);
          results.push({
            url: targetUrl,
            type: resolved.type || 'video',
            streamUrl: resolved.type === 'photo' ? null : `/api/stream-url?url=${encodeURIComponent(targetUrl)}`,
          });
        } catch {}
      }
      if (urls[1]) {
        const targetUrl = urls[1];
        const idMatch = targetUrl.match(/\/(?:video|photo)\/(\d+)/i);
        const vidId = idMatch ? idMatch[1] : crypto.createHash('sha1').update(targetUrl).digest('hex').slice(0, 14);
        setTimeout(() => {
          resolveVideoStream({ id: vidId, url: targetUrl }, 'none', null).catch(() => {});
        }, 1200);
      }
      return sendJson(res, 200, { ok: true, preloaded: results });
    }

    // Stream ANY standalone TikTok URL with HTTP Range support
    if (req.method === 'GET' && pathname === '/api/stream-url') {
      const targetUrl = String(urlObj.searchParams.get('url') || '').trim();
      if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
        res.writeHead(400);
        res.end('Invalid URL');
        return;
      }
      const idMatch = targetUrl.match(/\/(?:video|photo)\/(\d+)/i);
      const vidId = idMatch ? idMatch[1] : crypto.createHash('sha1').update(targetUrl).digest('hex').slice(0, 14);
      try {
        const resolved = await resolveVideoStream({ id: vidId, url: targetUrl }, 'none', null);
        return proxyUrl(resolved.url, resolved.headers, req, res);
      } catch (err) {
        res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(err.message);
        return;
      }
    }

    // Optional on-demand LAN / Radmin VPN WebSocket Relay for TikTok Together (port 47833)
    if (pathname === '/api/together/lan-relay') {
      if (req.method === 'GET') {
        return sendJson(res, 200, getLanRelayStatus());
      }
      if (req.method === 'POST') {
        const body = await readJsonBody(req);
        if (body.enabled) {
          await startLanRelay();
        } else {
          stopLanRelay();
        }
        return sendJson(res, 200, getLanRelayStatus());
      }
    }

    // TikTok.com For You (Account) <-> TikTok Together live sync bridge
    if (pathname === '/api/together/tiktok-live-state') {
      setCorsForImport(req, res);
      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }
      if (req.method === 'GET') {
        return sendJson(res, 200, { state: togetherLiveState, cmdHits: togetherLiveCmdHits, stateHits: togetherLiveStateHits });
      }
      if (req.method === 'POST') {
        togetherLiveStateHits += 1;
        const body = await readJsonBody(req);
        if (body && typeof body.url === 'string' && /^https?:\/\//i.test(body.url)) {
          togetherLiveState = {
            url: body.url,
            title: typeof body.title === 'string' ? body.title.slice(0, 240) : '',
            author: typeof body.author === 'string' ? body.author.replace(/^@/, '').slice(0, 80) : '',
            paused: Boolean(body.paused),
            currentTime: typeof body.currentTime === 'number' && Number.isFinite(body.currentTime) ? body.currentTime : 0,
            upcoming: Array.isArray(body.upcoming) ? body.upcoming.filter((u) => typeof u === 'string' && /^https?:\/\//i.test(u)).slice(0, 3) : [],
            updatedAt: Date.now(),
          };
          broadcastDoom('together-live', togetherLiveState);
        }
        return sendJson(res, 200, { ok: true });
      }
    }

    if (pathname === '/api/together/tiktok-live-cmd') {
      setCorsForImport(req, res);
      if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
      }
      if (req.method === 'POST') {
        const body = await readJsonBody(req);
        if (body && typeof body.cmd === 'string') {
          togetherLiveCmdSeq += 1;
          togetherLiveCmdQueue.push({
            id: togetherLiveCmdSeq,
            cmd: body.cmd,
            paused: body.paused,
            currentTime: body.currentTime,
            seek: Boolean(body.seek),
            delta: Number(body.delta) || 0,
            emoji: typeof body.emoji === 'string' ? body.emoji.slice(0, 8) : '',
            senderName: typeof body.senderName === 'string' ? body.senderName.slice(0, 32) : '',
            ts: Date.now(),
          });
          if (togetherLiveCmdQueue.length > 16) {
            togetherLiveCmdQueue.splice(0, togetherLiveCmdQueue.length - 16);
          }
        }
        return sendJson(res, 200, { ok: true, id: togetherLiveCmdSeq });
      }
      if (req.method === 'GET') {
        togetherLiveCmdHits += 1;
        const since = Number(urlObj.searchParams.get('since')) || 0;
        const cmds = togetherLiveCmdQueue.filter((c) => c.id > since && Date.now() - c.ts < 8000);
        return sendJson(res, 200, { latestId: togetherLiveCmdSeq, commands: cmds });
      }
    }

    // Proxy thumbnail images cleanly (avoids TikTok Referer blocks)
    if (req.method === 'GET' && pathname === '/api/thumb') {
      const target = urlObj.searchParams.get('url');
      if (!target || !/^https?:\/\//i.test(target)) {
        res.writeHead(400);
        res.end('Invalid thumb url');
        return;
      }
      return proxyUrl(target, {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        'Referer': 'https://www.tiktok.com/',
      }, req, res);
    }

    // Static files
    if (req.method === 'GET') {
      return serveStatic(req, res, pathname);
    }

    res.writeHead(405);
    res.end('Method Not Allowed');
  } catch (err) {
    console.error('[server] Error:', err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: err.message || 'Internal Server Error' });
    }
  }
});

// ---------------------------------------------------------------------------
// Optional On-Demand Zero-Dependency RFC 6455 WebSocket Relay (LAN / Radmin)
// ---------------------------------------------------------------------------
let togetherLiveState = null;
let togetherLiveCmdSeq = 0;
let togetherLiveCmdHits = 0;
let togetherLiveStateHits = 0;
const togetherLiveCmdQueue = [];
const LAN_RELAY_PORT = 47833;
let lanRelayServer = null;
const lanRooms = new Map(); // roomCode -> Set<net.Socket>

function getLocalIpv4Addresses() {
  const out = [];
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const info of ifaces[name] || []) {
      if (info.family === 'IPv4' && !info.internal) {
        out.push({ name, address: info.address, wsUrl: `ws://${info.address}:${LAN_RELAY_PORT}` });
      }
    }
  }
  return out;
}

function getLanRelayStatus() {
  return {
    running: Boolean(lanRelayServer),
    port: LAN_RELAY_PORT,
    addresses: getLocalIpv4Addresses(),
  };
}

function wsSendText(socket, text) {
  if (!socket || socket.destroyed) return;
  const payload = Buffer.from(text, 'utf8');
  let header;
  if (payload.length < 126) {
    header = Buffer.from([0x81, payload.length]);
  } else if (payload.length < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(payload.length, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(payload.length), 2);
  }
  try {
    socket.write(Buffer.concat([header, payload]));
  } catch {}
}

function startLanRelay() {
  if (lanRelayServer) return Promise.resolve();
  return new Promise((resolve) => {
    const srv = http.createServer((_req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('TT Scroller Together LAN/Radmin WebSocket Relay');
    });

    srv.on('upgrade', (req, socket) => {
      const key = req.headers['sec-websocket-key'];
      if (!key) {
        socket.destroy();
        return;
      }
      const accept = crypto
        .createHash('sha1')
        .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
        .digest('base64');
      socket.write(
        'HTTP/1.1 101 Switching Protocols\r\n' +
        'Upgrade: websocket\r\n' +
        'Connection: Upgrade\r\n' +
        `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
      );

      let room = 'DEFAULT';
      try {
        const u = new URL(req.url || '/', `http://127.0.0.1:${LAN_RELAY_PORT}`);
        const r = String(u.searchParams.get('room') || '').trim().toUpperCase();
        if (r) room = r;
      } catch {}

      if (!lanRooms.has(room)) lanRooms.set(room, new Set());
      const peers = lanRooms.get(room);
      peers.add(socket);

      let buf = Buffer.alloc(0);
      socket.on('data', (chunk) => {
        buf = Buffer.concat([buf, chunk]);
        while (buf.length >= 2) {
          const b0 = buf[0];
          const b1 = buf[1];
          const opcode = b0 & 0x0f;
          const masked = (b1 & 0x80) !== 0;
          let len = b1 & 0x7f;
          let offset = 2;
          if (len === 126) {
            if (buf.length < 4) return;
            len = buf.readUInt16BE(2);
            offset = 4;
          } else if (len === 127) {
            if (buf.length < 10) return;
            len = Number(buf.readBigUInt64BE(2));
            offset = 10;
          }
          const maskLen = masked ? 4 : 0;
          if (buf.length < offset + maskLen + len) return;
          const mask = masked ? buf.subarray(offset, offset + 4) : null;
          const data = Buffer.from(buf.subarray(offset + maskLen, offset + maskLen + len));
          buf = buf.subarray(offset + maskLen + len);
          if (mask) {
            for (let i = 0; i < data.length; i++) data[i] ^= mask[i % 4];
          }
          if (opcode === 0x8) {
            socket.end();
            return;
          }
          if (opcode === 0x9) {
            // Pong
            try { socket.write(Buffer.from([0x8a, 0x00])); } catch {}
            continue;
          }
          if (opcode === 0x1) {
            const msg = data.toString('utf8');
            for (const other of peers) {
              if (other !== socket && !other.destroyed) {
                wsSendText(other, msg);
              }
            }
          }
        }
      });

      const cleanup = () => {
        peers.delete(socket);
        if (peers.size === 0) lanRooms.delete(room);
      };
      socket.on('close', cleanup);
      socket.on('error', cleanup);
    });

    srv.on('error', (err) => {
      console.error('[together-lan] Relay error:', err.message);
      lanRelayServer = null;
      resolve();
    });
    srv.listen(LAN_RELAY_PORT, '0.0.0.0', () => {
      lanRelayServer = srv;
      resolve();
    });
  });
}

function stopLanRelay() {
  if (!lanRelayServer) return;
  for (const peers of lanRooms.values()) {
    for (const s of peers) {
      try { s.destroy(); } catch {}
    }
  }
  lanRooms.clear();
  try { lanRelayServer.close(); } catch {}
  lanRelayServer = null;
}

server.listen(PORT, HOST, () => {
  console.log(`TikTok Collection Scroller running at http://${HOST}:${PORT}`);
});

process.on('SIGINT', () => {
  stopLanRelay();
  saveStoreNow();
  for (const job of activeJobs.values()) {
    try { job.proc?.kill(); } catch {}
  }
  process.exit(0);
});
