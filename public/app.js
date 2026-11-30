'use strict';

(() => {
  // -------------------------------------------------------------------------
  // Internationalization (EN default, RU supported)
  // -------------------------------------------------------------------------
  const I18N = {
    en: {
      sidebarAria: 'Collections and video list',
      addCollectionBtn: '+ Collection',
      addCollectionBtnTitle: 'Paste a collection link',
      collapseSidebar: 'Hide sidebar (B)',
      expandSidebar: 'Show sidebar (B)',
      myCollections: 'My collections',
      noCollections: 'No saved collections',
      videosInCollection: 'Videos in collection',
      selectCollection: 'Select a collection',
      syncCollection: 'Fetch new videos from TikTok',
      deleteCollection: 'Remove collection from list',
      loadingList: 'Loading list…',
      stop: 'Stop',
      searchPlaceholder: 'Search by author or text…',
      jumpAria: 'Jump to video number',
      goBtn: 'Go',
      videoListAria: 'Video list',
      helpTitle: 'Keyboard shortcuts (?)',
      updatesBtnTitle: 'Install & Updates (yt-dlp, Node.js, App)',
      updatesDialogTitle: 'Install & Updates',
      checkingStatus: 'Checking…',
      installUpdateYtDlpBtn: 'Install / Update',
      installUpdateNodeBtn: 'Install / Update',
      checkUpdatesBtn: 'Check updates',
      updateAppBtn: 'Update app',
      installedVer: 'Installed: {v}',
      notInstalled: 'Not installed',
      working: 'Working…',
      ytDlpUpdated: 'yt-dlp ready ({v})',
      ytDlpUpdateFailed: 'yt-dlp update failed: {err}',
      nodeAlreadyLatest: 'Node.js is up to date ({v})',
      nodeUpdated: 'Node.js updated ({v}). Restart the app.',
      nodeUpdateFailed: 'Node.js update failed: {err}',
      checkingUpdates: 'Checking…',
      appUpToDate: 'Up to date (v{v})',
      appUpdateFound: 'Update available: v{latest} (current v{cur})',
      appNotPublished: 'v{v} (no GitHub release yet)',
      appUpdatedRestart: 'App updated to v{v}! Restart the app to apply.',
      appUpdateFailed: 'App update failed: {err}',
      welcomeDesc: 'Watch huge TikTok collections without lag or scroll resets. Only the current video stays in memory while the full list streams in the background and saves locally.',
      quickUrlPlaceholder: 'Paste a collection link: https://www.tiktok.com/@user/collection/...',
      cookiesLabelPrivate: 'Browser cookies (for private collections):',
      cookiesNone: 'No cookies (public)',
      loadCollectionBtn: 'Load collection',
      welcomeHint: 'Supports TikTok collections, user profiles, short vm.tiktok.com links, and multi-line video URL lists.',
      resizeHandleTitle: 'Drag to resize player (double-click to reset)',
      resizeHandleAria: 'Resize video player',
      loadingVideo: 'Loading video…',
      videoErrorTitle: 'Could not play this video',
      retry: 'Retry',
      openInTikTok: 'Open in TikTok',
      nextDown: 'Next ↓',
      playPauseTitle: 'Play / Pause (Space)',
      seekAria: 'Playback position',
      muteTitle: 'Mute / Unmute (M)',
      volumeAria: 'Volume',
      navAria: 'Navigation and controls',
      prevVideoTitle: 'Previous video (↑ / W / Wheel Up)',
      nextVideoTitle: 'Next video (↓ / S / Wheel Down)',
      autoNextTitle: 'Auto-advance to next video (A)',
      railAuto: 'Auto',
      speedTitle: 'Playback speed',
      railSpeed: 'Speed',
      randomTitle: 'Random video (R)',
      railRandom: 'Random',
      commentsBtnTitle: 'Comments (C)',
      railComments: 'Comments',
      commentsTitle: 'Comments',
      loadMoreComments: 'Load more',
      loadingComments: 'Loading comments…',
      noComments: 'No comments yet or comments are disabled.',
      commentsErr: 'Could not load comments: {err}',
      pinnedBadge: 'Pinned',
      repliesCount: '{n} replies',
      scComments: 'Comments',
      openOriginalTitle: 'Open original on TikTok (O)',
      modalAddTitle: 'Add TikTok Collection',
      tabLink: 'Link',
      tabImport: 'Import JSON / TXT',
      tabCapture: 'Reposts & Saved',
      importDesc: 'Import your official TikTok data export (Settings → Account → Download your data → JSON) to load all Saved Videos, Liked Videos, or Reposts at once — or select any .txt file with TikTok links.',
      importFileLabel: 'Select user_data_tiktok.json or .txt file',
      importSelectedBtn: 'Import selected',
      importFoundSummary: 'Found lists in file:',
      importNoVideos: 'No TikTok video links found in this file.',
      importSuccess: 'Imported {n} video(s) into {c} collection(s)!',
      captureDesc: 'TikTok protects Reposts and Saved/Favorites tabs with browser-only signatures. Run this helper on tiktok.com to capture videos as you scroll and send them straight into TikTok Scroller:',
      captureStep1: 'Open your Reposts or Favorites (Saved) tab on tiktok.com in your browser.',
      captureStep2: 'Press F12 → Console, paste the copied script and press Enter (in Chrome, type "allow pasting" first if prompted).',
      captureStep3: 'Scroll down to load videos, then click "Send to App" on the floating bar — your list will appear here automatically!',
      copyCaptureScriptBtn: 'Copy Capture Script',
      refreshCollectionsBtn: 'Refresh collections',
      scriptCopied: 'Capture script copied! Paste it in tiktok.com Console (F12).',
      collectionsRefreshed: 'Collections refreshed',
      catSaved: 'Saved Videos (Favorites)',
      catLiked: 'Liked Videos',
      catReposts: 'Reposts',
      catShared: 'Shared Videos',
      catHistory: 'Watch History',
      catTxtList: 'Imported Links',
      close: 'Close',
      modalUrlLabel: 'Collection link, user profile, or list of video URLs (one per line)',
      modalNameLabel: 'Name (optional)',
      modalNamePlaceholder: 'Detected automatically',
      modalCookiesLabel: 'Browser cookies',
      modalCookiesFileLabel: 'Or select a cookies.txt file (for private collections when Chrome is open)',
      modalCookiesHint: 'Leave "No cookies" for public collections. For private collections, Chrome/Edge lock their cookie database while running — use Firefox or export cookies.txt via the "Get cookies.txt LOCALLY" extension.',
      cancel: 'Cancel',
      loadBtn: 'Load',
      helpDialogTitle: 'Keyboard Shortcuts',
      scNext: 'Next video',
      scPrev: 'Previous video',
      scWheel: 'Wheel',
      scPlayPause: 'Play / Pause',
      scSpace: 'Space',
      prevPhotoAria: 'Previous photo (←)',
      nextPhotoAria: 'Next photo (→)',
      scSeek: 'Seek ±5 sec / Flip photos',
      scMute: 'Mute / Unmute',
      scAuto: 'Auto-advance',
      scRandom: 'Random video',
      scOpen: 'Open original on TikTok',
      scSidebar: 'Toggle sidebar',
      ytDlpHint: 'Update if TikTok videos stop loading',
      updateYtDlpBtn: 'Update yt-dlp',
      updatingYtDlp: 'Updating…',
      ytDlpUpdated: 'yt-dlp updated ({v})',
      ytDlpUpdateFailed: 'Failed to update yt-dlp: {err}',
      errLoadCollections: 'Failed to load collections: {err}',
      errOpenCollection: 'Failed to open collection: {err}',
      scanningCollection: 'Scanning TikTok collection… First video will appear in a few seconds.',
      emptyCollectionHint: 'No videos in this collection yet. Click Refresh or wait for loading to finish.',
      loadingListCount: 'Loading list ({n})…',
      loadedVideosCount: 'Loaded videos: {n}…',
      checkingListCount: 'Checking list: {n}…',
      loadStopped: 'Loading stopped. Total videos: {n}',
      loadDone: 'Done! Loaded videos: {n}',
      emptyListErr: 'Video list is empty. Try selecting browser cookies or cookies.txt if the collection is private.',
      loadFailedErr: 'Failed to load collection. Check the link or cookie settings.',
      videoFallbackTitle: 'Video #{n}',
      loadingVideoNum: 'Loading video #{n}…',
      buffering: 'Buffering…',
      decodeError: 'Decoding error or stream expired. Click Retry.',
      unknownError: 'Unknown error',
      endSearch: 'End of search results',
      startSearch: 'Start of search results',
      firstVideo: 'This is the first video in the collection',
      lastVideo: 'You reached the end of the collection!',
      autoNextOn: 'Auto-advance enabled',
      autoNextOff: 'Looping current video',
      jumpRangeErr: 'Enter a number from 1 to {n}',
      syncErr: 'Refresh failed: {err}',
      deleteConfirm: 'Remove collection "{title}" from the app? (It will NOT be deleted on TikTok)',
      collectionDeleted: 'Collection removed',
      deleteErr: 'Delete failed: {err}',
      playerSizeReset: 'Player size reset',
      defaultCollectionName: 'TikTok Collection',
    },
    ru: {
      sidebarAria: 'Коллекции и список видео',
      addCollectionBtn: '+ Коллекция',
      addCollectionBtnTitle: 'Вставить ссылку на коллекцию',
      collapseSidebar: 'Свернуть панель (B)',
      expandSidebar: 'Показать панель (B)',
      myCollections: 'Мои коллекции',
      noCollections: 'Нет сохранённых коллекций',
      videosInCollection: 'Видео в коллекции',
      selectCollection: 'Выберите коллекцию',
      syncCollection: 'Догрузить новые видео из TikTok',
      deleteCollection: 'Удалить коллекцию из списка',
      loadingList: 'Загрузка списка…',
      stop: 'Стоп',
      searchPlaceholder: 'Поиск по автору или тексту…',
      jumpAria: 'Перейти к номеру видео',
      goBtn: 'Идти',
      videoListAria: 'Список видео',
      helpTitle: 'Горячие клавиши (?)',
      updatesBtnTitle: 'Установка и обновления (yt-dlp, Node.js, приложение)',
      updatesDialogTitle: 'Установка и обновления',
      checkingStatus: 'Проверка…',
      installUpdateYtDlpBtn: 'Установить / Обновить',
      installUpdateNodeBtn: 'Установить / Обновить',
      checkUpdatesBtn: 'Проверить обновления',
      updateAppBtn: 'Обновить',
      installedVer: 'Установлено: {v}',
      notInstalled: 'Не установлено',
      working: 'Выполняется…',
      ytDlpUpdated: 'yt-dlp готов ({v})',
      ytDlpUpdateFailed: 'Ошибка yt-dlp: {err}',
      nodeAlreadyLatest: 'Node.js актуален ({v})',
      nodeUpdated: 'Node.js обновлён ({v}). Перезапустите программу.',
      nodeUpdateFailed: 'Ошибка Node.js: {err}',
      checkingUpdates: 'Проверка…',
      appUpToDate: 'Актуальная версия (v{v})',
      appUpdateFound: 'Доступно обновление: v{latest} (текущая v{cur})',
      appNotPublished: 'v{v} (релиз на GitHub ещё не опубликован)',
      appUpdatedRestart: 'Обновлено до v{v}! Перезапустите программу.',
      appUpdateFailed: 'Ошибка обновления: {err}',
      welcomeDesc: 'Смотрите огромные коллекции TikTok без зависаний и сброса прокрутки. Программа держит в памяти только текущее видео, а список загружает в фоне и сохраняет локально.',
      quickUrlPlaceholder: 'Вставьте ссылку на коллекцию: https://www.tiktok.com/@user/collection/...',
      cookiesLabelPrivate: 'Cookies браузера (для приватных коллекций):',
      cookiesNone: 'Без cookies (публичная)',
      loadCollectionBtn: 'Загрузить коллекцию',
      welcomeHint: 'Поддерживаются ссылки на коллекции, профили пользователей, короткие ссылки vm.tiktok.com и списки ссылок.',
      resizeHandleTitle: 'Потяните, чтобы увеличить или уменьшить плеер (двойной клик — сброс)',
      resizeHandleAria: 'Изменить размер окна плеера',
      loadingVideo: 'Загрузка видео…',
      videoErrorTitle: 'Не удалось воспроизвести это видео',
      retry: 'Повторить',
      openInTikTok: 'Открыть в TikTok',
      nextDown: 'Дальше ↓',
      playPauseTitle: 'Пауза / Воспроизвести (Пробел)',
      seekAria: 'Позиция воспроизведения',
      muteTitle: 'Звук (M)',
      volumeAria: 'Громкость',
      navAria: 'Навигация и настройки',
      prevVideoTitle: 'Предыдущее видео (↑ / W / Колёсико вверх)',
      nextVideoTitle: 'Следующее видео (↓ / S / Колёсико вниз)',
      autoNextTitle: 'Автопереход к следующему видео (A)',
      railAuto: 'Авто',
      speedTitle: 'Скорость воспроизведения',
      railSpeed: 'Скор.',
      randomTitle: 'Случайное видео (R)',
      railRandom: 'Рандом',
      commentsBtnTitle: 'Комментарии (C)',
      railComments: 'Комм.',
      commentsTitle: 'Комментарии',
      loadMoreComments: 'Загрузить ещё',
      loadingComments: 'Загрузка комментариев…',
      noComments: 'Комментариев пока нет или они скрыты.',
      commentsErr: 'Не удалось загрузить комментарии: {err}',
      pinnedBadge: 'Закреплено',
      repliesCount: 'Ответов: {n}',
      scComments: 'Комментарии',
      openOriginalTitle: 'Открыть оригинал в TikTok (O)',
      modalAddTitle: 'Добавить коллекцию TikTok',
      tabLink: 'Ссылка',
      tabImport: 'Импорт JSON / TXT',
      tabCapture: 'Репосты и Сохранённые',
      importDesc: 'Загрузите официальный экспорт данных TikTok (Настройки → Аккаунт → Скачать ваши данные → JSON), чтобы сразу добавить все Сохранённые видео, Лайки или Репосты — либо выберите любой .txt файл со ссылками.',
      importFileLabel: 'Выберите user_data_tiktok.json или .txt файл',
      importSelectedBtn: 'Импортировать выбранное',
      importFoundSummary: 'Найдены списки в файле:',
      importNoVideos: 'В этом файле не найдено ссылок на видео TikTok.',
      importSuccess: 'Импортировано видео: {n} (коллекций: {c})!',
      captureDesc: 'TikTok защищает вкладки «Репосты» и «Избранное» браузерной подписью. Запустите этот помощник на вкладке tiktok.com — он соберёт видео при прокрутке и отправит их прямо в программу:',
      captureStep1: 'Откройте свою вкладку «Репосты» или «Избранное» (Сохранённые) на сайте tiktok.com в браузере.',
      captureStep2: 'Нажмите F12 → Console, вставьте скопированный скрипт и нажмите Enter (в Chrome сначала введите «allow pasting», если попросит).',
      captureStep3: 'Прокрутите список вниз и нажмите «Send to App» на плавающей панели — список сразу появится здесь!',
      copyCaptureScriptBtn: 'Скопировать скрипт-сборщик',
      refreshCollectionsBtn: 'Обновить коллекции',
      scriptCopied: 'Скрипт скопирован! Вставьте его в Console (F12) на tiktok.com.',
      collectionsRefreshed: 'Список коллекций обновлён',
      catSaved: 'Сохранённые видео (Избранное)',
      catLiked: 'Понравившиеся видео',
      catReposts: 'Репосты',
      catShared: 'Отправленные видео',
      catHistory: 'История просмотров',
      catTxtList: 'Импортированные ссылки',
      close: 'Закрыть',
      modalUrlLabel: 'Ссылка на коллекцию, профиль или список ссылок (по одной на строку)',
      modalNameLabel: 'Название (необязательно)',
      modalNamePlaceholder: 'Определится автоматически',
      modalCookiesLabel: 'Cookies браузера',
      modalCookiesFileLabel: 'Или выберите файл cookies.txt (для приватных коллекций, если Chrome открыт)',
      modalCookiesHint: 'Если коллекция публичная — оставьте «Без cookies». Для приватной коллекции Chrome/Edge блокируют свою базу cookies, пока открыты — используйте Firefox или экспортируйте cookies.txt расширением Get cookies.txt LOCALLY.',
      cancel: 'Отмена',
      loadBtn: 'Загрузить',
      helpDialogTitle: 'Горячие клавиши',
      scNext: 'Следующее видео',
      scPrev: 'Предыдущее видео',
      scWheel: 'Колёсико',
      scPlayPause: 'Пауза / Воспроизвести',
      scSpace: 'Пробел',
      prevPhotoAria: 'Предыдущее фото (←)',
      nextPhotoAria: 'Следующее фото (→)',
      scSeek: 'Перемотка ±5 сек / Листать фото',
      scMute: 'Выключить / включить звук',
      scAuto: 'Автопереход',
      scRandom: 'Случайное видео',
      scOpen: 'Открыть оригинал в TikTok',
      scSidebar: 'Свернуть / показать панель',
      ytDlpHint: 'Обновите, если видео TikTok перестали открываться',
      updateYtDlpBtn: 'Обновить yt-dlp',
      updatingYtDlp: 'Обновление…',
      ytDlpUpdated: 'yt-dlp обновлён ({v})',
      ytDlpUpdateFailed: 'Ошибка обновления yt-dlp: {err}',
      errLoadCollections: 'Ошибка загрузки коллекций: {err}',
      errOpenCollection: 'Не удалось открыть коллекцию: {err}',
      scanningCollection: 'Сканируем коллекцию TikTok… Первое видео появится через несколько секунд.',
      emptyCollectionHint: 'В коллекции пока нет видео. Нажмите «Обновить» или подождите окончания загрузки.',
      loadingListCount: 'Загрузка списка ({n})…',
      loadedVideosCount: 'Загружено видео: {n}…',
      checkingListCount: 'Проверка списка: {n}…',
      loadStopped: 'Загрузка остановлена. Всего видео: {n}',
      loadDone: 'Готово! Загружено видео: {n}',
      emptyListErr: 'Список видео пуст. Попробуйте выбрать Cookies браузера или cookies.txt, если коллекция приватная.',
      loadFailedErr: 'Не удалось загрузить коллекцию. Проверьте ссылку или настройки Cookies.',
      videoFallbackTitle: 'Видео #{n}',
      loadingVideoNum: 'Загрузка видео #{n}…',
      buffering: 'Буферизация…',
      decodeError: 'Ошибка декодирования или поток истёк. Нажмите «Повторить».',
      unknownError: 'Неизвестная ошибка',
      endSearch: 'Конец результатов поиска',
      startSearch: 'Начало результатов поиска',
      firstVideo: 'Это первое видео в коллекции',
      lastVideo: 'Вы дошли до конца коллекции!',
      autoNextOn: 'Автопереход включён',
      autoNextOff: 'Повтор текущего видео',
      jumpRangeErr: 'Введите число от 1 до {n}',
      syncErr: 'Ошибка обновления: {err}',
      deleteConfirm: 'Удалить коллекцию «{title}» из программы? (В TikTok она не изменится)',
      collectionDeleted: 'Коллекция удалена',
      deleteErr: 'Ошибка удаления: {err}',
      playerSizeReset: 'Размер плеера сброшен',
      defaultCollectionName: 'Коллекция TikTok',
    },
  };

  let currentLang = localStorage.getItem('tt_lang') === 'ru' ? 'ru' : 'en';

  function t(key, vars = null) {
    const dict = I18N[currentLang] || I18N.en;
    let str = dict[key] ?? I18N.en[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v));
      }
    }
    return str;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'ru' ? 'ru' : 'en';
    localStorage.setItem('tt_lang', currentLang);
    document.documentElement.lang = currentLang;

    for (const node of document.querySelectorAll('[data-i18n]')) {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = t(key);
    }
    for (const node of document.querySelectorAll('[data-i18n-placeholder]')) {
      const key = node.getAttribute('data-i18n-placeholder');
      if (key) node.setAttribute('placeholder', t(key));
    }
    for (const node of document.querySelectorAll('[data-i18n-title]')) {
      const key = node.getAttribute('data-i18n-title');
      if (key) node.setAttribute('title', t(key));
    }
    for (const node of document.querySelectorAll('[data-i18n-aria]')) {
      const key = node.getAttribute('data-i18n-aria');
      if (key) node.setAttribute('aria-label', t(key));
    }
    for (const btn of document.querySelectorAll('#langSwitcher .lang-btn')) {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  // -------------------------------------------------------------------------
  // Fallback for <dialog closedby="any"> when browser lacks native support
  // -------------------------------------------------------------------------
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  // -------------------------------------------------------------------------
  // DOM References
  // -------------------------------------------------------------------------
  const el = {
    appShell: document.getElementById('appShell'),
    sidebar: document.getElementById('sidebar'),
    toggleSidebarBtn: document.getElementById('toggleSidebarBtn'),
    expandSidebarBtn: document.getElementById('expandSidebarBtn'),
    openAddModalBtn: document.getElementById('openAddModalBtn'),
    collectionsCountBadge: document.getElementById('collectionsCountBadge'),
    collectionsList: document.getElementById('collectionsList'),
    activeCollectionTitle: document.getElementById('activeCollectionTitle'),
    activeCollectionActions: document.getElementById('activeCollectionActions'),
    syncCollectionBtn: document.getElementById('syncCollectionBtn'),
    deleteCollectionBtn: document.getElementById('deleteCollectionBtn'),
    loadBanner: document.getElementById('loadBanner'),
    loadBannerText: document.getElementById('loadBannerText'),
    stopLoadBtn: document.getElementById('stopLoadBtn'),
    searchInput: document.getElementById('searchInput'),
    jumpInput: document.getElementById('jumpInput'),
    jumpBtn: document.getElementById('jumpBtn'),
    virtualList: document.getElementById('virtualList'),
    virtualSpacer: document.getElementById('virtualSpacer'),
    virtualViewport: document.getElementById('virtualViewport'),

    stage: document.getElementById('stage'),
    positionPill: document.getElementById('positionPill'),
    positionCurrent: document.getElementById('positionCurrent'),
    positionTotal: document.getElementById('positionTotal'),
    helpBtn: document.getElementById('helpBtn'),
    updatesBtn: document.getElementById('updatesBtn'),
    updatesDialog: document.getElementById('updatesDialog'),
    installUpdateYtDlpBtn: document.getElementById('installUpdateYtDlpBtn'),
    installUpdateNodeBtn: document.getElementById('installUpdateNodeBtn'),
    checkAppUpdateBtn: document.getElementById('checkAppUpdateBtn'),
    applyAppUpdateBtn: document.getElementById('applyAppUpdateBtn'),
    ytDlpStatusText: document.getElementById('ytDlpStatusText'),
    nodeStatusText: document.getElementById('nodeStatusText'),
    appUpdateStatusText: document.getElementById('appUpdateStatusText'),
    welcomeState: document.getElementById('welcomeState'),
    quickAddForm: document.getElementById('quickAddForm'),
    quickUrlInput: document.getElementById('quickUrlInput'),
    quickCookiesSelect: document.getElementById('quickCookiesSelect'),

    playerArea: document.getElementById('playerArea'),
    videoFrameWrap: document.getElementById('videoFrameWrap'),
    playerResizeHandle: document.getElementById('playerResizeHandle'),
    videoFrame: document.getElementById('videoFrame'),
    ambientBg: document.getElementById('ambientBg'),
    videoPlayer: document.getElementById('videoPlayer'),
    photoCarousel: document.getElementById('photoCarousel'),
    photoSlideImg: document.getElementById('photoSlideImg'),
    photoAudio: document.getElementById('photoAudio'),
    photoCounter: document.getElementById('photoCounter'),
    photoPrevBtn: document.getElementById('photoPrevBtn'),
    photoNextBtn: document.getElementById('photoNextBtn'),
    photoDots: document.getElementById('photoDots'),
    playerControls: document.querySelector('.player-controls'),
    centerIndicator: document.getElementById('centerIndicator'),
    videoLoading: document.getElementById('videoLoading'),
    videoLoadingText: document.getElementById('videoLoadingText'),
    videoError: document.getElementById('videoError'),
    videoErrorDetail: document.getElementById('videoErrorDetail'),
    retryVideoBtn: document.getElementById('retryVideoBtn'),
    errorOpenOriginal: document.getElementById('errorOpenOriginal'),
    errorNextBtn: document.getElementById('errorNextBtn'),

    videoAuthor: document.getElementById('videoAuthor'),
    videoStats: document.getElementById('videoStats'),
    videoCaption: document.getElementById('videoCaption'),
    playPauseBtn: document.getElementById('playPauseBtn'),
    playIcon: document.getElementById('playIcon'),
    pauseIcon: document.getElementById('pauseIcon'),
    timeCurrent: document.getElementById('timeCurrent'),
    timeDuration: document.getElementById('timeDuration'),
    seekSlider: document.getElementById('seekSlider'),
    muteBtn: document.getElementById('muteBtn'),
    volHighIcon: document.getElementById('volHighIcon'),
    volMuteIcon: document.getElementById('volMuteIcon'),
    volumeSlider: document.getElementById('volumeSlider'),

    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    autoNextBtn: document.getElementById('autoNextBtn'),
    speedBtn: document.getElementById('speedBtn'),
    speedBtnText: document.getElementById('speedBtnText'),
    randomBtn: document.getElementById('randomBtn'),
    commentsBtn: document.getElementById('commentsBtn'),
    commentsDrawer: document.getElementById('commentsDrawer'),
    commentsCountBadge: document.getElementById('commentsCountBadge'),
    closeCommentsBtn: document.getElementById('closeCommentsBtn'),
    commentsList: document.getElementById('commentsList'),
    commentsFooter: document.getElementById('commentsFooter'),
    loadMoreCommentsBtn: document.getElementById('loadMoreCommentsBtn'),
    openTikTokBtn: document.getElementById('openTikTokBtn'),

    addCollectionDialog: document.getElementById('addCollectionDialog'),
    addModalTabs: document.getElementById('addModalTabs'),
    modalAddForm: document.getElementById('modalAddForm'),
    modalUrlInput: document.getElementById('modalUrlInput'),
    modalTitleInput: document.getElementById('modalTitleInput'),
    modalCookiesSelect: document.getElementById('modalCookiesSelect'),
    modalCookiesFile: document.getElementById('modalCookiesFile'),
    cancelAddModalBtn: document.getElementById('cancelAddModalBtn'),
    importFileInput: document.getElementById('importFileInput'),
    importPreviewBox: document.getElementById('importPreviewBox'),
    importPreviewSummary: document.getElementById('importPreviewSummary'),
    importCategoriesList: document.getElementById('importCategoriesList'),
    cancelImportBtn: document.getElementById('cancelImportBtn'),
    runImportBtn: document.getElementById('runImportBtn'),
    copyCaptureScriptBtn: document.getElementById('copyCaptureScriptBtn'),
    refreshAfterCaptureBtn: document.getElementById('refreshAfterCaptureBtn'),

    helpDialog: document.getElementById('helpDialog'),
    imageLightboxDialog: document.getElementById('imageLightboxDialog'),
    lightboxImg: document.getElementById('lightboxImg'),
    langSwitcher: document.getElementById('langSwitcher'),
    toast: document.getElementById('toast'),
  };

  // -------------------------------------------------------------------------
  // App State
  // -------------------------------------------------------------------------
  const ROW_HEIGHT = 64; // 60px row + 4px margin
  const SPEEDS = [1, 1.25, 1.5, 2, 0.75];

  const state = {
    collections: [],
    activeCollection: null,
    filteredIndices: [], // array of original video indices matching search
    currentIndex: -1,    // original index inside activeCollection.videos
    activeJobId: null,
    eventSource: null,
    loadRequestId: 0,
    autoNext: localStorage.getItem('tt_autoNext') === '1',
    speedIdx: 0,
    volume: Number(localStorage.getItem('tt_volume') ?? 0.85),
    muted: localStorage.getItem('tt_muted') === '1',
    wheelLockedUntil: 0,
    isSeeking: false,
    mediaMode: 'video', // 'video' | 'photo'
    photoImages: [],
    photoIndex: 0,
    commentsOpen: false,
    commentsLoadedForKey: null,
    commentsCursor: 0,
    commentsHasMore: false,
    commentsReqId: 0,
  };

  // Apply saved audio & auto-next settings
  el.videoPlayer.volume = Number.isFinite(state.volume) ? state.volume : 0.85;
  el.videoPlayer.muted = state.muted;
  el.volumeSlider.value = String(el.videoPlayer.volume);
  updateMuteIcons();
  updateAutoNextUI();

  // -------------------------------------------------------------------------
  // Utilities
  // -------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg, durationMs = 3000) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.toast.hidden = true; }, durationMs);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem < 10 ? '0' : ''}${rem}`;
  }

  function formatCount(num) {
    if (!Number.isFinite(num)) return '';
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(num);
  }

  function flashCenter(symbol) {
    el.centerIndicator.textContent = symbol;
    el.centerIndicator.classList.add('show');
    clearTimeout(flashCenter._t);
    flashCenter._t = setTimeout(() => {
      el.centerIndicator.classList.remove('show');
    }, 380);
  }

  function updateMuteIcons() {
    const muted = el.videoPlayer.muted || el.videoPlayer.volume === 0;
    el.volHighIcon.hidden = muted;
    el.volMuteIcon.hidden = !muted;
  }

  function updatePlayIcons() {
    const activeMedia = state.mediaMode === 'photo' ? el.photoAudio : el.videoPlayer;
    const paused = activeMedia ? activeMedia.paused : true;
    el.playIcon.hidden = !paused;
    el.pauseIcon.hidden = paused;
  }

  function updateAutoNextUI() {
    el.autoNextBtn.setAttribute('aria-pressed', state.autoNext ? 'true' : 'false');
    el.videoPlayer.loop = !state.autoNext;
  }

  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    return data;
  }

  // -------------------------------------------------------------------------
  // Collections List & Loading
  // -------------------------------------------------------------------------
  async function loadCollectionsList({ autoSelect = false } = {}) {
    try {
      const data = await apiFetch('/api/collections');
      state.collections = data.collections || [];
      renderCollectionsList();

      if (autoSelect && !state.activeCollection && state.collections.length > 0) {
        await selectCollection(state.collections[0].id);
      }
    } catch (err) {
      showToast(t('errLoadCollections', { err: err.message }));
    }
  }

  function renderCollectionsList() {
    el.collectionsCountBadge.textContent = String(state.collections.length);
    el.collectionsList.innerHTML = '';

    if (state.collections.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-mini';
      empty.textContent = t('noCollections');
      el.collectionsList.appendChild(empty);
      return;
    }

    for (const c of state.collections) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'collection-chip' + (state.activeCollection?.id === c.id ? ' active' : '');
      btn.dataset.id = c.id;

      const name = document.createElement('span');
      name.className = 'collection-chip-name';
      name.textContent = c.title || t('defaultCollectionName');
      name.title = c.title || c.url;

      const meta = document.createElement('span');
      meta.className = 'collection-chip-meta';
      const pos = c.videoCount > 0 ? `${Math.min((c.lastIndex || 0) + 1, c.videoCount)}/${c.videoCount}` : '0';
      meta.textContent = pos;

      btn.append(name, meta);
      btn.addEventListener('click', () => selectCollection(c.id));
      el.collectionsList.appendChild(btn);
    }
  }

  async function addCollection(url, cookiesBrowser, title = '', cookiesText = null) {
    try {
      const data = await apiFetch('/api/collections', {
        method: 'POST',
        body: JSON.stringify({ url, cookiesBrowser, title, cookiesText }),
      });

      await loadCollectionsList();
      state.activeCollection = data.collection;
      state.currentIndex = -1;
      el.searchInput.value = '';
      rebuildFilteredList();
      updateCollectionHeader();
      renderCollectionsList();

      if (data.jobId) {
        subscribeToJob(data.jobId, data.collection.id);
      }

      if (data.collection.videos.length > 0) {
        const startIdx = Math.min(data.collection.lastIndex || 0, data.collection.videos.length - 1);
        await playVideoAt(startIdx);
      } else {
        releaseCurrentVideo();
        el.positionPill.hidden = false;
        el.positionCurrent.textContent = '0';
        el.positionTotal.textContent = '0';
        showStageLoading(t('scanningCollection'));
      }
    } catch (err) {
      showToast(err.message, 4500);
    }
  }

  async function selectCollection(collectionId) {
    closeEventSource();
    try {
      const data = await apiFetch(`/api/collections/${encodeURIComponent(collectionId)}`);
      state.activeCollection = data.collection;
      state.currentIndex = -1;
      el.searchInput.value = '';
      rebuildFilteredList();
      updateCollectionHeader();
      renderCollectionsList();

      if (data.loadingJobId) {
        subscribeToJob(data.loadingJobId, data.collection.id);
      } else {
        el.loadBanner.hidden = true;
      }

      if (data.collection.videos.length > 0) {
        const resumeIdx = Math.min(data.collection.lastIndex || 0, data.collection.videos.length - 1);
        await playVideoAt(resumeIdx);
      } else {
        el.welcomeState.hidden = true;
        el.playerArea.hidden = false;
        el.positionPill.hidden = false;
        el.positionCurrent.textContent = '0';
        el.positionTotal.textContent = '0';
        showStageLoading(t('emptyCollectionHint'));
      }
    } catch (err) {
      showToast(t('errOpenCollection', { err: err.message }));
    }
  }

  function updateCollectionHeader() {
    const col = state.activeCollection;
    if (!col) {
      el.activeCollectionTitle.textContent = t('selectCollection');
      el.activeCollectionActions.hidden = true;
      el.positionPill.hidden = true;
      el.welcomeState.hidden = false;
      el.playerArea.hidden = true;
      return;
    }
    el.activeCollectionTitle.textContent = col.title || t('defaultCollectionName');
    el.activeCollectionTitle.title = col.url || col.title;
    el.activeCollectionActions.hidden = false;
    el.positionTotal.textContent = String(col.videos.length);
  }

  // -------------------------------------------------------------------------
  // SSE Streaming Job Subscription
  // -------------------------------------------------------------------------
  function closeEventSource() {
    if (state.eventSource) {
      state.eventSource.close();
      state.eventSource = null;
    }
    state.activeJobId = null;
  }

  function subscribeToJob(jobId, collectionId) {
    closeEventSource();
    state.activeJobId = jobId;
    el.loadBanner.hidden = false;
    el.loadBannerText.textContent = t('loadingListCount', { n: state.activeCollection?.videos.length || 0 });

    const es = new EventSource(`/api/jobs/${encodeURIComponent(jobId)}/events`);
    state.eventSource = es;

    es.addEventListener('item', (ev) => {
      if (!state.activeCollection || state.activeCollection.id !== collectionId) return;
      const payload = JSON.parse(ev.data);
      if (payload.title) {
        state.activeCollection.title = payload.title;
        el.activeCollectionTitle.textContent = payload.title;
      }

      // Avoid duplicates if already present
      if (!state.activeCollection.videos.some((v) => v.id === payload.video.id)) {
        state.activeCollection.videos.push(payload.video);
      }

      const total = state.activeCollection.videos.length;
      el.loadBannerText.textContent = t('loadedVideosCount', { n: total });
      el.positionTotal.textContent = String(total);

      // Update summary badge in sidebar
      const summary = state.collections.find((c) => c.id === collectionId);
      if (summary) {
        summary.videoCount = total;
        if (payload.title) summary.title = payload.title;
      }

      rebuildFilteredList({ keepScroll: true });

      // Start playing the very first video as soon as it arrives!
      if (state.currentIndex === -1 && total >= 1) {
        playVideoAt(0);
      }
    });

    es.addEventListener('progress', (ev) => {
      if (!state.activeCollection || state.activeCollection.id !== collectionId) return;
      const payload = JSON.parse(ev.data);
      el.loadBannerText.textContent = t('checkingListCount', { n: payload.scanned || payload.total });
    });

    es.addEventListener('done', (ev) => {
      const payload = JSON.parse(ev.data);
      el.loadBanner.hidden = true;
      closeEventSource();
      loadCollectionsList();
      if (payload.cancelled) {
        showToast(t('loadStopped', { n: payload.total || 0 }));
      } else {
        showToast(t('loadDone', { n: payload.total || 0 }));
      }
      if (state.activeCollection && state.activeCollection.videos.length === 0) {
        showVideoError(t('emptyListErr'));
      }
    });

    es.addEventListener('error', (ev) => {
      let msg = t('loadFailedErr');
      if (ev.data) {
        try {
          const parsed = JSON.parse(ev.data);
          if (parsed.message) msg = parsed.message;
        } catch {}
      }
      el.loadBanner.hidden = true;
      closeEventSource();
      showToast(msg, 6000);
      if (state.activeCollection && state.activeCollection.videos.length === 0) {
        showVideoError(msg);
      }
    });
  }

  // -------------------------------------------------------------------------
  // True Virtualized Sidebar List (handles 10,000+ videos with ~20 DOM nodes)
  // -------------------------------------------------------------------------
  function rebuildFilteredList({ keepScroll = false } = {}) {
    const col = state.activeCollection;
    if (!col) {
      state.filteredIndices = [];
      renderVirtualRows();
      return;
    }

    const q = el.searchInput.value.trim().toLowerCase();
    if (!q) {
      state.filteredIndices = col.videos.map((_, i) => i);
    } else {
      const result = [];
      for (let i = 0; i < col.videos.length; i++) {
        const v = col.videos[i];
        if (
          (v.title && v.title.toLowerCase().includes(q)) ||
          (v.description && v.description.toLowerCase().includes(q)) ||
          (v.author && v.author.toLowerCase().includes(q)) ||
          (v.authorName && v.authorName.toLowerCase().includes(q)) ||
          String(i + 1) === q
        ) {
          result.push(i);
        }
      }
      state.filteredIndices = result;
    }

    el.virtualSpacer.style.height = `${state.filteredIndices.length * ROW_HEIGHT + 8}px`;
    if (!keepScroll) {
      el.virtualList.scrollTop = 0;
    }
    renderVirtualRows();
  }

  function renderVirtualRows() {
    const col = state.activeCollection;
    const total = state.filteredIndices.length;
    if (!col || total === 0) {
      el.virtualViewport.innerHTML = '';
      el.virtualSpacer.style.height = '0px';
      return;
    }

    const scrollTop = el.virtualList.scrollTop;
    const viewHeight = el.virtualList.clientHeight || 500;
    const buffer = 5;
    const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - buffer);
    const end = Math.min(total, Math.ceil((scrollTop + viewHeight) / ROW_HEIGHT) + buffer);

    el.virtualViewport.style.transform = `translateY(${start * ROW_HEIGHT}px)`;

    const frag = document.createDocumentFragment();
    for (let pos = start; pos < end; pos++) {
      const origIdx = state.filteredIndices[pos];
      const v = col.videos[origIdx];

      const row = document.createElement('div');
      row.className = 'video-row' + (origIdx === state.currentIndex ? ' active' : '');
      row.dataset.index = String(origIdx);

      const num = document.createElement('span');
      num.className = 'video-row-num';
      num.textContent = String(origIdx + 1);

      const thumb = document.createElement('img');
      thumb.className = 'video-row-thumb';
      thumb.loading = 'lazy';
      thumb.decoding = 'async';
      thumb.alt = '';
      if (v.thumbnail) {
        thumb.src = `/api/thumb?url=${encodeURIComponent(v.thumbnail)}`;
      }

      const info = document.createElement('div');
      info.className = 'video-row-info';

      const title = document.createElement('div');
      title.className = 'video-row-title';
      title.textContent = v.title || v.description || t('videoFallbackTitle', { n: origIdx + 1 });

      const sub = document.createElement('div');
      sub.className = 'video-row-sub';
      const parts = [];
      if (v.author) parts.push('@' + v.author);
      if (v.duration) parts.push(formatTime(v.duration));
      sub.textContent = parts.join(' • ') || v.id;

      info.append(title, sub);
      row.append(num, thumb, info);
      frag.appendChild(row);
    }

    el.virtualViewport.innerHTML = '';
    el.virtualViewport.appendChild(frag);
  }

  function scrollActiveRowIntoView() {
    if (state.currentIndex < 0) return;
    const pos = state.filteredIndices.indexOf(state.currentIndex);
    if (pos === -1) return;
    const top = pos * ROW_HEIGHT;
    const viewHeight = el.virtualList.clientHeight || 500;
    const curScroll = el.virtualList.scrollTop;
    if (top < curScroll || top + ROW_HEIGHT > curScroll + viewHeight) {
      el.virtualList.scrollTop = Math.max(0, top - viewHeight / 2 + ROW_HEIGHT / 2);
    }
    renderVirtualRows();
  }

  el.virtualList.addEventListener('scroll', () => {
    renderVirtualRows();
  }, { passive: true });

  el.virtualViewport.addEventListener('click', (e) => {
    const row = e.target.closest('.video-row');
    if (!row) return;
    const idx = Number(row.dataset.index);
    if (Number.isInteger(idx)) {
      playVideoAt(idx);
    }
  });

  // -------------------------------------------------------------------------
  // Zero-Lag Single-Video Player Core
  // -------------------------------------------------------------------------
  function releaseCurrentVideo() {
    // Immediately abort any active network stream & release hardware decoder memory
    el.videoPlayer.pause();
    el.videoPlayer.removeAttribute('src');
    el.videoPlayer.load();
    el.videoPlayer.hidden = false;

    // Also release photo carousel & background audio if active
    state.mediaMode = 'video';
    state.photoImages = [];
    state.photoIndex = 0;
    if (el.photoCarousel) el.photoCarousel.hidden = true;
    if (el.photoSlideImg) el.photoSlideImg.removeAttribute('src');
    if (el.photoAudio) {
      el.photoAudio.pause();
      el.photoAudio.removeAttribute('src');
      el.photoAudio.load();
    }
    if (el.playerControls) el.playerControls.hidden = false;

    el.seekSlider.value = '0';
    el.timeCurrent.textContent = '0:00';
    el.timeDuration.textContent = '0:00';
  }

  function showPhotoSlide(index) {
    const imgs = state.photoImages;
    if (!imgs.length) return;
    const clamped = ((index % imgs.length) + imgs.length) % imgs.length;
    state.photoIndex = clamped;
    const url = imgs[clamped];
    el.photoSlideImg.src = url;
    el.ambientBg.src = url;
    el.ambientBg.classList.add('visible');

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
        dot.className = 'photo-dot' + (i === clamped ? ' active' : '');
        dot.setAttribute('aria-label', `${i + 1} / ${imgs.length}`);
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          showPhotoSlide(i);
        });
        el.photoDots.appendChild(dot);
      }
    }
  }

  function stepPhoto(delta) {
    if (state.mediaMode !== 'photo' || state.photoImages.length < 2) return;
    showPhotoSlide(state.photoIndex + delta);
  }

  function showStageLoading(text) {
    el.welcomeState.hidden = true;
    el.playerArea.hidden = false;
    el.videoError.hidden = true;
    el.videoLoading.hidden = false;
    el.videoLoadingText.textContent = text;
  }

  function showVideoError(detail, webpageUrl = '#') {
    el.videoLoading.hidden = true;
    el.videoError.hidden = false;
    el.videoErrorDetail.textContent = detail || t('unknownError');
    el.errorOpenOriginal.href = webpageUrl || '#';
  }

  function updateVideoMetaUI(video) {
    const handle = video.author ? `@${video.author}` : (video.authorName || 'TikTok');
    el.videoAuthor.textContent = handle;
    el.videoAuthor.href = video.url || '#';
    el.openTikTokBtn.href = video.url || '#';
    el.errorOpenOriginal.href = video.url || '#';

    const stats = [];
    if (video.likeCount != null) stats.push(`♥ ${formatCount(video.likeCount)}`);
    if (video.viewCount != null) stats.push(`👁 ${formatCount(video.viewCount)}`);
    el.videoStats.textContent = stats.join('  ');

    el.videoCaption.textContent = video.description || video.title || '';
    el.videoCaption.classList.remove('expanded');

    if (video.thumbnail) {
      const thumbUrl = `/api/thumb?url=${encodeURIComponent(video.thumbnail)}`;
      el.ambientBg.src = thumbUrl;
      el.ambientBg.classList.add('visible');
    } else {
      el.ambientBg.classList.remove('visible');
    }
  }

  async function playVideoAt(index, direction = 0) {
    const col = state.activeCollection;
    if (!col || index < 0 || index >= col.videos.length) return;

    const reqId = ++state.loadRequestId;
    state.currentIndex = index;

    el.welcomeState.hidden = true;
    el.playerArea.hidden = false;
    el.positionPill.hidden = false;
    el.positionCurrent.textContent = String(index + 1);
    el.positionTotal.textContent = String(col.videos.length);

    // Update summary counter in sidebar
    const summary = state.collections.find((c) => c.id === col.id);
    if (summary) {
      summary.lastIndex = index;
      const chipMeta = el.collectionsList.querySelector(`.collection-chip[data-id="${col.id}"] .collection-chip-meta`);
      if (chipMeta) chipMeta.textContent = `${index + 1}/${col.videos.length}`;
    }

    // Subtle vertical slide feedback
    el.videoFrame.classList.remove('slide-next', 'slide-prev');
    if (direction !== 0) {
      void el.videoFrame.offsetWidth;
      el.videoFrame.classList.add(direction > 0 ? 'slide-next' : 'slide-prev');
    }

    scrollActiveRowIntoView();
    releaseCurrentVideo();

    const video = col.videos[index];
    updateVideoMetaUI(video);
    showStageLoading(t('loadingVideoNum', { n: index + 1 }));

    // Only load comments automatically if the comments panel is currently open
    if (state.commentsOpen) {
      loadComments({ append: false });
    } else {
      state.commentsLoadedForKey = null;
    }

    try {
      const data = await apiFetch(`/api/collections/${encodeURIComponent(col.id)}/video/${index}`);
      if (reqId !== state.loadRequestId) return; // User already scrolled to another video

      if (data.meta) {
        Object.assign(video, {
          title: data.meta.title || video.title,
          description: data.meta.description || video.description,
          author: data.meta.author || video.author,
          authorName: data.meta.authorName || video.authorName,
          duration: data.meta.duration || video.duration,
          thumbnail: data.meta.thumbnail || video.thumbnail,
          likeCount: data.meta.likeCount ?? video.likeCount,
          viewCount: data.meta.viewCount ?? video.viewCount,
        });
        updateVideoMetaUI(video);
        renderVirtualRows();
      }

      if (data.type === 'photo' && Array.isArray(data.images) && data.images.length > 0) {
        state.mediaMode = 'photo';
        state.photoImages = data.images;
        state.photoIndex = 0;
        el.videoPlayer.hidden = true;
        el.photoCarousel.hidden = false;
        el.videoLoading.hidden = true;
        el.videoError.hidden = true;
        if (el.playerControls) el.playerControls.hidden = !data.audioUrl;
        showPhotoSlide(0);

        if (data.audioUrl && el.photoAudio) {
          el.photoAudio.volume = el.videoPlayer.volume;
          el.photoAudio.muted = el.videoPlayer.muted;
          el.photoAudio.src = data.audioUrl;
          el.photoAudio.play().catch(() => {});
        }
        return;
      }

      el.videoPlayer.src = data.streamUrl;
      el.videoPlayer.playbackRate = SPEEDS[state.speedIdx];
      el.videoPlayer.loop = !state.autoNext;

      const playPromise = el.videoPlayer.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may require interaction on first open; keep video ready
          el.videoLoading.hidden = true;
          updatePlayIcons();
        });
      }
    } catch (err) {
      if (reqId !== state.loadRequestId) return;
      showVideoError(err.message, video.url);
    }
  }

  function stepVideo(delta) {
    const col = state.activeCollection;
    if (!col || col.videos.length === 0) return;

    // If search filter is active, navigate within filtered results
    if (el.searchInput.value.trim()) {
      const curPos = state.filteredIndices.indexOf(state.currentIndex);
      const nextPos = curPos === -1 ? 0 : curPos + delta;
      if (nextPos >= 0 && nextPos < state.filteredIndices.length) {
        playVideoAt(state.filteredIndices[nextPos], delta);
      } else {
        showToast(delta > 0 ? t('endSearch') : t('startSearch'), 1400);
      }
      return;
    }

    const nextIdx = state.currentIndex + delta;
    if (nextIdx >= 0 && nextIdx < col.videos.length) {
      playVideoAt(nextIdx, delta);
    } else if (nextIdx < 0) {
      showToast(t('firstVideo'), 1400);
    } else {
      showToast(t('lastVideo'), 1800);
    }
  }

  // -------------------------------------------------------------------------
  // Video Element Events
  // -------------------------------------------------------------------------
  el.videoPlayer.addEventListener('canplay', () => {
    el.videoLoading.hidden = true;
    el.videoError.hidden = true;
    updatePlayIcons();
  });

  el.videoPlayer.addEventListener('waiting', () => {
    if (el.videoPlayer.src) {
      el.videoLoading.hidden = false;
      el.videoLoadingText.textContent = t('buffering');
    }
  });

  el.videoPlayer.addEventListener('playing', () => {
    el.videoLoading.hidden = true;
    el.videoError.hidden = true;
    updatePlayIcons();
  });

  el.videoPlayer.addEventListener('pause', updatePlayIcons);

  el.videoPlayer.addEventListener('ended', () => {
    if (state.autoNext) {
      stepVideo(1);
    }
  });

  el.videoPlayer.addEventListener('error', () => {
    if (!el.videoPlayer.getAttribute('src')) return;
    const video = state.activeCollection?.videos[state.currentIndex];
    showVideoError(t('decodeError'), video?.url);
  });

  el.videoPlayer.addEventListener('loadedmetadata', () => {
    el.timeDuration.textContent = formatTime(el.videoPlayer.duration);
  });

  el.videoPlayer.addEventListener('timeupdate', () => {
    if (state.isSeeking || state.mediaMode !== 'video') return;
    const dur = el.videoPlayer.duration;
    const cur = el.videoPlayer.currentTime;
    el.timeCurrent.textContent = formatTime(cur);
    if (Number.isFinite(dur) && dur > 0) {
      el.seekSlider.value = String(Math.round((cur / dur) * 1000));
    }
  });

  if (el.photoAudio) {
    el.photoAudio.addEventListener('playing', updatePlayIcons);
    el.photoAudio.addEventListener('pause', updatePlayIcons);
    el.photoAudio.addEventListener('loadedmetadata', () => {
      if (state.mediaMode === 'photo') {
        el.timeDuration.textContent = formatTime(el.photoAudio.duration);
      }
    });
    el.photoAudio.addEventListener('timeupdate', () => {
      if (state.isSeeking || state.mediaMode !== 'photo') return;
      const dur = el.photoAudio.duration;
      const cur = el.photoAudio.currentTime;
      el.timeCurrent.textContent = formatTime(cur);
      if (Number.isFinite(dur) && dur > 0) {
        el.seekSlider.value = String(Math.round((cur / dur) * 1000));
      }
    });
  }

  // -------------------------------------------------------------------------
  // Player Controls & Gestures (Wheel, Click, Touch, Keyboard)
  // -------------------------------------------------------------------------
  function togglePlay() {
    if (state.mediaMode === 'photo') {
      if (el.photoAudio && el.photoAudio.getAttribute('src')) {
        if (el.photoAudio.paused) {
          el.photoAudio.play().catch(() => {});
          flashCenter('▶');
        } else {
          el.photoAudio.pause();
          flashCenter('❚❚');
        }
      } else if (state.photoImages.length > 1) {
        stepPhoto(1);
      }
      return;
    }
    if (!el.videoPlayer.src) return;
    if (el.videoPlayer.paused) {
      el.videoPlayer.play().catch(() => {});
      flashCenter('▶');
    } else {
      el.videoPlayer.pause();
      flashCenter('❚❚');
    }
  }

  if (el.photoPrevBtn) {
    el.photoPrevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepPhoto(-1); });
  }
  if (el.photoNextBtn) {
    el.photoNextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepPhoto(1); });
  }
  if (el.photoSlideImg) {
    el.photoSlideImg.addEventListener('click', () => {
      if (state.photoImages.length > 1) stepPhoto(1);
      else togglePlay();
    });
  }

  el.videoPlayer.addEventListener('click', togglePlay);
  el.playPauseBtn.addEventListener('click', togglePlay);
  el.videoCaption.addEventListener('click', () => el.videoCaption.classList.toggle('expanded'));

  el.seekSlider.addEventListener('input', () => {
    state.isSeeking = true;
    const media = state.mediaMode === 'photo' ? el.photoAudio : el.videoPlayer;
    const dur = media?.duration;
    if (Number.isFinite(dur) && dur > 0) {
      const target = (Number(el.seekSlider.value) / 1000) * dur;
      el.timeCurrent.textContent = formatTime(target);
    }
  });

  el.seekSlider.addEventListener('change', () => {
    const media = state.mediaMode === 'photo' ? el.photoAudio : el.videoPlayer;
    const dur = media?.duration;
    if (Number.isFinite(dur) && dur > 0) {
      media.currentTime = (Number(el.seekSlider.value) / 1000) * dur;
    }
    state.isSeeking = false;
  });

  el.muteBtn.addEventListener('click', () => {
    el.videoPlayer.muted = !el.videoPlayer.muted;
    if (el.photoAudio) el.photoAudio.muted = el.videoPlayer.muted;
    state.muted = el.videoPlayer.muted;
    localStorage.setItem('tt_muted', state.muted ? '1' : '0');
    updateMuteIcons();
  });

  el.volumeSlider.addEventListener('input', () => {
    const val = Number(el.volumeSlider.value);
    el.videoPlayer.volume = val;
    el.videoPlayer.muted = val === 0;
    if (el.photoAudio) {
      el.photoAudio.volume = val;
      el.photoAudio.muted = val === 0;
    }
    state.volume = val;
    state.muted = el.videoPlayer.muted;
    localStorage.setItem('tt_volume', String(val));
    localStorage.setItem('tt_muted', state.muted ? '1' : '0');
    updateMuteIcons();
  });

  // Wheel one-video-at-a-time snap scrolling on the stage (ignore wheel inside comments drawer)
  el.stage.addEventListener('wheel', (e) => {
    if (el.welcomeState && !el.welcomeState.hidden) return;
    if (el.commentsDrawer && !el.commentsDrawer.hidden && el.commentsDrawer.contains(e.target)) return;
    if (Math.abs(e.deltaY) < 12) return;
    e.preventDefault();
    const now = Date.now();
    if (now < state.wheelLockedUntil) return;
    state.wheelLockedUntil = now + 260;
    stepVideo(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  // Touch swipe (vertical = next/prev video, horizontal = next/prev photo in carousel)
  let touchStartX = null;
  let touchStartY = null;
  el.videoFrame.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0]?.clientX ?? null;
    touchStartY = e.touches[0]?.clientY ?? null;
  }, { passive: true });

  el.videoFrame.addEventListener('touchend', (e) => {
    if (touchStartY == null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY;
    const diffX = touchStartX - endX;
    const diffY = touchStartY - endY;
    touchStartX = null;
    touchStartY = null;
    if (state.mediaMode === 'photo' && Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      stepPhoto(diffX > 0 ? 1 : -1);
    } else if (Math.abs(diffY) > 48) {
      stepVideo(diffY > 0 ? 1 : -1);
    }
  }, { passive: true });

  // Action Rail Buttons
  el.prevBtn.addEventListener('click', () => stepVideo(-1));
  el.nextBtn.addEventListener('click', () => stepVideo(1));
  el.errorNextBtn.addEventListener('click', () => stepVideo(1));
  el.retryVideoBtn.addEventListener('click', () => {
    if (state.currentIndex >= 0) playVideoAt(state.currentIndex);
  });

  el.autoNextBtn.addEventListener('click', () => {
    state.autoNext = !state.autoNext;
    localStorage.setItem('tt_autoNext', state.autoNext ? '1' : '0');
    updateAutoNextUI();
    showToast(state.autoNext ? t('autoNextOn') : t('autoNextOff'), 1500);
  });

  el.speedBtn.addEventListener('click', () => {
    state.speedIdx = (state.speedIdx + 1) % SPEEDS.length;
    const spd = SPEEDS[state.speedIdx];
    el.videoPlayer.playbackRate = spd;
    el.speedBtnText.textContent = `${spd}x`;
  });

  el.randomBtn.addEventListener('click', () => {
    const col = state.activeCollection;
    if (!col || col.videos.length < 2) return;
    let rand = state.currentIndex;
    while (rand === state.currentIndex) {
      rand = Math.floor(Math.random() * col.videos.length);
    }
    playVideoAt(rand, 1);
  });

  // Sidebar & Toolbar Events
  function toggleSidebar() {
    const collapsed = el.appShell.classList.toggle('sidebar-collapsed');
    el.expandSidebarBtn.hidden = !collapsed;
  }

  el.toggleSidebarBtn.addEventListener('click', toggleSidebar);
  el.expandSidebarBtn.addEventListener('click', toggleSidebar);

  el.searchInput.addEventListener('input', () => {
    rebuildFilteredList();
  });

  function jumpToNumber() {
    const col = state.activeCollection;
    if (!col || col.videos.length === 0) return;
    const num = Number(el.jumpInput.value);
    if (!Number.isInteger(num) || num < 1 || num > col.videos.length) {
      showToast(t('jumpRangeErr', { n: col.videos.length }), 2000);
      return;
    }
    el.searchInput.value = '';
    rebuildFilteredList();
    playVideoAt(num - 1);
    el.jumpInput.value = '';
  }

  el.jumpBtn.addEventListener('click', jumpToNumber);
  el.jumpInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      jumpToNumber();
    }
  });

  el.syncCollectionBtn.addEventListener('click', async () => {
    const col = state.activeCollection;
    if (!col) return;
    try {
      const data = await apiFetch(`/api/collections/${encodeURIComponent(col.id)}/sync`, {
        method: 'POST',
        body: JSON.stringify({ cookiesBrowser: col.cookiesBrowser }),
      });
      if (data.jobId) subscribeToJob(data.jobId, col.id);
    } catch (err) {
      showToast(t('syncErr', { err: err.message }));
    }
  });

  el.stopLoadBtn.addEventListener('click', async () => {
    if (!state.activeJobId) return;
    try {
      await apiFetch(`/api/jobs/${encodeURIComponent(state.activeJobId)}/stop`, { method: 'POST' });
    } catch {}
  });

  el.deleteCollectionBtn.addEventListener('click', async () => {
    const col = state.activeCollection;
    if (!col) return;
    if (!confirm(t('deleteConfirm', { title: col.title }))) return;
    try {
      await apiFetch(`/api/collections/${encodeURIComponent(col.id)}`, { method: 'DELETE' });
      closeEventSource();
      releaseCurrentVideo();
      state.activeCollection = null;
      state.currentIndex = -1;
      await loadCollectionsList({ autoSelect: true });
      if (!state.activeCollection) {
        updateCollectionHeader();
        rebuildFilteredList();
      }
      showToast(t('collectionDeleted'));
    } catch (err) {
      showToast(t('deleteErr', { err: err.message }));
    }
  });

  // Forms & Native <dialog> Modals
  el.quickAddForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = el.quickUrlInput.value.trim();
    if (!url) return;
    await addCollection(url, el.quickCookiesSelect.value);
    el.quickUrlInput.value = '';
  });

  el.openAddModalBtn.addEventListener('click', () => {
    el.addCollectionDialog.showModal();
  });

  el.cancelAddModalBtn.addEventListener('click', () => {
    el.addCollectionDialog.close('cancel');
  });

  el.addCollectionDialog.addEventListener('close', () => {
    el.addCollectionDialog.returnValue = '';
  });

  el.modalAddForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = el.modalUrlInput.value.trim();
    if (!url) return;
    const title = el.modalTitleInput.value.trim();
    const browser = el.modalCookiesSelect.value;
    let cookiesText = null;
    const file = el.modalCookiesFile?.files?.[0];
    if (file) {
      cookiesText = await file.text();
    }
    el.addCollectionDialog.close('submit');
    el.modalUrlInput.value = '';
    el.modalTitleInput.value = '';
    if (el.modalCookiesFile) el.modalCookiesFile.value = '';
    await addCollection(url, browser, title, cookiesText);
  });

  el.helpBtn.addEventListener('click', () => {
    el.helpDialog.showModal();
  });

  el.helpDialog.addEventListener('close', () => {
    el.helpDialog.returnValue = '';
  });

  // Global Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    // Ignore when typing in inputs or when a modal dialog is open
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (el.addCollectionDialog.open || el.helpDialog.open || el.updatesDialog?.open || el.imageLightboxDialog?.open) return;

    switch (e.key) {
      case 'ArrowDown':
      case 's':
      case 'S':
      case 'ы':
      case 'Ы':
        e.preventDefault();
        stepVideo(1);
        break;
      case 'ArrowUp':
      case 'w':
      case 'W':
      case 'ц':
      case 'Ц':
        e.preventDefault();
        stepVideo(-1);
        break;
      case ' ':
        e.preventDefault();
        togglePlay();
        break;
      case 'ArrowRight':
        if (state.mediaMode === 'photo') {
          e.preventDefault();
          stepPhoto(1);
        } else if (el.videoPlayer.src) {
          e.preventDefault();
          el.videoPlayer.currentTime = Math.min(el.videoPlayer.duration || 0, el.videoPlayer.currentTime + 5);
        }
        break;
      case 'ArrowLeft':
        if (state.mediaMode === 'photo') {
          e.preventDefault();
          stepPhoto(-1);
        } else if (el.videoPlayer.src) {
          e.preventDefault();
          el.videoPlayer.currentTime = Math.max(0, el.videoPlayer.currentTime - 5);
        }
        break;
      case 'm':
      case 'M':
      case 'ь':
      case 'Ь':
        el.muteBtn.click();
        break;
      case 'a':
      case 'A':
      case 'ф':
      case 'Ф':
        el.autoNextBtn.click();
        break;
      case 'r':
      case 'R':
      case 'к':
      case 'К':
        el.randomBtn.click();
        break;
      case 'b':
      case 'B':
      case 'и':
      case 'И':
        toggleSidebar();
        break;
      case 'c':
      case 'C':
      case 'с':
      case 'С':
        toggleCommentsDrawer();
        break;
      case 'Escape':
        if (state.commentsOpen) closeCommentsDrawer();
        break;
      case 'o':
      case 'O':
      case 'щ':
      case 'Щ':
        if (el.openTikTokBtn.href && el.openTikTokBtn.href !== '#') {
          window.open(el.openTikTokBtn.href, '_blank', 'noopener,noreferrer');
        }
        break;
      case '?':
        el.helpDialog.showModal();
        break;
    }
  });

  // -------------------------------------------------------------------------
  // Centered Player Resize Handle (Top-Left Outside Corner)
  // -------------------------------------------------------------------------
  function getMaxPlayerHeight() {
    const stageRect = el.stage.getBoundingClientRect();
    const maxByHeight = Math.max(340, stageRect.height - 56);
    const maxByWidth = Math.max(340, (stageRect.width - 140) * (16 / 9));
    return Math.floor(Math.min(maxByHeight, maxByWidth));
  }

  function applyPlayerHeight(heightPx, { persist = false } = {}) {
    if (!Number.isFinite(heightPx)) return;
    const minH = 340;
    const maxH = getMaxPlayerHeight();
    const clamped = Math.round(Math.min(maxH, Math.max(minH, heightPx)));
    el.videoFrame.style.height = `${clamped}px`;
    if (persist) {
      localStorage.setItem('tt_playerHeight', String(clamped));
    }
  }

  // Restore saved player size on startup
  const savedPlayerHeight = Number(localStorage.getItem('tt_playerHeight'));
  if (Number.isFinite(savedPlayerHeight) && savedPlayerHeight >= 340) {
    applyPlayerHeight(savedPlayerHeight);
  }

  window.addEventListener('resize', () => {
    const saved = Number(localStorage.getItem('tt_playerHeight'));
    if (Number.isFinite(saved) && saved >= 340) {
      applyPlayerHeight(saved);
    }
  });

  if (el.playerResizeHandle) {
    let dragState = null;

    el.playerResizeHandle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      el.playerResizeHandle.setPointerCapture(e.pointerId);
      el.playerResizeHandle.classList.add('active');
      document.body.classList.add('is-resizing-player');
      dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startHeight: el.videoFrame.getBoundingClientRect().height,
      };
    });

    el.playerResizeHandle.addEventListener('pointermove', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      // Symmetric centered scaling: dragging up/left enlarges, down/right shrinks
      const delta = (dragState.startY - e.clientY) + (dragState.startX - e.clientX) * (16 / 9);
      applyPlayerHeight(dragState.startHeight + delta, { persist: true });
    });

    const endResize = (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      dragState = null;
      el.playerResizeHandle.classList.remove('active');
      document.body.classList.remove('is-resizing-player');
      try { el.playerResizeHandle.releasePointerCapture(e.pointerId); } catch {}
    };

    el.playerResizeHandle.addEventListener('pointerup', endResize);
    el.playerResizeHandle.addEventListener('pointercancel', endResize);

    el.playerResizeHandle.addEventListener('dblclick', (e) => {
      e.preventDefault();
      el.videoFrame.style.height = '';
      localStorage.removeItem('tt_playerHeight');
      showToast(t('playerSizeReset'), 1500);
    });
  }

  // Language Switcher (Bottom-Right Corner)
  if (el.langSwitcher) {
    el.langSwitcher.addEventListener('click', (e) => {
      const btn = e.target.closest('.lang-btn');
      if (!btn || !btn.dataset.lang) return;
      applyLanguage(btn.dataset.lang);
      renderCollectionsList();
      updateCollectionHeader();
      renderVirtualRows();
    });
  }

  // Updates & Dependencies Dialog (yt-dlp, Node.js, App Check Updates)
  async function refreshToolsStatus() {
    try {
      const s = await apiFetch('/api/tools/status');
      if (el.ytDlpStatusText) {
        el.ytDlpStatusText.textContent = s.ytdlpVersion
          ? t('installedVer', { v: s.ytdlpVersion })
          : t('notInstalled');
      }
      if (el.nodeStatusText) {
        el.nodeStatusText.textContent = t('installedVer', { v: s.nodeVersion || '—' });
      }
      if (el.appUpdateStatusText) {
        el.appUpdateStatusText.textContent = `v${s.appVersion || '1.0.0'}`;
      }
    } catch {
      // ignore transient errors
    }
  }

  if (el.updatesBtn && el.updatesDialog) {
    el.updatesBtn.addEventListener('click', () => {
      el.updatesDialog.showModal();
      refreshToolsStatus();
    });
    el.updatesDialog.addEventListener('close', () => {
      el.updatesDialog.returnValue = '';
    });
  }

  if (el.installUpdateYtDlpBtn) {
    el.installUpdateYtDlpBtn.addEventListener('click', async () => {
      el.installUpdateYtDlpBtn.disabled = true;
      el.installUpdateYtDlpBtn.textContent = t('working');
      try {
        const res = await apiFetch('/api/tools/ytdlp', { method: 'POST' });
        const msg = t('ytDlpUpdated', { v: res.version || 'OK' });
        if (el.ytDlpStatusText) el.ytDlpStatusText.textContent = t('installedVer', { v: res.version || 'OK' });
        showToast(msg, 3500);
      } catch (err) {
        showToast(t('ytDlpUpdateFailed', { err: err.message }), 4500);
      } finally {
        el.installUpdateYtDlpBtn.disabled = false;
        el.installUpdateYtDlpBtn.textContent = t('installUpdateYtDlpBtn');
      }
    });
  }

  if (el.installUpdateNodeBtn) {
    el.installUpdateNodeBtn.addEventListener('click', async () => {
      el.installUpdateNodeBtn.disabled = true;
      el.installUpdateNodeBtn.textContent = t('working');
      try {
        const res = await apiFetch('/api/tools/nodejs', { method: 'POST' });
        const msg = res.alreadyLatest
          ? t('nodeAlreadyLatest', { v: res.version })
          : t('nodeUpdated', { v: res.version });
        if (el.nodeStatusText) el.nodeStatusText.textContent = msg;
        showToast(msg, 4000);
      } catch (err) {
        showToast(t('nodeUpdateFailed', { err: err.message }), 4500);
      } finally {
        el.installUpdateNodeBtn.disabled = false;
        el.installUpdateNodeBtn.textContent = t('installUpdateNodeBtn');
      }
    });
  }

  if (el.checkAppUpdateBtn) {
    el.checkAppUpdateBtn.addEventListener('click', async () => {
      el.checkAppUpdateBtn.disabled = true;
      el.checkAppUpdateBtn.textContent = t('checkingUpdates');
      try {
        const res = await apiFetch('/api/app/check-update');
        if (res.updateAvailable) {
          const msg = t('appUpdateFound', { latest: res.latestVersion, cur: res.currentVersion });
          if (el.appUpdateStatusText) el.appUpdateStatusText.textContent = msg;
          if (el.applyAppUpdateBtn) el.applyAppUpdateBtn.hidden = false;
          showToast(msg, 4000);
        } else if (res.notPublishedYet) {
          const msg = t('appNotPublished', { v: res.currentVersion });
          if (el.appUpdateStatusText) el.appUpdateStatusText.textContent = msg;
          if (el.applyAppUpdateBtn) el.applyAppUpdateBtn.hidden = true;
          showToast(msg, 3000);
        } else {
          const msg = t('appUpToDate', { v: res.currentVersion });
          if (el.appUpdateStatusText) el.appUpdateStatusText.textContent = msg;
          if (el.applyAppUpdateBtn) el.applyAppUpdateBtn.hidden = true;
          showToast(msg, 3000);
        }
      } catch (err) {
        showToast(t('appUpdateFailed', { err: err.message }), 4000);
      } finally {
        el.checkAppUpdateBtn.disabled = false;
        el.checkAppUpdateBtn.textContent = t('checkUpdatesBtn');
      }
    });
  }

  if (el.applyAppUpdateBtn) {
    el.applyAppUpdateBtn.addEventListener('click', async () => {
      el.applyAppUpdateBtn.disabled = true;
      el.applyAppUpdateBtn.textContent = t('working');
      try {
        const res = await apiFetch('/api/app/update', { method: 'POST' });
        const msg = t('appUpdatedRestart', { v: res.newVersion || '' });
        if (el.appUpdateStatusText) el.appUpdateStatusText.textContent = msg;
        showToast(msg, 5000);
      } catch (err) {
        showToast(t('appUpdateFailed', { err: err.message }), 4500);
      } finally {
        el.applyAppUpdateBtn.disabled = false;
        el.applyAppUpdateBtn.textContent = t('updateAppBtn');
      }
    });
  }

  // -------------------------------------------------------------------------
  // 3-Tab Add Modal: Link, Import JSON/TXT (Saved/Likes/Reposts), Browser Capture
  // -------------------------------------------------------------------------
  if (el.addModalTabs) {
    el.addModalTabs.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.modal-tab');
      if (!tabBtn || !tabBtn.dataset.tab) return;
      const targetTab = tabBtn.dataset.tab;
      for (const b of el.addModalTabs.querySelectorAll('.modal-tab')) {
        const active = b.dataset.tab === targetTab;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      }
      for (const p of el.addCollectionDialog.querySelectorAll('.tab-panel')) {
        p.hidden = p.dataset.panel !== targetTab;
      }
    });
  }

  let parsedImportCategories = [];

  function extractLinksFromArray(arr) {
    if (!Array.isArray(arr)) return [];
    const videos = [];
    const seen = new Set();
    for (const item of arr) {
      if (!item) continue;
      const rawUrl = typeof item === 'string'
        ? item.trim()
        : String(item.Link || item.link || item.url || item.URL || '').trim();
      if (!rawUrl || !/tiktok/i.test(rawUrl)) continue;
      const idMatch = rawUrl.match(/\/video\/(\d+)/);
      const key = idMatch ? idMatch[1] : rawUrl;
      if (seen.has(key)) continue;
      seen.add(key);
      videos.push({
        id: idMatch ? idMatch[1] : undefined,
        url: rawUrl,
        date: typeof item === 'object' ? (item.Date || item.date || null) : null,
      });
    }
    return videos;
  }

  function parseTikTokExportFile(filename, text) {
    const categories = [];
    const trimmed = text.trim();

    if (filename.toLowerCase().endsWith('.json') || trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        const data = JSON.parse(trimmed);
        // Recursively search for known TikTok export list keys
        const KEY_MAP = [
          { key: 'FavoriteVideoList', labelKey: 'catSaved', sourceType: 'saved', checked: true },
          { key: 'ItemFavoriteList', labelKey: 'catLiked', sourceType: 'liked', checked: true },
          { key: 'RepostList', labelKey: 'catReposts', sourceType: 'reposts', checked: true },
          { key: 'ShareHistoryList', labelKey: 'catShared', sourceType: 'shared', checked: false },
          { key: 'VideoList', labelKey: 'catHistory', sourceType: 'history', checked: false },
        ];
        const foundByKey = new Map();

        const walk = (node) => {
          if (!node || typeof node !== 'object') return;
          if (Array.isArray(node)) return;
          for (const [k, v] of Object.entries(node)) {
            const match = KEY_MAP.find((m) => m.key.toLowerCase() === k.toLowerCase());
            if (match && Array.isArray(v)) {
              const vids = extractLinksFromArray(v);
              if (vids.length > 0 && !foundByKey.has(match.key)) {
                foundByKey.set(match.key, { ...match, videos: vids });
              }
            } else if (v && typeof v === 'object') {
              walk(v);
            }
          }
        };

        if (Array.isArray(data)) {
          const vids = extractLinksFromArray(data);
          if (vids.length > 0) {
            categories.push({ title: filename.replace(/\.json$/i, ''), sourceType: 'json', checked: true, videos: vids });
          }
        } else {
          walk(data);
          for (const m of KEY_MAP) {
            if (foundByKey.has(m.key)) {
              const entry = foundByKey.get(m.key);
              categories.push({
                title: t(entry.labelKey),
                sourceType: entry.sourceType,
                checked: entry.checked,
                videos: entry.videos,
              });
            }
          }
        }
      } catch {
        // Fall through to plain regex URL extraction
      }
    }

    // Fallback for .txt files (e.g., TikTok Favorite Videos.txt or plain URL list)
    if (categories.length === 0) {
      const urls = text.match(/https?:\/\/(?:www\.|vm\.|vt\.)?tiktokv?\.com\/[^\s"'<>]+/gi) || [];
      const vids = extractLinksFromArray(urls);
      if (vids.length > 0) {
        const baseName = filename.replace(/\.(txt|json)$/i, '').trim() || t('catTxtList');
        categories.push({ title: baseName, sourceType: 'txt', checked: true, videos: vids });
      }
    }

    return categories;
  }

  function renderImportPreview() {
    el.importCategoriesList.innerHTML = '';
    if (parsedImportCategories.length === 0) {
      el.importPreviewBox.hidden = true;
      el.runImportBtn.disabled = true;
      return;
    }
    el.importPreviewBox.hidden = false;
    el.importPreviewSummary.textContent = t('importFoundSummary');

    parsedImportCategories.forEach((cat, idx) => {
      const label = document.createElement('label');
      label.className = 'import-cat-row';

      const left = document.createElement('span');
      left.className = 'import-cat-left';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = cat.checked;
      cb.addEventListener('change', () => {
        cat.checked = cb.checked;
        el.runImportBtn.disabled = !parsedImportCategories.some((c) => c.checked);
      });
      const name = document.createElement('span');
      name.textContent = cat.title;
      left.append(cb, name);

      const count = document.createElement('span');
      count.className = 'import-cat-count';
      count.textContent = String(cat.videos.length);

      label.append(left, count);
      el.importCategoriesList.appendChild(label);
    });

    el.runImportBtn.disabled = !parsedImportCategories.some((c) => c.checked);
  }

  if (el.importFileInput) {
    el.importFileInput.addEventListener('change', async () => {
      const file = el.importFileInput.files?.[0];
      if (!file) {
        parsedImportCategories = [];
        renderImportPreview();
        return;
      }
      const text = await file.text();
      parsedImportCategories = parseTikTokExportFile(file.name, text);
      if (parsedImportCategories.length === 0) {
        showToast(t('importNoVideos'), 3500);
      }
      renderImportPreview();
    });
  }

  if (el.cancelImportBtn) {
    el.cancelImportBtn.addEventListener('click', () => {
      el.addCollectionDialog.close('cancel');
    });
  }

  if (el.runImportBtn) {
    el.runImportBtn.addEventListener('click', async () => {
      const selected = parsedImportCategories.filter((c) => c.checked && c.videos.length > 0);
      if (selected.length === 0) return;
      el.runImportBtn.disabled = true;
      let totalVideos = 0;
      let lastCreatedId = null;
      try {
        for (const cat of selected) {
          const res = await apiFetch('/api/import/videos', {
            method: 'POST',
            body: JSON.stringify({
              title: cat.title,
              sourceType: cat.sourceType,
              videos: cat.videos,
              merge: false,
            }),
          });
          totalVideos += res.added || cat.videos.length;
          lastCreatedId = res.collection?.id || lastCreatedId;
        }
        el.addCollectionDialog.close('import');
        el.importFileInput.value = '';
        parsedImportCategories = [];
        renderImportPreview();
        await loadCollectionsList();
        if (lastCreatedId) {
          await selectCollection(lastCreatedId);
        }
        showToast(t('importSuccess', { n: totalVideos, c: selected.length }), 4000);
      } catch (err) {
        showToast(err.message, 4500);
      } finally {
        el.runImportBtn.disabled = false;
      }
    });
  }

  // Browser Capture Helper Script for Reposts & Saved on tiktok.com
  function buildBrowserCaptureScript() {
    const endpoint = `${window.location.origin}/api/import/videos`;
    return `(() => {
  if (window.__ttScrollerCap) { window.__ttScrollerCap.remove(); }
  const found = new Map();
  const addItem = (v) => {
    if (!v || !v.id) return;
    const prev = found.get(v.id) || {};
    found.set(v.id, { ...prev, ...v });
    updateUI();
  };
  const scanDom = () => {
    document.querySelectorAll('a[href*="/video/"]').forEach((a) => {
      const m = a.href.match(/\\/@([^/?#]+)\\/video\\/(\\d+)/) || a.href.match(/\\/video\\/(\\d+)/);
      if (!m) return;
      const id = m[2] || m[1];
      const author = m[2] ? m[1] : '';
      const img = a.querySelector('img');
      addItem({ id, url: a.href.split('?')[0], author, title: img?.alt || '', thumbnail: img?.src || '' });
    });
  };
  const parseApiJson = (data) => {
    const list = data?.itemList || data?.item_list || [];
    for (const it of list) {
      if (!it?.id) continue;
      const author = it.author?.uniqueId || it.author?.nickname || '';
      addItem({
        id: String(it.id),
        url: 'https://www.tiktok.com/@' + (author || 'user') + '/video/' + it.id,
        author,
        title: it.desc || '',
        description: it.desc || '',
        duration: it.video?.duration || null,
        thumbnail: it.video?.cover || it.video?.originCover || '',
        likeCount: it.stats?.diggCount ?? null,
        viewCount: it.stats?.playCount ?? null,
      });
    }
  };
  const origFetch = window.fetch;
  window.fetch = async function (...args) {
    const res = await origFetch.apply(this, args);
    try {
      const u = String(args[0]?.url || args[0] || '');
      if (/\\/api\\/(repost|user\\/collect|favorite|post)\\/item_list/i.test(u)) {
        res.clone().json().then(parseApiJson).catch(() => {});
      }
    } catch {}
    return res;
  };
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;right:18px;bottom:18px;z-index:999999;background:#11131b;color:#fff;border:1px solid #fe2c55;border-radius:14px;padding:10px 14px;font:600 13px system-ui,sans-serif;display:flex;align-items:center;gap:10px;box-shadow:0 10px 32px rgba(0,0,0,.6)';
  const label = document.createElement('span');
  const sendBtn = document.createElement('button');
  sendBtn.textContent = 'Send to App';
  sendBtn.style.cssText = 'background:#fe2c55;color:#fff;border:none;border-radius:8px;padding:6px 11px;cursor:pointer;font:inherit';
  const copyBtn = document.createElement('button');
  copyBtn.textContent = 'Copy Links';
  copyBtn.style.cssText = 'background:#222638;color:#fff;border:1px solid #3a405a;border-radius:8px;padding:6px 10px;cursor:pointer;font:inherit';
  const closeBtn = document.createElement('button');
  closeBtn.textContent = '✕';
  closeBtn.style.cssText = 'background:transparent;color:#9aa3b8;border:none;cursor:pointer;font-size:15px';
  bar.append(label, sendBtn, copyBtn, closeBtn);
  document.body.appendChild(bar);
  window.__ttScrollerCap = bar;
  function updateUI() { label.textContent = 'TT Scroller: ' + found.size + ' videos'; }
  const detectTitle = () => {
    const txt = document.querySelector('[aria-selected="true"]')?.textContent?.trim() || '';
    if (/repost|репост/i.test(txt)) return 'TikTok Reposts';
    if (/fav|save|избран|сохран/i.test(txt)) return 'TikTok Saved';
    if (/like|лайк/i.test(txt)) return 'TikTok Likes';
    return 'TikTok Captured (' + (location.pathname.match(/@[^/]+/)?.[0] || 'list') + ')';
  };
  sendBtn.onclick = async () => {
    scanDom();
    const videos = Array.from(found.values());
    if (!videos.length) return alert('Scroll down first so videos appear on the page.');
    sendBtn.textContent = 'Sending…';
    try {
      const r = await fetch('${endpoint}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: detectTitle(), sourceType: 'browser-capture', videos, merge: true })
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || r.status);
      sendBtn.textContent = 'Sent (' + d.total + ')!';
      setTimeout(() => { sendBtn.textContent = 'Send to App'; }, 2500);
    } catch (e) {
      await navigator.clipboard.writeText(videos.map((v) => v.url).join('\\n')).catch(() => {});
      sendBtn.textContent = 'Copied (paste in App)';
      setTimeout(() => { sendBtn.textContent = 'Send to App'; }, 3000);
    }
  };
  copyBtn.onclick = async () => {
    scanDom();
    const urls = Array.from(found.values()).map((v) => v.url).join('\\n');
    await navigator.clipboard.writeText(urls);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = 'Copy Links'; }, 2000);
  };
  const mo = new MutationObserver(scanDom);
  mo.observe(document.body, { childList: true, subtree: true });
  closeBtn.onclick = () => { mo.disconnect(); bar.remove(); };
  scanDom();
})();`;
  }

  if (el.copyCaptureScriptBtn) {
    el.copyCaptureScriptBtn.addEventListener('click', async () => {
      const script = buildBrowserCaptureScript();
      try {
        await navigator.clipboard.writeText(script);
        showToast(t('scriptCopied'), 4000);
      } catch {
        // Fallback textarea copy
        const ta = document.createElement('textarea');
        ta.value = script;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(t('scriptCopied'), 4000);
      }
    });
  }

  if (el.refreshAfterCaptureBtn) {
    el.refreshAfterCaptureBtn.addEventListener('click', async () => {
      await loadCollectionsList();
      showToast(t('collectionsRefreshed'), 2000);
    });
  }

  // -------------------------------------------------------------------------
  // On-Demand Comments Drawer (loads only when opened)
  // -------------------------------------------------------------------------
  function formatCommentDate(unixSec) {
    if (!Number.isFinite(unixSec) || unixSec <= 0) return '';
    try {
      return new Date(unixSec * 1000).toLocaleDateString(currentLang === 'ru' ? 'ru-RU' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return '';
    }
  }

  function renderCommentCard(c) {
    const card = document.createElement('div');
    card.className = 'comment-card';

    if (c.avatar) {
      const img = document.createElement('img');
      img.className = 'comment-avatar';
      img.src = c.avatar;
      img.loading = 'lazy';
      img.alt = '';
      card.appendChild(img);
    } else {
      const ph = document.createElement('div');
      ph.className = 'comment-avatar';
      ph.textContent = (c.authorName || c.author || '?').slice(0, 1).toUpperCase();
      card.appendChild(ph);
    }

    const content = document.createElement('div');
    content.className = 'comment-content';

    const authorRow = document.createElement('div');
    authorRow.className = 'comment-author-row';
    const author = document.createElement('span');
    author.className = 'comment-author';
    author.textContent = c.authorName || (c.author ? `@${c.author}` : 'User');
    authorRow.appendChild(author);

    if (c.pinned) {
      const pin = document.createElement('span');
      pin.className = 'comment-pinned';
      pin.textContent = t('pinnedBadge');
      authorRow.appendChild(pin);
    }

    const text = document.createElement('p');
    text.className = 'comment-text';
    text.textContent = c.text || '';

    content.appendChild(authorRow);
    if (c.text) content.appendChild(text);

    // Comment images & stickers
    const hasImages = Array.isArray(c.images) && c.images.length > 0;
    const hasSticker = Boolean(c.sticker);
    if (hasImages || hasSticker) {
      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'comment-media';

      if (hasSticker) {
        const sImg = document.createElement('img');
        sImg.className = 'comment-sticker';
        sImg.src = c.sticker;
        sImg.loading = 'lazy';
        sImg.alt = 'Sticker';
        mediaWrap.appendChild(sImg);
      }

      if (hasImages) {
        for (const imgUrl of c.images) {
          const cImg = document.createElement('img');
          cImg.className = 'comment-img';
          cImg.src = imgUrl;
          cImg.loading = 'lazy';
          cImg.alt = 'Comment image';
          cImg.addEventListener('click', () => {
            if (el.imageLightboxDialog && el.lightboxImg) {
              el.lightboxImg.src = imgUrl;
              el.imageLightboxDialog.showModal();
            }
          });
          mediaWrap.appendChild(cImg);
        }
      }

      content.appendChild(mediaWrap);
    }

    const meta = document.createElement('div');
    meta.className = 'comment-meta';
    const dateStr = formatCommentDate(c.createTime);
    if (dateStr) {
      const dSpan = document.createElement('span');
      dSpan.textContent = dateStr;
      meta.appendChild(dSpan);
    }
    const likesSpan = document.createElement('span');
    likesSpan.textContent = `♥ ${formatCount(c.likes || 0)}`;
    meta.appendChild(likesSpan);
    if (c.replyCount > 0) {
      const repSpan = document.createElement('span');
      repSpan.textContent = t('repliesCount', { n: formatCount(c.replyCount) });
      meta.appendChild(repSpan);
    }

    content.appendChild(meta);
    card.appendChild(content);
    return card;
  }

  async function loadComments({ append = false } = {}) {
    const col = state.activeCollection;
    if (!col || state.currentIndex < 0 || !col.videos[state.currentIndex]) return;

    const reqId = ++state.commentsReqId;
    const key = `${col.id}:${state.currentIndex}`;
    const cursor = append ? state.commentsCursor : 0;

    if (!append) {
      state.commentsCursor = 0;
      state.commentsHasMore = false;
      el.commentsFooter.hidden = true;
      el.commentsCountBadge.textContent = '…';
      el.commentsList.innerHTML = `<div class="comments-state"><div class="spinner-xs"></div><span>${t('loadingComments')}</span></div>`;
    } else if (el.loadMoreCommentsBtn) {
      el.loadMoreCommentsBtn.disabled = true;
    }

    try {
      const res = await apiFetch(
        `/api/collections/${encodeURIComponent(col.id)}/video/${state.currentIndex}/comments?cursor=${cursor}&count=20`
      );
      if (reqId !== state.commentsReqId) return;

      state.commentsLoadedForKey = key;
      state.commentsCursor = res.nextCursor || (cursor + (res.comments?.length || 0));
      state.commentsHasMore = Boolean(res.hasMore);

      const list = Array.isArray(res.comments) ? res.comments : [];
      if (!append) {
        el.commentsList.innerHTML = '';
        const badgeCount = res.total != null ? formatCount(res.total) : String(list.length);
        el.commentsCountBadge.textContent = badgeCount;
      }

      if (!append && list.length === 0) {
        el.commentsList.innerHTML = `<div class="comments-state"><span>${t('noComments')}</span></div>`;
      } else {
        const frag = document.createDocumentFragment();
        for (const c of list) {
          frag.appendChild(renderCommentCard(c));
        }
        el.commentsList.appendChild(frag);
      }

      el.commentsFooter.hidden = !state.commentsHasMore;
    } catch (err) {
      if (reqId !== state.commentsReqId) return;
      if (!append) {
        el.commentsCountBadge.textContent = '0';
        el.commentsList.innerHTML = `<div class="comments-state"><span>${t('commentsErr', { err: err.message })}</span></div>`;
      } else {
        showToast(t('commentsErr', { err: err.message }), 3500);
      }
    } finally {
      if (el.loadMoreCommentsBtn) el.loadMoreCommentsBtn.disabled = false;
    }
  }

  function openCommentsDrawer() {
    if (!state.activeCollection || state.currentIndex < 0) return;
    state.commentsOpen = true;
    el.commentsDrawer.hidden = false;
    el.commentsBtn.setAttribute('aria-pressed', 'true');
    const key = `${state.activeCollection.id}:${state.currentIndex}`;
    if (state.commentsLoadedForKey !== key) {
      loadComments({ append: false });
    }
  }

  function closeCommentsDrawer() {
    state.commentsOpen = false;
    el.commentsDrawer.hidden = true;
    el.commentsBtn.setAttribute('aria-pressed', 'false');
  }

  function toggleCommentsDrawer() {
    if (state.commentsOpen) closeCommentsDrawer();
    else openCommentsDrawer();
  }

  if (el.commentsBtn) {
    el.commentsBtn.addEventListener('click', toggleCommentsDrawer);
  }
  if (el.closeCommentsBtn) {
    el.closeCommentsBtn.addEventListener('click', closeCommentsDrawer);
  }
  if (el.loadMoreCommentsBtn) {
    el.loadMoreCommentsBtn.addEventListener('click', () => loadComments({ append: true }));
  }

  if (el.imageLightboxDialog) {
    el.imageLightboxDialog.addEventListener('close', () => {
      el.imageLightboxDialog.returnValue = '';
    });
  }

  // Initial Load
  applyLanguage(currentLang);
  loadCollectionsList({ autoSelect: true });
})();
