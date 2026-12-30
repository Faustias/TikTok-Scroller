'use strict';

(() => {
  const el = {
    shell: document.getElementById('pipShell'),
    video: document.getElementById('pipVideo'),
    photoWrap: document.getElementById('pipPhotoWrap'),
    photoImg: document.getElementById('pipPhotoImg'),
    photoAudio: document.getElementById('pipPhotoAudio'),
    photoCounter: document.getElementById('pipPhotoCounter'),
    photoPrevBtn: document.getElementById('pipPhotoPrevBtn'),
    photoNextBtn: document.getElementById('pipPhotoNextBtn'),
    photoDots: document.getElementById('pipPhotoDots'),
    loading: document.getElementById('pipLoading'),
    flash: document.getElementById('pipFlash'),
    sourceBadge: document.getElementById('pipSourceBadge'),
    opacitySlider: document.getElementById('pipOpacitySlider'),
    autoBtn: document.getElementById('pipAutoBtn'),
    dynBtn: document.getElementById('pipDynBtn'),
    openAppBtn: document.getElementById('pipOpenAppBtn'),
    lockBtn: document.getElementById('pipLockBtn'),
    closeBtn: document.getElementById('pipCloseBtn'),
    cornerTL: document.getElementById('pipCornerTL'),
    cornerTR: document.getElementById('pipCornerTR'),
    cornerBL: document.getElementById('pipCornerBL'),
    cornerBR: document.getElementById('pipCornerBR'),
    author: document.getElementById('pipAuthor'),
    indexBadge: document.getElementById('pipIndexBadge'),
    caption: document.getElementById('pipCaption'),
    progressTrack: document.getElementById('pipProgressTrack'),
    progressFill: document.getElementById('pipProgressFill'),
    prevBtn: document.getElementById('pipPrevBtn'),
    playBtn: document.getElementById('pipPlayBtn'),
    nextBtn: document.getElementById('pipNextBtn'),
    likeBtn: document.getElementById('pipLikeBtn'),
    muteBtn: document.getElementById('pipMuteBtn'),
  };

  const state = {
    config: {
      opacity: 0.9,
      autoScroll: true,
      autoScrollPictures: false,
      source: 'feed',
      collectionId: null,
      region: 'US',
    },
    locked: false,
    items: [],          // feed items OR collection videos
    index: -1,
    seenIds: new Set(),
    fetchingFeed: false,
    activeCollection: null,
    loadReqId: 0,
    wheelLockedUntil: 0,
    mediaMode: 'video', // 'video' | 'photo'
    photoImages: [],
    photoIndex: 0,
    photoAutoTimer: null,
  };

  // Report exact Chromium app-mode titlebar + side/bottom border insets (physical px) so Win32 clips ALL borders off cleanly
  function reportTitlebarMetrics() {
    const dpr = window.devicePixelRatio || 1;
    const diffW = Math.max(0, (window.outerWidth || 0) - (window.innerWidth || 0));
    const diffH = Math.max(0, (window.outerHeight || 0) - (window.innerHeight || 0));
    const sideCropPx = Math.max(2, Math.round((diffW / 2) * dpr) + 1);
    const bottomCropPx = sideCropPx;
    const topCropPx = diffH > 8 && diffH < 120
      ? Math.max(sideCropPx, Math.round((diffH - (diffW / 2)) * dpr) + 2)
      : 0;
    apiJson('/api/doomscroll/metrics', {
      method: 'POST',
      body: JSON.stringify({ topCropPx, sideCropPx, bottomCropPx }),
    }).catch(() => {});
  }
  setTimeout(reportTitlebarMetrics, 250);
  setTimeout(reportTitlebarMetrics, 900);
  window.addEventListener('resize', () => setTimeout(reportTitlebarMetrics, 100));

  // Restore saved volume/mute
  const savedVol = Number(localStorage.getItem('tt_volume') ?? 0.7);
  el.video.volume = Number.isFinite(savedVol) ? savedVol : 0.7;
  el.video.muted = localStorage.getItem('tt_muted') === '1';
  updateMuteBtn();

  let flashTimer = null;
  function flash(text) {
    el.flash.textContent = text;
    el.flash.classList.add('show');
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => el.flash.classList.remove('show'), 900);
  }

  function updateMuteBtn() {
    el.muteBtn.textContent = (el.video.muted || el.video.volume === 0) ? '🔇' : '🔊';
  }

  function updatePlayBtn() {
    const activeMedia = state.mediaMode === 'photo' ? el.photoAudio : el.video;
    el.playBtn.textContent = (!activeMedia || activeMedia.paused) ? '▶' : '❚❚';
  }

  function stopPhotoAutoTimer() {
    if (state.photoAutoTimer) {
      clearInterval(state.photoAutoTimer);
      state.photoAutoTimer = null;
    }
  }

  function syncPhotoAutoTimer() {
    stopPhotoAutoTimer();
    if (state.mediaMode !== 'photo' || !state.config.autoScrollPictures || state.photoImages.length === 0) {
      return;
    }
    state.photoAutoTimer = setInterval(() => {
      if (state.mediaMode !== 'photo' || !state.config.autoScrollPictures) {
        stopPhotoAutoTimer();
        return;
      }
      if (state.photoIndex + 1 < state.photoImages.length) {
        showPipPhotoSlide(state.photoIndex + 1);
      } else if (state.config.autoScroll) {
        stopPhotoAutoTimer();
        step(1);
      } else if (state.photoImages.length > 1) {
        showPipPhotoSlide(0);
      }
    }, 3500);
  }

  let revealFallbackTimer = null;
  function revealVideoCleanly(reqId) {
    if (reqId !== state.loadReqId || state.mediaMode !== 'video') return;
    if (el.video.videoWidth === 0 || el.video.videoHeight === 0) return;
    clearTimeout(revealFallbackTimer);
    // Force WebView2 DirectComposition swapchain to commit full-window bounds BEFORE fading in!
    el.video.style.width = '99.9%';
    void el.video.offsetWidth;
    el.video.style.width = '100%';
    el.video.style.transform = 'translateZ(0) scale(1.0001)';
    requestAnimationFrame(() => {
      if (reqId !== state.loadReqId) return;
      el.video.style.transform = 'translateZ(0)';
      requestAnimationFrame(() => {
        if (reqId !== state.loadReqId) return;
        el.loading.hidden = true;
        el.video.classList.remove('is-loading');
      });
    });
  }

  function scheduleVideoReveal(reqId) {
    clearTimeout(revealFallbackTimer);
    if (typeof el.video.requestVideoFrameCallback === 'function') {
      el.video.requestVideoFrameCallback(() => revealVideoCleanly(reqId));
    }
    revealFallbackTimer = setTimeout(() => {
      if (reqId === state.loadReqId && state.mediaMode === 'video') {
        el.loading.hidden = true;
        el.video.classList.remove('is-loading');
      }
    }, 650);
  }

  function releasePipMedia() {
    clearTimeout(revealFallbackTimer);
    stopPhotoAutoTimer();
    el.video.classList.add('is-loading');
    el.video.pause();
    el.video.removeAttribute('src');
    el.video.load();
    el.video.hidden = false;
    if (el.progressFill) el.progressFill.style.width = '0%';

    state.mediaMode = 'video';
    state.photoImages = [];
    state.photoIndex = 0;
    if (el.photoWrap) el.photoWrap.hidden = true;
    if (el.photoImg) el.photoImg.removeAttribute('src');
    if (el.photoAudio) {
      el.photoAudio.pause();
      el.photoAudio.removeAttribute('src');
      el.photoAudio.load();
    }
  }

  function showPipPhotoSlide(idx) {
    const imgs = state.photoImages;
    if (!imgs.length) return;
    const clamped = ((idx % imgs.length) + imgs.length) % imgs.length;
    state.photoIndex = clamped;
    el.photoImg.src = imgs[clamped];

    const multi = imgs.length > 1;
    el.photoCounter.hidden = !multi;
    el.photoCounter.textContent = `${clamped + 1} / ${imgs.length}`;
    el.photoPrevBtn.hidden = !multi;
    el.photoNextBtn.hidden = !multi;
    el.photoDots.hidden = !multi;

    if (multi) {
      el.photoDots.innerHTML = '';
      for (let i = 0; i < imgs.length; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'pip-photo-dot' + (i === clamped ? ' active' : '');
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          showPipPhotoSlide(i);
        });
        el.photoDots.appendChild(dot);
      }
    }
  }

  function stepPipPhoto(delta) {
    if (state.mediaMode !== 'photo' || state.photoImages.length < 2) return;
    showPipPhotoSlide(state.photoIndex + delta);
    syncPhotoAutoTimer();
  }

  function updateLikeBtn(liked) {
    el.likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
  }

  function applyLockUI(locked) {
    state.locked = Boolean(locked);
    el.shell.classList.toggle('is-locked', state.locked);
    el.lockBtn.textContent = state.locked ? '🔒' : '🔓';
    el.lockBtn.classList.toggle('is-locked-btn', state.locked);
  }

  async function apiJson(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  // -------------------------------------------------------------------------
  // Feed & Collection Loaders
  // -------------------------------------------------------------------------
  async function loadMoreFeed() {
    if (state.fetchingFeed) return;
    state.fetchingFeed = true;
    try {
      const data = await apiJson(`/api/doomscroll/feed?region=${encodeURIComponent(state.config.region || 'US')}&count=12`);
      const fresh = Array.isArray(data.items) ? data.items : [];
      for (const it of fresh) {
        if (!state.seenIds.has(it.id)) {
          state.seenIds.add(it.id);
          state.items.push(it);
        }
      }
    } catch (err) {
      flash('Feed error');
    } finally {
      state.fetchingFeed = false;
    }
  }

  async function initSource() {
    state.items = [];
    state.seenIds.clear();
    state.index = -1;
    state.activeCollection = null;

    if (state.config.source === 'collection' && state.config.collectionId) {
      try {
        const data = await apiJson(`/api/collections/${encodeURIComponent(state.config.collectionId)}`);
        state.activeCollection = data.collection;
        state.items = data.collection.videos || [];
        el.sourceBadge.textContent = data.collection.title || 'Collection';
        const startIdx = Math.min(data.collection.lastIndex || 0, Math.max(0, state.items.length - 1));
        if (state.items.length > 0) {
          await playAt(startIdx);
        }
        return;
      } catch {
        // Fallback to For You feed if collection missing
      }
    }

    el.sourceBadge.textContent = `For You (${state.config.region || 'US'})`;
    el.loading.hidden = false;
    await loadMoreFeed();
    if (state.items.length > 0) {
      await playAt(0);
    } else {
      el.loading.hidden = true;
      flash('No feed videos');
    }
  }

  async function playAt(idx) {
    if (idx < 0 || idx >= state.items.length) return;
    const reqId = ++state.loadReqId;
    state.index = idx;
    const item = state.items[idx];

    el.loading.hidden = false;
    el.author.textContent = item.author ? `@${item.author}` : (item.authorName || '@tiktok');
    el.caption.textContent = item.title || item.description || '';
    if (el.indexBadge) {
      el.indexBadge.hidden = !state.activeCollection;
      if (state.activeCollection) {
        el.indexBadge.textContent = `${idx + 1} / ${state.items.length}`;
      }
    }
    updateLikeBtn(Boolean(item.liked));

    // Abort previous video/photo immediately to keep RAM flat
    releasePipMedia();

    // Prefetch more feed items when near the end
    if (state.config.source === 'feed' && state.items.length - idx <= 3) {
      loadMoreFeed();
    }

    let streamUrl = item.streamUrl || '';
    if (!streamUrl && state.activeCollection) {
      try {
        const res = await apiJson(`/api/collections/${encodeURIComponent(state.activeCollection.id)}/video/${idx}`);
        if (reqId !== state.loadReqId) return;
        if (res.meta) {
          if (res.meta.author) el.author.textContent = `@${res.meta.author}`;
          if (res.meta.description || res.meta.title) el.caption.textContent = res.meta.description || res.meta.title;
        }
        if (res.type === 'photo' && Array.isArray(res.images) && res.images.length > 0) {
          state.mediaMode = 'photo';
          state.photoImages = res.images;
          state.photoIndex = 0;
          el.video.hidden = true;
          el.photoWrap.hidden = false;
          el.loading.hidden = true;
          showPipPhotoSlide(0);
          syncPhotoAutoTimer();
          if (res.audioUrl && el.photoAudio) {
            el.photoAudio.volume = el.video.volume;
            el.photoAudio.muted = el.video.muted;
            el.photoAudio.loop = !state.config.autoScroll;
            el.photoAudio.src = res.audioUrl;
            el.photoAudio.play().catch(() => {});
          }
          updatePlayBtn();
          return;
        }
        streamUrl = res.streamUrl;
      } catch {
        if (reqId !== state.loadReqId) return;
        flash('Unavailable → next');
        setTimeout(() => step(1), 500);
        return;
      }
    }

    if (reqId !== state.loadReqId || !streamUrl) return;
    el.video.src = streamUrl;
    el.video.loop = !state.config.autoScroll;
    scheduleVideoReveal(reqId);
    el.video.play().catch(() => {
      el.loading.hidden = true;
      el.video.classList.remove('is-loading');
      updatePlayBtn();
    });
  }

  async function step(delta) {
    const nextIdx = state.index + delta;
    if (nextIdx < 0) {
      flash('First video');
      return;
    }
    if (nextIdx >= state.items.length) {
      if (state.config.source === 'feed') {
        el.loading.hidden = false;
        await loadMoreFeed();
        if (nextIdx < state.items.length) {
          await playAt(nextIdx);
        } else {
          el.loading.hidden = true;
          flash('Refreshing feed…');
        }
      } else {
        flash('End of collection');
      }
      return;
    }
    await playAt(nextIdx);
  }

  function togglePlay() {
    if (state.mediaMode === 'photo') {
      if (el.photoAudio && el.photoAudio.getAttribute('src')) {
        if (el.photoAudio.paused) {
          el.photoAudio.play().catch(() => {});
          flash('▶');
        } else {
          el.photoAudio.pause();
          flash('❚❚');
        }
        updatePlayBtn();
      } else if (state.photoImages.length > 1) {
        stepPipPhoto(1);
      }
      return;
    }
    if (!el.video.src) return;
    if (el.video.paused) {
      el.video.play().catch(() => {});
      flash('▶');
    } else {
      el.video.pause();
      flash('❚❚');
    }
  }

  async function toggleLike() {
    const item = state.items[state.index];
    if (!item) return;
    try {
      const res = await apiJson('/api/doomscroll/like', {
        method: 'POST',
        body: JSON.stringify({ video: item }),
      });
      item.liked = Boolean(res.liked);
      updateLikeBtn(item.liked);
      flash(item.liked ? '♥ Liked' : '♡ Unliked');
    } catch {
      flash('Like failed');
    }
  }

  // -------------------------------------------------------------------------
  // Video & Local UI Events
  // -------------------------------------------------------------------------
  el.video.addEventListener('loadeddata', () => {
    if (state.mediaMode === 'video' && typeof el.video.requestVideoFrameCallback !== 'function') {
      revealVideoCleanly(state.loadReqId);
    }
  });
  el.video.addEventListener('playing', () => {
    updatePlayBtn();
    if (state.mediaMode === 'video' && typeof el.video.requestVideoFrameCallback !== 'function') {
      revealVideoCleanly(state.loadReqId);
    }
  });
  el.video.addEventListener('timeupdate', () => {
    if (el.progressFill && el.video.duration > 0) {
      const pct = Math.min(100, Math.max(0, (el.video.currentTime / el.video.duration) * 100));
      el.progressFill.style.width = `${pct}%`;
    }
  });
  if (el.progressTrack) {
    el.progressTrack.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.mediaMode !== 'video' || !el.video.duration) return;
      const r = el.progressTrack.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      el.video.currentTime = ratio * el.video.duration;
    });
  }
  el.video.addEventListener('pause', updatePlayBtn);
  el.video.addEventListener('ended', () => {
    if (state.config.autoScroll) {
      step(1);
    }
  });
  el.video.addEventListener('error', () => {
    if (!el.video.getAttribute('src')) return;
    flash('Stream error → next');
    setTimeout(() => step(1), 600);
  });

  let downScreenX = 0;
  let downScreenY = 0;
  let downWinX = 0;
  let downWinY = 0;
  el.video.addEventListener('pointerdown', (e) => {
    downScreenX = e.screenX;
    downScreenY = e.screenY;
    downWinX = window.screenX;
    downWinY = window.screenY;
  });
  el.video.addEventListener('click', (e) => {
    const movedCursor = Math.abs(e.screenX - downScreenX) >= 5 || Math.abs(e.screenY - downScreenY) >= 5;
    const movedWindow = Math.abs(window.screenX - downWinX) >= 3 || Math.abs(window.screenY - downWinY) >= 3;
    if (movedCursor || movedWindow) return;
    togglePlay();
  });
  el.playBtn.addEventListener('click', togglePlay);
  el.prevBtn.addEventListener('click', () => step(-1));
  el.nextBtn.addEventListener('click', () => step(1));
  el.likeBtn.addEventListener('click', toggleLike);

  el.muteBtn.addEventListener('click', () => {
    el.video.muted = !el.video.muted;
    if (el.photoAudio) el.photoAudio.muted = el.video.muted;
    localStorage.setItem('tt_muted', el.video.muted ? '1' : '0');
    updateMuteBtn();
  });

  if (el.photoAudio) {
    el.photoAudio.addEventListener('playing', updatePlayBtn);
    el.photoAudio.addEventListener('pause', updatePlayBtn);
    el.photoAudio.addEventListener('ended', () => {
      if (state.mediaMode === 'photo' && state.config.autoScroll) {
        step(1);
      }
    });
  }

  if (el.photoPrevBtn) {
    el.photoPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepPipPhoto(-1); });
  }
  if (el.photoNextBtn) {
    el.photoNextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepPipPhoto(1); });
  }
  if (el.photoImg) {
    el.photoImg.addEventListener('pointerdown', (e) => {
      downScreenX = e.screenX;
      downScreenY = e.screenY;
      downWinX = window.screenX;
      downWinY = window.screenY;
    });
    el.photoImg.addEventListener('click', (e) => {
      const movedCursor = Math.abs(e.screenX - downScreenX) >= 5 || Math.abs(e.screenY - downScreenY) >= 5;
      const movedWindow = Math.abs(window.screenX - downWinX) >= 3 || Math.abs(window.screenY - downWinY) >= 3;
      if (movedCursor || movedWindow) return;
      if (state.photoImages.length > 1) stepPipPhoto(1);
      else togglePlay();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (state.mediaMode === 'photo') {
      if (e.key === 'ArrowRight') { e.preventDefault(); stepPipPhoto(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepPipPhoto(-1); }
    }
  });

  el.autoBtn.addEventListener('click', async () => {
    const nextVal = !state.config.autoScroll;
    await apiJson('/api/doomscroll/config', {
      method: 'PATCH',
      body: JSON.stringify({ autoScroll: nextVal }),
    }).catch(() => {});
  });

  if (el.dynBtn) {
    el.dynBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const nextVal = !(state.config.dynamicOpacity?.enabled);
      await apiJson('/api/doomscroll/config', {
        method: 'PATCH',
        body: JSON.stringify({ dynamicOpacity: { enabled: nextVal } }),
      }).catch(() => {});
      flash(nextVal ? '◐ Dynamic Opacity ON' : '◐ Dynamic Opacity OFF');
    });
  }

  // Show corner resize arrow only when cursor approaches that corner
  window.addEventListener('pointermove', (e) => {
    const pad = 64;
    const w = window.innerWidth;
    const h = window.innerHeight;
    el.cornerTL?.classList.toggle('near', e.clientX <= pad && e.clientY <= pad);
    el.cornerTR?.classList.toggle('near', e.clientX >= w - pad && e.clientY <= pad);
    el.cornerBL?.classList.toggle('near', e.clientX <= pad && e.clientY >= h - pad);
    el.cornerBR?.classList.toggle('near', e.clientX >= w - pad && e.clientY >= h - pad);
  });
  window.addEventListener('pointerleave', () => {
    [el.cornerTL, el.cornerTR, el.cornerBL, el.cornerBR].forEach((c) => c?.classList.remove('near'));
  });

  if (el.openAppBtn) {
    el.openAppBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const item = state.items[state.index];
      if (!item) return;
      await apiJson('/api/doomscroll/command', {
        method: 'POST',
        body: JSON.stringify({
          command: 'openInApp',
          collectionId: state.activeCollection?.id || null,
          index: state.index,
          video: item,
        }),
      }).catch(() => {});
      flash('Opened in TT Scroller');
    });
  }

  el.lockBtn.addEventListener('click', async () => {
    await apiJson('/api/doomscroll/command', {
      method: 'POST',
      body: JSON.stringify({ command: 'toggleLock' }),
    }).catch(() => {});
  });

  if (el.closeBtn) {
    el.closeBtn.addEventListener('click', async () => {
      await apiJson('/api/doomscroll/close', { method: 'POST' }).catch(() => {});
      window.close();
    });
  }

  el.opacitySlider.addEventListener('input', () => {
    const val = Number(el.opacitySlider.value);
    apiJson('/api/doomscroll/config', {
      method: 'PATCH',
      body: JSON.stringify({ opacity: val }),
    }).catch(() => {});
  });

  el.shell.addEventListener('wheel', (e) => {
    // Allow wheel scrolling when unlocked OR while holding modifier bind (e.g. Ctrl+Alt even in Lock mode)
    const holdingMod = e.ctrlKey || e.altKey || e.shiftKey;
    if ((state.locked && !holdingMod) || Math.abs(e.deltaY) < 12) return;
    e.preventDefault();
    const now = Date.now();
    if (now < state.wheelLockedUntil) return;
    state.wheelLockedUntil = now + 260;
    step(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  // -------------------------------------------------------------------------
  // SSE Sync with Server & Global Win32 Hotkeys
  // -------------------------------------------------------------------------
  let initialized = false;
  const es = new EventSource('/api/doomscroll/events');

  es.addEventListener('state', (ev) => {
    const data = JSON.parse(ev.data);
    const prevSource = state.config.source;
    const prevCol = state.config.collectionId;
    const prevRegion = state.config.region;

    state.config = { ...state.config, ...(data.config || {}) };
    el.opacitySlider.value = String(state.config.opacity ?? 0.9);
    el.autoBtn.setAttribute('aria-pressed', state.config.autoScroll ? 'true' : 'false');
    if (el.dynBtn) {
      el.dynBtn.setAttribute('aria-pressed', state.config.dynamicOpacity?.enabled ? 'true' : 'false');
    }
    el.video.loop = !state.config.autoScroll;
    if (el.photoAudio) el.photoAudio.loop = !state.config.autoScroll;
    syncPhotoAutoTimer();
    applyLockUI(data.locked);

    if (!initialized || prevSource !== state.config.source || prevCol !== state.config.collectionId || prevRegion !== state.config.region) {
      initialized = true;
      initSource();
    }
  });

  es.addEventListener('command', (ev) => {
    const data = JSON.parse(ev.data);
    switch (data.command) {
      case 'next':
        step(1);
        break;
      case 'prev':
        step(-1);
        break;
      case 'like':
        toggleLike();
        break;
      case 'playPause':
        togglePlay();
        break;
      case 'toggleLock':
        applyLockUI(data.locked);
        flash(data.locked ? '🔒 Locked' : '🔓 Unlocked');
        break;
      case 'jumpTo':
        if (data.collectionId && Number.isInteger(data.index)) {
          if (state.activeCollection?.id === data.collectionId) {
            playAt(data.index);
          } else {
            state.config.source = 'collection';
            state.config.collectionId = data.collectionId;
            initSource().then(() => {
              if (data.index >= 0 && data.index < state.items.length) {
                playAt(data.index);
              }
            });
          }
        }
        break;
      case 'close':
        window.close();
        break;
    }
  });
})();
