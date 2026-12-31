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
      doomBtnTitle: 'DoomScroll PiP Mode (always-on-top overlay)',
      doomBtnLabel: 'DoomScroll PiP',
      doomDialogTitle: 'DoomScroll PiP Mode',
      doomStatusOff: 'PiP Offline',
      doomStatusRunning: 'PiP Active (Always on Top)',
      doomStatusLocked: 'PiP Locked (Click-Through)',
      doomLaunchBtn: 'Launch PiP',
      doomCloseBtn: 'Close PiP',
      doomSourceLabel: 'Video source',
      doomEngineLabel: 'PiP Engine',
      doomEngineNative: 'Native Browser PiP (Chromium)',
      doomEngineTauri: 'Custom Overlay (Rust + Tauri v2) (Recommended)',
      doomTauriReady: 'Rust + Tauri v2 binary found and ready!',
      doomTauriMissing: 'Not built yet: run pip-tauri/Build-TauriPiP.bat or download tt-doomscroll-pip.exe from GitHub Actions and place it in pip-tauri/.',
      doomSourceFeed: 'TikTok Feed (No login)',
      doomSourceLive: 'TikTok.com For You (Your Account)',
      doomSourceCollection: 'Current Collection',
      tiktokAccountTitle: 'TikTok Account',
      tiktokAccountNotSigned: 'Not signed in',
      tiktokAccountSigned: 'Session saved (ready for For You)',
      tiktokLoginBtn: 'Log in to TikTok',
      tiktokLogoutBtn: 'Sign out',
      tiktokLoginOpened: 'TikTok login window opened. Sign in and close it when done.',
      tiktokLoggedOut: 'TikTok session cleared',
      accountsDialogTitle: 'TikTok Accounts',
      addAccountBtn: '+ Add TikTok Account',
      accountsHint: 'Each account uses its own isolated session. DoomScroll PiP uses the active account immediately; restart the app to switch the embedded TikTok.com tab.',
      accountActive: 'Active',
      accountSwitched: 'Switched to {name}',
      accountDeleted: 'Account removed',
      hkDragResize: 'Hold + LMB Move / RMB Resize / Wheel Scroll',
      hkCloseAll: 'Close all PiP windows',
      doomRegionLabel: 'Feed region',
      doomOpacityLabel: 'PiP Opacity',
      doomDynOpacityLabel: 'Dynamic opacity (fade on hover)',
      doomDynHoverLabel: 'Hover opacity',
      doomDynIdleLabel: 'Not hovered opacity',
      doomDynInLockLabel: 'Enable in Lock mode',
      doomDynInUnlockedLabel: 'Enable in Unlocked mode',
      doomAutoScrollGroup: 'Auto-scroll settings',
      doomAutoScrollLabel: 'Auto-scroll (advance when video ends)',
      doomAutoScrollPicturesLabel: 'Auto scroll pictures (auto-flip photo carousels)',
      doomAutoSkipLivesLabel: 'Auto-skip ended LIVE streams',
      hkResetTitle: 'Reset to default',
      gridViewTitle: 'Large thumbnails grid (G)',
      refreshThumbsTitle: 'Load / refresh video thumbnails',
      refreshingThumbs: 'Loading thumbnails…',
      refreshedThumbs: 'Loaded {n} thumbnails & titles',
      doomCollectionLabel: 'Collection to play',
      doomLockLabel: 'Lock (Click-through: ignores all clicks & dragging)',
      doomLockAndScrollLabel: 'Lock and scroll (scroll with wheel over locked PiP without holding bind)',
      doomHotkeysTitle: 'Global Hotkeys (work in games & while Locked)',
      hkNext: 'Next video',
      hkPrev: 'Previous video',
      hkLike: 'Like video (saves to DoomScroll Likes)',
      hkLock: 'Lock / Unlock click-through',
      hkPlayPause: 'Play / Pause',
      doomHotkeysHint: 'Click any bind button and press a key combination (e.g. Ctrl+Alt+L or F8). Press Esc to cancel.',
      hkPressKeys: 'Press keys…',
      doomLaunched: 'DoomScroll PiP launched!',
      doomClosed: 'DoomScroll PiP closed',
      updatesBtnTitle: 'Install & Updates (yt-dlp, Node.js, App)',
      updatesDialogTitle: 'Install & Updates',
      checkingStatus: 'Checking…',
      installUpdateYtDlpBtn: 'Install / Update',
      installUpdateNodeBtn: 'Install / Update',
      installUpdateTauriPipBtn: 'Install / Update',
      tauriPipInstalled: 'Installed (ready)',
      tauriPipUpdated: 'Rust + Tauri PiP installed!',
      tauriPipFailed: 'Rust PiP install failed: {err}',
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
      railPip: 'PiP',
      openInDoomTitle: 'Open current video in DoomScroll PiP',
      openedInDoomToast: 'Opened in DoomScroll PiP',
      tiktokFeedNavBtn: 'TikTok.com For You (Account)',
      tiktokFeedNavTitle: 'Open TikTok.com For You feed with your account',
      openInDoomShort: 'Open in DoomScroll PiP',
      tiktokStageLoading: 'Loading TikTok.com feed…',
      doomAlwaysAccountLabel: 'Always open TT Scroller videos in TikTok.com Account mode (requires sign-in)',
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
      tabAccount: 'From Account',
      accountSyncNeedLogin: 'Sign in to your TikTok account to load Saved Videos, Likes, Reposts, or Collections directly.',
      accountSyncSignedAs: 'Connected account: {name}',
      accCatSavedSub: 'Load or fetch new saved videos',
      accCatLikedSub: 'Load or fetch new liked videos',
      accCatRepostsSub: 'Load or fetch new reposts',
      accCatColsTitle: 'My Collections',
      accCatColsSub: 'Scan collections on your account',
      accColsFoundHeader: 'Collections on your TikTok account:',
      accSyncRunning: 'Syncing {cat}: found {n} videos…',
      accSyncDoneAdded: 'Synced! Added {n} new videos.',
      accSyncDoneUpToDate: 'Already up to date (0 new videos).',
      accSyncNeedDesktop: 'Open TT Scroller via its desktop shortcut & sign in to TikTok to sync directly from your account.',
      tabImport: 'Import JSON / TXT',
      tabCapture: 'Reposts & Saved',
      importDesc: 'Import your official TikTok data export (Settings → Account → Download your data → JSON) to load all Saved Videos, Liked Videos, or Reposts at once - or select any .txt file with TikTok links.',
      importFileLabel: 'Select user_data_tiktok.json or .txt file',
      importSelectedBtn: 'Import selected',
      importFoundSummary: 'Found lists in file:',
      importNoVideos: 'No TikTok video links found in this file.',
      importSuccess: 'Imported {n} video(s) into {c} collection(s)!',
      captureDesc: 'TikTok protects Reposts and Saved/Favorites tabs with browser-only signatures. Run this helper on tiktok.com to capture videos as you scroll and send them straight into TikTok Scroller:',
      captureStep1: 'Open your Reposts or Favorites (Saved) tab on tiktok.com in your browser.',
      captureStep2: 'Press F12 → Console, paste the copied script and press Enter (in Chrome, type "allow pasting" first if prompted).',
      captureStep3: 'Scroll down to load videos, then click "Send to App" on the floating bar - your list will appear here automatically!',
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
      modalCookiesHint: 'Leave "No cookies" for public collections. For private collections, Chrome/Edge lock their cookie database while running - use Firefox or export cookies.txt via the "Get cookies.txt LOCALLY" extension.',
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
      doomBtnTitle: 'Режим DoomScroll PiP (поверх всех окон)',
      doomBtnLabel: 'DoomScroll PiP',
      doomDialogTitle: 'Режим DoomScroll PiP',
      doomStatusOff: 'PiP выключен',
      doomStatusRunning: 'PiP активен (поверх окон)',
      doomStatusLocked: 'PiP заблокирован (сквозь клики)',
      doomLaunchBtn: 'Запустить PiP',
      doomCloseBtn: 'Закрыть PiP',
      doomSourceLabel: 'Источник видео',
      doomEngineLabel: 'Движок PiP',
      doomEngineNative: 'Нативный PiP браузера (Chromium)',
      doomEngineTauri: 'Кастомный оверлей (Rust + Tauri v2) (Recommended)',
      doomTauriReady: 'Бинарник Rust + Tauri v2 найден и готов к запуску!',
      doomTauriMissing: 'Ещё не собран: запустите pip-tauri/Build-TauriPiP.bat или скачайте tt-doomscroll-pip.exe из GitHub Actions и положите в папку pip-tauri/.',
      doomSourceFeed: 'Лента TikTok (без входа)',
      doomSourceLive: 'TikTok.com Рекомендации (ваш аккаунт)',
      doomSourceCollection: 'Текущая коллекция',
      tiktokAccountTitle: 'Аккаунт TikTok',
      tiktokAccountNotSigned: 'Вход не выполнен',
      tiktokAccountSigned: 'Сессия сохранена (можно открыть вашу ленту)',
      tiktokLoginBtn: 'Войти в TikTok',
      tiktokLogoutBtn: 'Выйти',
      tiktokLoginOpened: 'Открыто окно входа TikTok. Войдите в аккаунт и закройте окно.',
      tiktokLoggedOut: 'Сессия TikTok очищена',
      accountsDialogTitle: 'Аккаунты TikTok',
      addAccountBtn: '+ Добавить аккаунт TikTok',
      accountsHint: 'У каждого аккаунта своя изолированная сессия. DoomScroll PiP сразу использует активный аккаунт; для смены встроенной вкладки TikTok.com перезапустите приложение.',
      accountActive: 'Активен',
      accountSwitched: 'Переключено на {name}',
      accountDeleted: 'Аккаунт удален',
      hkDragResize: 'Зажать + ЛКМ двигать / ПКМ размер / Колёсико листать',
      hkCloseAll: 'Закрыть все окна PiP',
      doomRegionLabel: 'Регион ленты',
      doomOpacityLabel: 'Прозрачность PiP',
      doomDynOpacityLabel: 'Dynamic opacity (прозрачность при наведении)',
      doomDynHoverLabel: 'Прозрачность при наведении',
      doomDynIdleLabel: 'Прозрачность без наведения',
      doomDynInLockLabel: 'Включить в режиме Lock',
      doomDynInUnlockedLabel: 'Включить в режиме Unlocked',
      doomAutoScrollGroup: 'Настройки автоскролла',
      doomAutoScrollLabel: 'Автоскролл (следующее видео по окончании)',
      doomAutoScrollPicturesLabel: 'Auto scroll pictures (автопролистывание картинок)',
      doomAutoSkipLivesLabel: 'Автоскип завершенных стримов (LIVE)',
      hkResetTitle: 'Сбросить по умолчанию',
      gridViewTitle: 'Крупные значки (G)',
      refreshThumbsTitle: 'Подгрузить / обновить обложки видео',
      refreshingThumbs: 'Подгрузка обложек…',
      refreshedThumbs: 'Обновлено обложек и названий: {n}',
      doomCollectionLabel: 'Коллекция для просмотра',
      doomLockLabel: 'Lock (сквозь клики: не выделяется и не перетаскивается)',
      doomLockAndScrollLabel: 'Lock and scroll (скролл колесиком над PiP в режиме Lock без зажатия бинда)',
      doomHotkeysTitle: 'Глобальные бинды (работают в играх и в режиме Lock)',
      hkNext: 'Следующее видео',
      hkPrev: 'Предыдущее видео',
      hkLike: 'Лайк (сохраняет в DoomScroll Likes)',
      hkLock: 'Вкл / Выкл Lock (некликабельность)',
      hkPlayPause: 'Пауза / Воспроизведение',
      doomHotkeysHint: 'Нажмите на любой бинд и зажмите нужную комбинацию (например, Ctrl+Alt+L или F8). Esc - отмена.',
      hkPressKeys: 'Нажмите клавиши…',
      doomLaunched: 'DoomScroll PiP запущен!',
      doomClosed: 'DoomScroll PiP закрыт',
      updatesBtnTitle: 'Установка и обновления (yt-dlp, Node.js, приложение)',
      updatesDialogTitle: 'Установка и обновления',
      checkingStatus: 'Проверка…',
      installUpdateYtDlpBtn: 'Установить / Обновить',
      installUpdateNodeBtn: 'Установить / Обновить',
      installUpdateTauriPipBtn: 'Установить / Обновить',
      tauriPipInstalled: 'Установлено (готово)',
      tauriPipUpdated: 'Rust + Tauri PiP установлен!',
      tauriPipFailed: 'Ошибка установки Rust PiP: {err}',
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
      resizeHandleTitle: 'Потяните, чтобы увеличить или уменьшить плеер (двойной клик - сброс)',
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
      railPip: 'PiP',
      openInDoomTitle: 'Открыть текущее видео в DoomScroll PiP',
      openedInDoomToast: 'Открыто в DoomScroll PiP',
      tiktokFeedNavBtn: 'Лента TikTok.com (Аккаунт)',
      tiktokFeedNavTitle: 'Открыть ленту TikTok.com с вашим аккаунтом',
      openInDoomShort: 'Открыть в DoomScroll PiP',
      tiktokStageLoading: 'Загрузка ленты TikTok.com…',
      doomAlwaysAccountLabel: 'Всегда открывать видео из TT Scroller в режиме аккаунта TikTok.com (нужен вход)',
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
      tabAccount: 'Из аккаунта',
      accountSyncNeedLogin: 'Войдите в аккаунт TikTok, чтобы загружать Сохраненные, Лайки, Репосты или Коллекции напрямую.',
      accountSyncSignedAs: 'Подключен аккаунт: {name}',
      accCatSavedSub: 'Загрузить или подгрузить новые сохраненные',
      accCatLikedSub: 'Загрузить или подгрузить новые лайки',
      accCatRepostsSub: 'Загрузить или подгрузить новые репосты',
      accCatColsTitle: 'Мои коллекции',
      accCatColsSub: 'Найти коллекции на вашем аккаунте',
      accColsFoundHeader: 'Коллекции на вашем аккаунте TikTok:',
      accSyncRunning: 'Синхронизация ({cat}): найдено {n} видео…',
      accSyncDoneAdded: 'Готово! Добавлено новых видео: {n}.',
      accSyncDoneUpToDate: 'Все актуально (новых видео нет).',
      accSyncNeedDesktop: 'Запустите TT Scroller с ярлыка и войдите в аккаунт TikTok для прямой подгрузки.',
      tabImport: 'Импорт JSON / TXT',
      tabCapture: 'Репосты и Сохранённые',
      importDesc: 'Загрузите официальный экспорт данных TikTok (Настройки → Аккаунт → Скачать ваши данные → JSON), чтобы сразу добавить все Сохранённые видео, Лайки или Репосты - либо выберите любой .txt файл со ссылками.',
      importFileLabel: 'Выберите user_data_tiktok.json или .txt файл',
      importSelectedBtn: 'Импортировать выбранное',
      importFoundSummary: 'Найдены списки в файле:',
      importNoVideos: 'В этом файле не найдено ссылок на видео TikTok.',
      importSuccess: 'Импортировано видео: {n} (коллекций: {c})!',
      captureDesc: 'TikTok защищает вкладки «Репосты» и «Избранное» браузерной подписью. Запустите этот помощник на вкладке tiktok.com - он соберёт видео при прокрутке и отправит их прямо в программу:',
      captureStep1: 'Откройте свою вкладку «Репосты» или «Избранное» (Сохранённые) на сайте tiktok.com в браузере.',
      captureStep2: 'Нажмите F12 → Console, вставьте скопированный скрипт и нажмите Enter (в Chrome сначала введите «allow pasting», если попросит).',
      captureStep3: 'Прокрутите список вниз и нажмите «Send to App» на плавающей панели - список сразу появится здесь!',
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
      modalCookiesHint: 'Если коллекция публичная - оставьте «Без cookies». Для приватной коллекции Chrome/Edge блокируют свою базу cookies, пока открыты - используйте Firefox или экспортируйте cookies.txt расширением Get cookies.txt LOCALLY.',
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
    if (typeof renderTikTokAccount === 'function' && lastTikTokAccount) {
      renderTikTokAccount(lastTikTokAccount.hasSession, lastTikTokAccount.account);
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
    window.TTTogether?.onLanguageChanged?.();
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
    desktopTitlebar: document.getElementById('desktopTitlebar'),
    desktopTitleDragLeft: document.getElementById('desktopTitleDragLeft'),
    desktopTitleDragArea: document.getElementById('desktopTitleDragArea'),
    desktopTbSep: document.getElementById('desktopTbSep'),
    desktopTbCrumb: document.getElementById('desktopTbCrumb'),
    winMinBtn: document.getElementById('winMinBtn'),
    winMaxBtn: document.getElementById('winMaxBtn'),
    winCloseBtn: document.getElementById('winCloseBtn'),
    toggleGridViewBtn: document.getElementById('toggleGridViewBtn'),
    refreshThumbsBtn: document.getElementById('refreshThumbsBtn'),
    gridView: document.getElementById('gridView'),
    gridSpacer: document.getElementById('gridSpacer'),
    gridViewport: document.getElementById('gridViewport'),
    sidebar: document.getElementById('sidebar'),
    tiktokLiveModeBtn: document.getElementById('tiktokLiveModeBtn'),
    tiktokAccountStage: document.getElementById('tiktokAccountStage'),
    tiktokStageMount: document.getElementById('tiktokStageMount'),
    tiktokStageOpenPipBtn: document.getElementById('tiktokStageOpenPipBtn'),
    doomAlwaysTikTokAccountToggle: document.getElementById('doomAlwaysTikTokAccountToggle'),
    doomAlwaysAccountRow: document.getElementById('doomAlwaysAccountRow'),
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
    installUpdateTauriPipBtn: document.getElementById('installUpdateTauriPipBtn'),
    checkAppUpdateBtn: document.getElementById('checkAppUpdateBtn'),
    applyAppUpdateBtn: document.getElementById('applyAppUpdateBtn'),
    ytDlpStatusText: document.getElementById('ytDlpStatusText'),
    nodeStatusText: document.getElementById('nodeStatusText'),
    tauriPipStatusText: document.getElementById('tauriPipStatusText'),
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
    openInDoomBtn: document.getElementById('openInDoomBtn'),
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
    accountSyncUserLabel: document.getElementById('accountSyncUserLabel'),
    accountSyncLoginBtn: document.getElementById('accountSyncLoginBtn'),
    accountCatGrid: document.getElementById('accountCatGrid'),
    accountColsBox: document.getElementById('accountColsBox'),
    accountColsList: document.getElementById('accountColsList'),
    accountSyncStatus: document.getElementById('accountSyncStatus'),
    accountSyncStatusText: document.getElementById('accountSyncStatusText'),
    accountSyncStopBtn: document.getElementById('accountSyncStopBtn'),

    helpDialog: document.getElementById('helpDialog'),
    doomScrollBtn: document.getElementById('doomScrollBtn'),
    quickLaunchDoomBtn: document.getElementById('quickLaunchDoomBtn'),
    topbarAccountPill: document.getElementById('topbarAccountPill'),
    accountsDialog: document.getElementById('accountsDialog'),
    accountsList: document.getElementById('accountsList'),
    addNewAccountBtn: document.getElementById('addNewAccountBtn'),
    topbarAccountAvatar: document.getElementById('topbarAccountAvatar'),
    topbarAccountFallback: document.getElementById('topbarAccountFallback'),
    topbarAccountName: document.getElementById('topbarAccountName'),
    tiktokAccountAvatar: document.getElementById('tiktokAccountAvatar'),
    tiktokAccountFallback: document.getElementById('tiktokAccountFallback'),
    tiktokAccountTitle: document.getElementById('tiktokAccountTitle'),
    doomScrollDialog: document.getElementById('doomScrollDialog'),
    doomStatusDot: document.getElementById('doomStatusDot'),
    doomStatusLabel: document.getElementById('doomStatusLabel'),
    doomLaunchBtn: document.getElementById('doomLaunchBtn'),
    doomCloseBtn: document.getElementById('doomCloseBtn'),
    doomEngineSelect: document.getElementById('doomEngineSelect'),
    doomEngineHint: document.getElementById('doomEngineHint'),
    doomSourceSelect: document.getElementById('doomSourceSelect'),
    doomRegionField: document.getElementById('doomRegionField'),
    doomRegionSelect: document.getElementById('doomRegionSelect'),
    doomCollectionField: document.getElementById('doomCollectionField'),
    doomCollectionSelect: document.getElementById('doomCollectionSelect'),
    doomOpacitySlider: document.getElementById('doomOpacitySlider'),
    doomOpacityValue: document.getElementById('doomOpacityValue'),
    doomDynOpacityToggle: document.getElementById('doomDynOpacityToggle'),
    doomDynOpacitySettings: document.getElementById('doomDynOpacitySettings'),
    doomDynHoverSlider: document.getElementById('doomDynHoverSlider'),
    doomDynHoverValue: document.getElementById('doomDynHoverValue'),
    doomDynIdleSlider: document.getElementById('doomDynIdleSlider'),
    doomDynIdleValue: document.getElementById('doomDynIdleValue'),
    doomDynInLockToggle: document.getElementById('doomDynInLockToggle'),
    doomDynInUnlockedToggle: document.getElementById('doomDynInUnlockedToggle'),
    doomAutoScrollToggle: document.getElementById('doomAutoScrollToggle'),
    doomAutoScrollPicturesToggle: document.getElementById('doomAutoScrollPicturesToggle'),
    doomAutoSkipLivesToggle: document.getElementById('doomAutoSkipLivesToggle'),
    doomLockToggle: document.getElementById('doomLockToggle'),
    doomLockAndScrollToggle: document.getElementById('doomLockAndScrollToggle'),
    tiktokAccountStatus: document.getElementById('tiktokAccountStatus'),
    tiktokLoginBtn: document.getElementById('tiktokLoginBtn'),
    tiktokLogoutBtn: document.getElementById('tiktokLogoutBtn'),
    doomPipVideo: document.getElementById('doomPipVideo'),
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

      if (autoSelect && !state.activeCollection) {
        if (window.__ttEmbeddedTikTok) {
          enterTikTokAccountStage();
        } else if (state.collections.length > 0) {
          const savedId = data.lastCollectionId || localStorage.getItem('tt_last_collection_id');
          const target = state.collections.find((c) => c.id === savedId) || state.collections[0];
          await selectCollection(target.id);
        }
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

  async function selectCollection(collectionId, targetIndex = null) {
    if (typeof exitTikTokAccountStage === 'function') exitTikTokAccountStage();
    closeEventSource();
    try {
      const data = await apiFetch(`/api/collections/${encodeURIComponent(collectionId)}`);
      state.activeCollection = data.collection;
      localStorage.setItem('tt_last_collection_id', data.collection.id);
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
        const resumeIdx = Number.isInteger(targetIndex)
          ? Math.max(0, Math.min(targetIndex, data.collection.videos.length - 1))
          : Math.min(data.collection.lastIndex || 0, data.collection.videos.length - 1);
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
      if (el.toggleGridViewBtn) el.toggleGridViewBtn.hidden = true;
      if (el.desktopTbSep) el.desktopTbSep.hidden = true;
      if (el.desktopTbCrumb) el.desktopTbCrumb.textContent = '';
      setGridView(false);
      el.welcomeState.hidden = false;
      el.playerArea.hidden = true;
      return;
    }
    el.activeCollectionTitle.textContent = col.title || t('defaultCollectionName');
    el.activeCollectionTitle.title = col.url || col.title;
    el.activeCollectionActions.hidden = false;
    if (el.desktopTbSep) el.desktopTbSep.hidden = false;
    if (el.desktopTbCrumb) el.desktopTbCrumb.textContent = col.title || t('defaultCollectionName');
    el.positionTotal.textContent = String(col.videos.length);
    if (state.gridMode) setGridView(true);
    window.TTTogether?.onLocalCollectionChanged?.();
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
      if (el.gridView) el.gridView.scrollTop = 0;
    }
    renderVirtualRows();
    if (state.gridMode) renderGridRows();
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

      let thumb;
      if (v.thumbnail) {
        const img = document.createElement('img');
        img.className = 'video-row-thumb';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = '';
        img.src = `/api/thumb?url=${encodeURIComponent(v.thumbnail)}`;
        img.onerror = () => {
          const ph = document.createElement('div');
          ph.className = 'video-row-thumb';
          img.replaceWith(ph);
        };
        thumb = img;
      } else {
        thumb = document.createElement('div');
        thumb.className = 'video-row-thumb';
      }

      const info = document.createElement('div');
      info.className = 'video-row-info';

      const title = document.createElement('div');
      title.className = 'video-row-title';
      const cleanTitle = (v.title && !/^(Video|Видео)\s*#\d+$/i.test(v.title.trim()))
        ? v.title
        : (v.description || (v.author ? `@${v.author}` : t('videoFallbackTitle', { n: origIdx + 1 })));
      title.textContent = cleanTitle;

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
    scheduleEnrichVisible(state.filteredIndices.slice(start, end));
  }

  // -------------------------------------------------------------------------
  // Automatic Background Enrichment (±20 videos outward from active video)
  // -------------------------------------------------------------------------
  let enrichTimer = null;
  let enrichRunId = 0;
  const enrichRequested = new Set();

  function getAroundActiveIndices(radius = 20) {
    if (!state.activeCollection || state.filteredIndices.length === 0) return [];
    let centerPos = state.filteredIndices.indexOf(state.currentIndex);
    if (centerPos < 0) {
      if (state.gridMode && el.gridView) {
        const { cols, rowStep } = getGridMetrics();
        centerPos = Math.max(0, Math.floor(el.gridView.scrollTop / rowStep) * cols);
      } else if (el.virtualList) {
        centerPos = Math.max(0, Math.floor(el.virtualList.scrollTop / ROW_HEIGHT));
      } else {
        centerPos = 0;
      }
    }
    const total = state.filteredIndices.length;
    const out = [];
    const seen = new Set();
    const pushPos = (p) => {
      if (p < 0 || p >= total) return;
      const origIdx = state.filteredIndices[p];
      if (!seen.has(origIdx)) {
        seen.add(origIdx);
        out.push(origIdx);
      }
    };
    pushPos(centerPos);
    for (let d = 1; d <= radius; d++) {
      pushPos(centerPos + d);
      pushPos(centerPos - d);
    }
    return out;
  }

  function applyEnrichedUpdates(colId, list) {
    if (state.activeCollection?.id !== colId || !Array.isArray(list) || list.length === 0) return;
    for (const u of list) {
      const v = state.activeCollection.videos[u.index];
      if (!v) continue;
      if (u.title) v.title = u.title;
      if (u.description) v.description = u.description;
      if (u.author) v.author = u.author;
      if (u.authorName) v.authorName = u.authorName;
      if (u.thumbnail) v.thumbnail = u.thumbnail;
      if (u.duration != null) v.duration = u.duration;
      if (u.viewCount != null) v.viewCount = u.viewCount;
      if (u.likeCount != null) v.likeCount = u.likeCount;
    }
    renderVirtualRows();
    if (state.gridMode) renderGridRows();
  }

  function scheduleEnrichAroundActive() {
    if (!state.activeCollection) return;
    const colId = state.activeCollection.id;
    const around = getAroundActiveIndices(20);
    const needed = [];
    for (const idx of around) {
      const v = state.activeCollection.videos[idx];
      if (!v) continue;
      const key = `${colId}:${idx}`;
      if (enrichRequested.has(key)) continue;
      const isPlaceholder = !v.title || /^(Video|Видео)\s*#\d+$/i.test(v.title.trim());
      if (isPlaceholder || !v.thumbnail) {
        needed.push(idx);
      }
    }
    if (needed.length === 0) return;

    clearTimeout(enrichTimer);
    const myRunId = ++enrichRunId;
    enrichTimer = setTimeout(async () => {
      for (let offset = 0; offset < needed.length; offset += 4) {
        if (myRunId !== enrichRunId || state.activeCollection?.id !== colId) return;
        const chunk = needed.slice(offset, offset + 4);
        for (const idx of chunk) enrichRequested.add(`${colId}:${idx}`);
        try {
          const res = await apiFetch(`/api/collections/${encodeURIComponent(colId)}/enrich-meta`, {
            method: 'POST',
            body: JSON.stringify({ indices: chunk }),
          });
          if (myRunId !== enrichRunId || state.activeCollection?.id !== colId) return;
          applyEnrichedUpdates(colId, res.updated);
        } catch {}
      }
    }, 400);
  }

  function scheduleEnrichVisible() {
    scheduleEnrichAroundActive();
  }

  // -------------------------------------------------------------------------
  // Large Thumbnails Grid View (replaces sidebar list & expands left sidebar)
  // -------------------------------------------------------------------------
  state.gridMode = localStorage.getItem('tt_grid_mode') === '1';

  function setGridView(enabled) {
    state.gridMode = Boolean(enabled) && Boolean(state.activeCollection);
    localStorage.setItem('tt_grid_mode', state.gridMode ? '1' : '0');
    if (el.sidebar) el.sidebar.classList.toggle('grid-expanded', state.gridMode);
    if (el.virtualList) el.virtualList.hidden = state.gridMode;
    if (el.gridView) el.gridView.hidden = !state.gridMode;
    if (el.toggleGridViewBtn) el.toggleGridViewBtn.setAttribute('aria-pressed', state.gridMode ? 'true' : 'false');
    if (state.gridMode) {
      requestAnimationFrame(() => {
        renderGridRows();
        const pos = state.filteredIndices.indexOf(state.currentIndex);
        if (pos >= 0 && el.gridView) {
          const { cols, rowStep } = getGridMetrics();
          const row = Math.floor(pos / cols);
          el.gridView.scrollTop = Math.max(0, row * rowStep - 100);
          renderGridRows();
        }
      });
    } else {
      if (el.virtualList) {
        el.virtualList.classList.remove('view-entering');
        void el.virtualList.offsetWidth;
        el.virtualList.classList.add('view-entering');
      }
      scrollActiveRowIntoView();
    }
  }

  function getGridMetrics() {
    const gap = 8;
    const targetSidebarW = Math.min(
      Math.round(window.innerWidth * 0.52),
      Math.min(620, Math.max(440, Math.round(window.innerWidth * 0.44)))
    );
    const measuredW = el.gridView?.clientWidth || 0;
    const effectiveW = Math.max(measuredW, targetSidebarW);
    const availW = Math.max(260, effectiveW - 20);
    const cols = Math.max(2, Math.min(4, Math.floor((availW + gap) / 132)));
    const cardW = Math.floor((availW - gap * (cols - 1)) / cols);
    const cardH = Math.round(cardW * 1.48);
    return { cols, gap, cardW, cardH, rowStep: cardH + gap };
  }

  function renderGridRows() {
    if (!state.gridMode || !state.activeCollection || !el.gridView || !el.gridSpacer || !el.gridViewport) return;
    const total = state.filteredIndices.length;
    const { cols, gap, cardH, rowStep } = getGridMetrics();
    const totalRows = Math.ceil(total / cols);
    el.gridSpacer.style.height = `${Math.max(1, totalRows * rowStep + 40)}px`;

    const scrollTop = el.gridView.scrollTop;
    const viewH = el.gridView.clientHeight || 700;
    const startRow = Math.max(0, Math.floor(scrollTop / rowStep) - 2);
    const endRow = Math.min(totalRows, Math.ceil((scrollTop + viewH) / rowStep) + 2);

    el.gridViewport.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    el.gridViewport.style.transform = `translateY(${startRow * rowStep}px)`;

    const startIdx = startRow * cols;
    const endIdx = Math.min(total, endRow * cols);
    const frag = document.createDocumentFragment();
    const visibleOrigIndices = [];

    for (let i = startIdx; i < endIdx; i++) {
      const origIdx = state.filteredIndices[i];
      const v = state.activeCollection.videos[origIdx];
      if (!v) continue;
      visibleOrigIndices.push(origIdx);

      const card = document.createElement('div');
      card.className = 'grid-card' + (origIdx === state.currentIndex ? ' active' : '');
      card.style.height = `${cardH}px`;
      card.dataset.index = String(origIdx);

      if (v.thumbnail) {
        const img = document.createElement('img');
        img.className = 'grid-card-thumb';
        img.loading = 'lazy';
        img.alt = '';
        img.src = `/api/thumb?url=${encodeURIComponent(v.thumbnail)}`;
        img.onerror = () => {
          const ph = document.createElement('div');
          ph.className = 'grid-card-placeholder';
          ph.textContent = v.author ? `@${v.author}` : `#${origIdx + 1}`;
          img.replaceWith(ph);
        };
        card.appendChild(img);
      } else {
        const ph = document.createElement('div');
        ph.className = 'grid-card-placeholder';
        ph.textContent = v.author ? `@${v.author}` : `#${origIdx + 1}`;
        card.appendChild(ph);
      }

      const num = document.createElement('span');
      num.className = 'grid-card-num';
      num.textContent = String(origIdx + 1);

      const overlay = document.createElement('div');
      overlay.className = 'grid-card-overlay';

      const titleText = (v.title && !/^(Video|Видео)\s*#\d+$/i.test(v.title.trim()))
        ? v.title
        : (v.description || (v.author ? `@${v.author}` : ''));
      if (titleText) {
        const titleEl = document.createElement('div');
        titleEl.className = 'grid-card-title';
        titleEl.textContent = titleText;
        overlay.appendChild(titleEl);
      }

      const meta = document.createElement('div');
      meta.className = 'grid-card-meta';
      const viewsStr = v.viewCount != null ? `▷ ${formatCount(v.viewCount)}` : (v.likeCount != null ? `♥ ${formatCount(v.likeCount)}` : (v.author ? `@${v.author}` : ''));
      const leftSpan = document.createElement('span');
      leftSpan.textContent = viewsStr;
      meta.appendChild(leftSpan);
      if (v.duration) {
        const durSpan = document.createElement('span');
        durSpan.textContent = formatTime(v.duration);
        meta.appendChild(durSpan);
      }
      overlay.appendChild(meta);

      card.append(num, overlay);
      frag.appendChild(card);
    }

    el.gridViewport.innerHTML = '';
    el.gridViewport.appendChild(frag);
    scheduleEnrichVisible(visibleOrigIndices);
  }

  if (el.toggleGridViewBtn) {
    el.toggleGridViewBtn.addEventListener('click', () => setGridView(!state.gridMode));
  }

  if (el.refreshThumbsBtn) {
    el.refreshThumbsBtn.addEventListener('click', async () => {
      if (!state.activeCollection || state.filteredIndices.length === 0) return;
      const colId = state.activeCollection.id;
      const myRunId = ++enrichRunId;
      el.refreshThumbsBtn.disabled = true;
      showToast(t('refreshingThumbs'), 2500);

      // Force-refresh 20 videos before + active + 20 videos after, radiating outward from active video
      const allBatch = getAroundActiveIndices(20);
      let totalLoaded = 0;
      try {
        for (let offset = 0; offset < allBatch.length; offset += 4) {
          if (myRunId !== enrichRunId || state.activeCollection?.id !== colId) break;
          const chunk = allBatch.slice(offset, offset + 4);
          const res = await apiFetch(`/api/collections/${encodeURIComponent(colId)}/enrich-meta`, {
            method: 'POST',
            body: JSON.stringify({ indices: chunk, force: true }),
          });
          const list = Array.isArray(res.updated) ? res.updated : [];
          totalLoaded += list.length;
          applyEnrichedUpdates(colId, list);
        }
        showToast(t('refreshedThumbs', { n: totalLoaded }), 2800);
      } catch (err) {
        showToast(err.message, 3500);
      } finally {
        el.refreshThumbsBtn.disabled = false;
      }
    });
  }
  if (el.gridView) {
    el.gridView.addEventListener('scroll', () => renderGridRows(), { passive: true });
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(() => {
        if (state.gridMode) renderGridRows();
      }).observe(el.gridView);
    }
    window.addEventListener('resize', () => {
      if (state.gridMode) renderGridRows();
    });
  }
  if (el.gridViewport) {
    el.gridViewport.addEventListener('click', (e) => {
      const card = e.target.closest('.grid-card');
      if (!card) return;
      const idx = Number(card.dataset.index);
      if (Number.isInteger(idx)) {
        playVideoAt(idx);
        renderGridRows();
      }
    });
  }

  // When hosted inside MediaSource Hub iframe (?hub=1), bridge embedded TikTok Account stage via postMessage!
  if (new URLSearchParams(window.location.search).get('hub') === '1' && window.parent !== window) {
    window.__ttEmbeddedTikTok = true;
    window.__ttWinCtrl = (cmd) => {
      window.parent.postMessage({ type: 'tt-hub-ctrl', cmd }, '*');
    };
  }

  // Custom Antigravity-style Desktop Titlebar Controls (ONLY when hosted inside TT_APP_MODE=1)
  const isDesktopMode = Boolean(window.__ttDesktop && typeof window.__ttWinCtrl === 'function');
  if (isDesktopMode && el.desktopTitlebar) {
    document.body.classList.add('is-desktop');
    el.desktopTitlebar.hidden = false;
    const triggerWin = (act) => {
      if (typeof window.__ttWinCtrl === 'function') {
        window.__ttWinCtrl(act);
      } else if (act === 'close') {
        window.close();
      }
    };
    for (const dragEl of [el.desktopTitleDragLeft, el.desktopTitleDragArea]) {
      if (!dragEl) continue;
      dragEl.addEventListener('mousedown', (e) => {
        if (e.button === 0 && !e.target.closest('button')) triggerWin('drag');
      });
      dragEl.addEventListener('dblclick', (e) => {
        if (!e.target.closest('button')) triggerWin('max');
      });
    }
    el.winMinBtn?.addEventListener('click', () => triggerWin('min'));
    el.winMaxBtn?.addEventListener('click', () => triggerWin('max'));
    el.winCloseBtn?.addEventListener('click', () => triggerWin('close'));
  }

  function scrollActiveRowIntoView() {
    if (state.currentIndex < 0) return;
    const pos = state.filteredIndices.indexOf(state.currentIndex);
    if (pos === -1) return;
    if (state.gridMode && el.gridView) {
      const { cols, rowStep } = getGridMetrics();
      const row = Math.floor(pos / cols);
      const top = row * rowStep;
      const viewHeight = el.gridView.clientHeight || 500;
      const curScroll = el.gridView.scrollTop;
      if (top < curScroll || top + rowStep > curScroll + viewHeight) {
        el.gridView.scrollTop = Math.max(0, top - viewHeight / 2 + rowStep / 2);
      }
      renderGridRows();
      return;
    }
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
    if (el.openTikTokBtn) el.openTikTokBtn.href = video.url || '#';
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
    if (window.TTTogether?.isConnected?.() && !window.TTTogether.canLocalScroll(true)) return;
    if (state.tiktokAccountMode) exitTikTokAccountStage();
    const col = state.activeCollection;
    if (!col || index < 0 || index >= col.videos.length) return;
    state.togetherRemoteVideo = null;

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

      window.TTTogether?.onLocalVideoChanged?.({
        url: video.url,
        title: video.title || video.description || '',
        author: video.author || '',
        thumbnail: video.thumbnail || '',
        index,
        collectionTitle: col.title || '',
        paused: false,
        currentTime: 0,
      });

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
    if (window.TTTogether?.isConnected?.()) {
      if (!window.TTTogether.canLocalScroll(true)) return;
      if (window.TTTogether.requestRemoteStep?.(delta)) return;
      if (delta > 0 && window.TTTogether.onLocalVideoEnded?.()) return;
    }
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
    if (window.TTTogether?.onLocalVideoEnded?.()) return;
    if (state.autoNext) {
      stepVideo(1);
    }
  });

  el.videoPlayer.addEventListener('error', () => {
    if (!el.videoPlayer.getAttribute('src')) return;
    const video = state.togetherRemoteVideo || state.activeCollection?.videos[state.currentIndex];
    showVideoError(t('decodeError'), video?.url);
  });

  // Lightweight stall & frozen-frame auto-recovery watchdog:
  // Detects BOTH stalled streams (time stopped) AND frozen video surfaces (audio/time playing, 0 new painted frames after minimize/seek!)
  let stallLastTime = -1;
  let stallTicks = 0;
  let lastPaintedFrames = -1;
  let frozenFrameTicks = 0;
  let hardReloadCooldownUntil = 0;

  function forceVideoCompositorRepaint() {
    el.videoPlayer.style.transform = 'translateZ(0.01px)';
    requestAnimationFrame(() => {
      el.videoPlayer.style.transform = '';
    });
  }

  function recoverFrozenVideoFrame(hardReload = false) {
    const v = el.videoPlayer;
    if (!v || !v.getAttribute('src') || state.mediaMode !== 'video') return;
    const wasPaused = v.paused;
    const savedTime = Number.isFinite(v.currentTime) ? v.currentTime : 0;
    forceVideoCompositorRepaint();
    if (hardReload && Date.now() >= hardReloadCooldownUntil) {
      hardReloadCooldownUntil = Date.now() + 6000;
      const curSrc = v.getAttribute('src');
      v.pause();
      v.src = curSrc;
      v.load();
      const onLoaded = () => {
        v.removeEventListener('loadedmetadata', onLoaded);
        try {
          const dur = v.duration;
          v.currentTime = Number.isFinite(dur) && dur > 0 ? Math.min(Math.max(0, savedTime), Math.max(0, dur - 0.15)) : savedTime;
        } catch {}
        if (!wasPaused) v.play().catch(() => {});
      };
      v.addEventListener('loadedmetadata', onLoaded);
      return;
    }
    try {
      v.pause();
      v.currentTime = Math.max(0, savedTime - 0.02);
      if (!wasPaused) v.play().catch(() => {});
    } catch {}
  }

  // Re-kick GPU video surface when restoring from minimize or switching back to this tab
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.mediaMode === 'video' && el.videoPlayer.getAttribute('src')) {
      forceVideoCompositorRepaint();
      if (!el.videoPlayer.paused) {
        const before = el.videoPlayer.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;
        setTimeout(() => {
          if (document.visibilityState !== 'visible' || el.videoPlayer.paused || state.mediaMode !== 'video') return;
          const after = el.videoPlayer.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;
          if (before >= 0 && after === before) {
            recoverFrozenVideoFrame(false);
          }
        }, 450);
      }
    }
  });

  window.addEventListener('focus', () => {
    if (state.mediaMode === 'video' && el.videoPlayer.getAttribute('src') && !el.videoPlayer.paused) {
      forceVideoCompositorRepaint();
    }
  });

  el.videoPlayer.addEventListener('seeked', () => {
    if (state.mediaMode !== 'video' || el.videoPlayer.paused) return;
    forceVideoCompositorRepaint();
    const before = el.videoPlayer.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;
    setTimeout(() => {
      if (el.videoPlayer.paused || state.mediaMode !== 'video' || state.isSeeking) return;
      const after = el.videoPlayer.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;
      if (before >= 0 && after === before) {
        recoverFrozenVideoFrame(false);
      }
    }, 550);
  });

  setInterval(() => {
    if (state.mediaMode !== 'video' || !el.videoPlayer.getAttribute('src') || document.visibilityState !== 'visible') {
      stallTicks = 0;
      frozenFrameTicks = 0;
      return;
    }
    if (el.videoPlayer.paused || el.videoPlayer.ended || state.isSeeking) {
      stallTicks = 0;
      frozenFrameTicks = 0;
      stallLastTime = el.videoPlayer.currentTime;
      lastPaintedFrames = el.videoPlayer.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;
      return;
    }
    const cur = el.videoPlayer.currentTime;
    const frames = el.videoPlayer.getVideoPlaybackQuality?.()?.totalVideoFrames ?? -1;

    // Case 1: Audio/time is advancing, but 0 new video frames were painted (frozen GPU decoder/surface!)
    if (Math.abs(cur - stallLastTime) >= 0.35 && frames >= 0 && lastPaintedFrames >= 0 && frames === lastPaintedFrames) {
      frozenFrameTicks += 1;
      if (frozenFrameTicks === 1) {
        recoverFrozenVideoFrame(false);
      } else if (frozenFrameTicks >= 2) {
        frozenFrameTicks = 0;
        recoverFrozenVideoFrame(true);
      }
      stallLastTime = cur;
      return;
    } else if (frames >= 0 && frames !== lastPaintedFrames) {
      frozenFrameTicks = 0;
      lastPaintedFrames = frames;
    }

    // Case 2: Stream stalled (time is not advancing at all)
    if (Math.abs(cur - stallLastTime) < 0.02) {
      stallTicks += 1;
      if (stallTicks >= 2) {
        stallTicks = 0;
        try {
          const dur = el.videoPlayer.duration;
          const bump = Number.isFinite(dur) && dur > 0 ? Math.min(dur - 0.1, cur + 0.06) : cur + 0.06;
          el.videoPlayer.currentTime = Math.max(0, bump);
          el.videoPlayer.play().catch(() => {});
        } catch {}
      }
    } else {
      stallTicks = 0;
      stallLastTime = cur;
    }
  }, 1500);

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
    if (window.TTTogether?.isConnected?.() && !window.TTTogether.canLocalPause(true)) return;
    if (state.mediaMode === 'photo') {
      if (el.photoAudio && el.photoAudio.getAttribute('src')) {
        if (el.photoAudio.paused) {
          el.photoAudio.play().catch(() => {});
          flashCenter('▶');
          window.TTTogether?.onLocalPlaybackChanged?.({ paused: false, currentTime: el.photoAudio.currentTime, seek: false });
        } else {
          el.photoAudio.pause();
          flashCenter('❚❚');
          window.TTTogether?.onLocalPlaybackChanged?.({ paused: true, currentTime: el.photoAudio.currentTime, seek: false });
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
      window.TTTogether?.onLocalPlaybackChanged?.({ paused: false, currentTime: el.videoPlayer.currentTime, seek: false });
    } else {
      el.videoPlayer.pause();
      flashCenter('❚❚');
      window.TTTogether?.onLocalPlaybackChanged?.({ paused: true, currentTime: el.videoPlayer.currentTime, seek: false });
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
    if (window.TTTogether?.isConnected?.() && !window.TTTogether.canLocalPause(true)) {
      state.isSeeking = false;
      return;
    }
    const dur = media?.duration;
    if (Number.isFinite(dur) && dur > 0) {
      media.currentTime = (Number(el.seekSlider.value) / 1000) * dur;
      window.TTTogether?.onLocalPlaybackChanged?.({ paused: media.paused, currentTime: media.currentTime, seek: true });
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

  // Wheel one-video-at-a-time snap scrolling on the stage (ignore wheel inside drawers)
  el.stage.addEventListener('wheel', (e) => {
    if (el.welcomeState && !el.welcomeState.hidden) return;
    if (el.commentsDrawer && !el.commentsDrawer.hidden && el.commentsDrawer.contains(e.target)) return;
    const tgDrawer = document.getElementById('togetherDrawer');
    if (tgDrawer && !tgDrawer.hidden && tgDrawer.contains(e.target)) return;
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

  function detectAccountSyncCategory(col) {
    if (!col) return null;
    const u = String(col.url || '').toLowerCase();
    const name = String(col.title || '').toLowerCase();
    if (u.startsWith('import://saved') || u.startsWith('account://favorites')) return 'favorites';
    if (u.startsWith('import://liked') || u.startsWith('account://likes')) return 'likes';
    if (u.startsWith('import://reposts') || u.startsWith('account://reposts')) return 'reposts';
    if (col.isManualList || u.startsWith('import://')) {
      if (/saved|favorite|избран|сохранен/.test(name)) return 'favorites';
      if (/liked|лайк|понравив/.test(name)) return 'likes';
      if (/repost|репост/.test(name)) return 'reposts';
    }
    return null;
  }

  function startAccountCategorySync({ cat, mergeColId = '', title = '', url = '', incremental = false }) {
    if (!window.__ttEmbeddedTikTok || typeof window.__ttWinCtrl !== 'function' || !lastTikTokAccount?.hasSession) {
      showToast(t('accSyncNeedDesktop'), 4500);
      return false;
    }
    const user = lastTikTokAccount?.account?.username || '';
    const qs = new URLSearchParams({
      cat,
      user,
      colId: mergeColId || '',
      title: title || '',
      url: url || '',
      inc: incremental ? '1' : '0',
    });
    window.__ttWinCtrl('tiktok-sync?' + qs.toString());
    if (el.accountSyncStatus) el.accountSyncStatus.hidden = false;
    if (el.accountSyncStatusText) el.accountSyncStatusText.textContent = t('accSyncRunning', { cat, n: 0 });
    if (mergeColId && el.loadBanner && el.loadBannerText) {
      el.loadBanner.hidden = false;
      el.loadBannerText.textContent = t('accSyncRunning', { cat, n: 0 });
    }
    return true;
  }

  el.syncCollectionBtn.addEventListener('click', async () => {
    const col = state.activeCollection;
    if (!col) return;
    const accCat = detectAccountSyncCategory(col);
    if (accCat) {
      startAccountCategorySync({
        cat: accCat,
        mergeColId: col.id,
        title: col.title,
        incremental: true,
      });
      return;
    }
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
    if (el.addCollectionDialog.open || el.helpDialog.open || el.updatesDialog?.open || el.imageLightboxDialog?.open || el.doomScrollDialog?.open) return;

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
        el.nodeStatusText.textContent = t('installedVer', { v: s.nodeVersion || '-' });
      }
      if (el.tauriPipStatusText) {
        el.tauriPipStatusText.textContent = s.tauriPipInstalled ? t('tauriPipInstalled') : t('notInstalled');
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

  if (el.installUpdateTauriPipBtn) {
    el.installUpdateTauriPipBtn.addEventListener('click', async () => {
      el.installUpdateTauriPipBtn.disabled = true;
      el.installUpdateTauriPipBtn.textContent = t('working');
      try {
        await apiFetch('/api/tools/tauri-pip', { method: 'POST' });
        if (el.tauriPipStatusText) el.tauriPipStatusText.textContent = t('tauriPipInstalled');
        showToast(t('tauriPipUpdated'), 3500);
      } catch (err) {
        showToast(t('tauriPipFailed', { err: err.message }), 5500);
      } finally {
        el.installUpdateTauriPipBtn.disabled = false;
        el.installUpdateTauriPipBtn.textContent = t('installUpdateTauriPipBtn');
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

  // -------------------------------------------------------------------------
  // DoomScroll PiP Controls, Keybind Recorder & Live SSE Sync
  // -------------------------------------------------------------------------
  let doomLatestState = null;
  let recordingHotkeyKey = null;

  function populateDoomCollectionsDropdown(selectedId) {
    if (!el.doomCollectionSelect) return;
    el.doomCollectionSelect.innerHTML = '';
    for (const c of state.collections) {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.title || t('defaultCollectionName')} (${c.videoCount || 0})`;
      el.doomCollectionSelect.appendChild(opt);
    }
    const targetId = selectedId || state.activeCollection?.id || state.collections[0]?.id || '';
    if (targetId && Array.from(el.doomCollectionSelect.options).some((o) => o.value === targetId)) {
      el.doomCollectionSelect.value = targetId;
    }
  }

  function renderDoomState(st) {
    if (!st) return;
    doomLatestState = st;
    const cfg = st.config || {};

    if (el.doomScrollBtn) {
      el.doomScrollBtn.classList.toggle('is-active', Boolean(st.running));
    }
    if (el.doomStatusDot && el.doomStatusLabel) {
      el.doomStatusDot.className = 'doom-status-dot' + (st.running ? (st.locked ? ' locked' : ' running') : '');
      el.doomStatusLabel.textContent = st.running
        ? (st.locked ? t('doomStatusLocked') : t('doomStatusRunning'))
        : t('doomStatusOff');
    }
    if (el.doomLaunchBtn) el.doomLaunchBtn.hidden = Boolean(st.running);
    if (el.doomCloseBtn) el.doomCloseBtn.hidden = !st.running;

    if (el.doomEngineSelect) el.doomEngineSelect.value = cfg.engine || 'native-pip';
    if (el.doomEngineHint) {
      const isTauri = (cfg.engine || 'native-pip') === 'tauri-rust';
      el.doomEngineHint.hidden = !isTauri;
      if (isTauri) {
        el.doomEngineHint.textContent = st.tauriPipBuilt ? t('doomTauriReady') : t('doomTauriMissing');
      }
    }

    const src = cfg.source || 'feed';
    if (el.doomSourceSelect) el.doomSourceSelect.value = src;
    if (el.doomRegionSelect) el.doomRegionSelect.value = cfg.region || 'US';
    if (el.doomRegionField) el.doomRegionField.hidden = src !== 'feed';
    if (el.doomCollectionField) el.doomCollectionField.hidden = src !== 'collection';
    populateDoomCollectionsDropdown(cfg.collectionId);

    const pct = Math.round((cfg.opacity ?? 0.9) * 100);
    if (el.doomOpacitySlider) el.doomOpacitySlider.value = String(pct);
    if (el.doomOpacityValue) el.doomOpacityValue.textContent = `${pct}%`;

    const dyn = cfg.dynamicOpacity || {};
    const dynEnabled = Boolean(dyn.enabled);
    if (el.doomDynOpacityToggle) el.doomDynOpacityToggle.checked = dynEnabled;
    if (el.doomDynOpacitySettings) el.doomDynOpacitySettings.hidden = !dynEnabled;
    const hoverPct = Math.round((dyn.hoverOpacity ?? 0.25) * 100);
    const idlePct = Math.round((dyn.idleOpacity ?? 0.95) * 100);
    if (el.doomDynHoverSlider) el.doomDynHoverSlider.value = String(hoverPct);
    if (el.doomDynHoverValue) el.doomDynHoverValue.textContent = `${hoverPct}%`;
    if (el.doomDynIdleSlider) el.doomDynIdleSlider.value = String(idlePct);
    if (el.doomDynIdleValue) el.doomDynIdleValue.textContent = `${idlePct}%`;
    if (el.doomDynInLockToggle) el.doomDynInLockToggle.checked = dyn.inLock !== false;
    if (el.doomDynInUnlockedToggle) el.doomDynInUnlockedToggle.checked = Boolean(dyn.inUnlocked);

    if (el.doomAutoScrollToggle) el.doomAutoScrollToggle.checked = Boolean(cfg.autoScroll);
    if (el.doomAutoScrollPicturesToggle) el.doomAutoScrollPicturesToggle.checked = Boolean(cfg.autoScrollPictures);
    if (el.doomAutoSkipLivesToggle) el.doomAutoSkipLivesToggle.checked = cfg.autoSkipEndedLives !== false;
    if (el.doomLockToggle) el.doomLockToggle.checked = Boolean(st.locked);
    if (el.doomLockAndScrollToggle) el.doomLockAndScrollToggle.checked = Boolean(cfg.lockAndScroll);
    if (el.doomAlwaysTikTokAccountToggle) {
      const signedIn = Boolean(lastTikTokAccount?.hasSession);
      el.doomAlwaysTikTokAccountToggle.disabled = !signedIn;
      el.doomAlwaysTikTokAccountToggle.checked = signedIn && Boolean(cfg.alwaysOpenInTikTokAccount);
      if (el.doomAlwaysAccountRow) el.doomAlwaysAccountRow.classList.toggle('is-disabled', !signedIn);
    }

    const hks = cfg.hotkeys || {};
    for (const btn of document.querySelectorAll('#doomScrollDialog .hotkey-btn')) {
      const k = btn.dataset.hk;
      if (k && recordingHotkeyKey !== k) {
        btn.textContent = hks[k] || '-';
      }
    }
  }

  async function patchDoomConfig(patch) {
    try {
      const st = await apiFetch('/api/doomscroll/config', {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      renderDoomState(st);
    } catch (err) {
      showToast(err.message, 3500);
    }
  }

  let lastTikTokAccount = { hasSession: false, account: null };
  function renderTikTokAccount(hasSession, account) {
    lastTikTokAccount = { hasSession: Boolean(hasSession), account: account || null };
    const acc = account && (account.username || account.nickname) ? account : null;
    const displayName = acc ? (acc.nickname || acc.username) : '';
    const handle = acc?.username ? `@${acc.username.replace(/^@/, '')}` : '';
    const avatarSrc = acc?.avatar ? `/api/thumb?url=${encodeURIComponent(acc.avatar)}` : '';
    const initial = (displayName || 'T').charAt(0).toUpperCase();

    if (el.tiktokAccountTitle) {
      el.tiktokAccountTitle.textContent = acc ? displayName : t('tiktokAccountTitle');
    }
    if (el.tiktokAccountStatus) {
      el.tiktokAccountStatus.textContent = acc
        ? (handle && handle !== displayName ? handle : t('tiktokAccountSigned'))
        : (hasSession ? t('tiktokAccountSigned') : t('tiktokAccountNotSigned'));
    }
    if (el.tiktokAccountAvatar && el.tiktokAccountFallback) {
      if (acc && avatarSrc) {
        el.tiktokAccountAvatar.src = avatarSrc;
        el.tiktokAccountAvatar.hidden = false;
        el.tiktokAccountFallback.hidden = true;
        el.tiktokAccountAvatar.onerror = () => {
          el.tiktokAccountAvatar.hidden = true;
          el.tiktokAccountFallback.textContent = initial;
          el.tiktokAccountFallback.hidden = false;
        };
      } else if (acc) {
        el.tiktokAccountAvatar.hidden = true;
        el.tiktokAccountFallback.textContent = initial;
        el.tiktokAccountFallback.hidden = false;
      } else {
        el.tiktokAccountAvatar.hidden = true;
        el.tiktokAccountFallback.hidden = true;
      }
    }
    if (el.tiktokLogoutBtn) {
      el.tiktokLogoutBtn.hidden = !hasSession;
    }
    if (el.doomAlwaysTikTokAccountToggle) {
      el.doomAlwaysTikTokAccountToggle.disabled = !hasSession;
      if (!hasSession) el.doomAlwaysTikTokAccountToggle.checked = false;
      if (el.doomAlwaysAccountRow) el.doomAlwaysAccountRow.classList.toggle('is-disabled', !hasSession);
    }
    if (el.accountSyncUserLabel && el.accountSyncLoginBtn) {
      el.accountSyncLoginBtn.hidden = Boolean(hasSession);
      el.accountSyncUserLabel.textContent = hasSession
        ? t('accountSyncSignedAs', { name: displayName || handle || 'TikTok' })
        : t('accountSyncNeedLogin');
    }
    if (el.accountCatGrid) {
      for (const btn of el.accountCatGrid.querySelectorAll('.account-cat-btn')) {
        btn.disabled = !hasSession;
      }
    }

    if (el.topbarAccountPill) {
      if (acc) {
        el.topbarAccountPill.hidden = false;
        if (el.topbarAccountName) el.topbarAccountName.textContent = displayName;
        if (el.topbarAccountAvatar && el.topbarAccountFallback) {
          if (avatarSrc) {
            el.topbarAccountAvatar.src = avatarSrc;
            el.topbarAccountAvatar.hidden = false;
            el.topbarAccountFallback.hidden = true;
            el.topbarAccountAvatar.onerror = () => {
              el.topbarAccountAvatar.hidden = true;
              el.topbarAccountFallback.textContent = initial;
              el.topbarAccountFallback.hidden = false;
            };
          } else {
            el.topbarAccountAvatar.hidden = true;
            el.topbarAccountFallback.textContent = initial;
            el.topbarAccountFallback.hidden = false;
          }
        }
      } else {
        el.topbarAccountPill.hidden = true;
      }
    }
  }

  async function refreshTikTokAccountStatus() {
    try {
      const res = await apiFetch('/api/tiktok/account');
      renderTikTokAccount(Boolean(res.hasSession), res.account || null);
    } catch {}
  }

  async function renderAccountsDialog() {
    if (!el.accountsList) return;
    try {
      const res = await apiFetch('/api/tiktok/accounts');
      const list = Array.isArray(res.accounts) ? res.accounts : [];
      const activeId = res.activeAccountId || 'default';
      el.accountsList.innerHTML = '';
      if (list.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'tg-empty';
        empty.textContent = t('tiktokAccountNotSigned');
        el.accountsList.appendChild(empty);
        return;
      }
      for (const acc of list) {
        const isActive = acc.id === activeId;
        const row = document.createElement('div');
        row.className = 'account-item-row' + (isActive ? ' active' : '');
        row.onclick = async () => {
          if (isActive) return;
          try {
            const sw = await apiFetch('/api/tiktok/accounts/switch', {
              method: 'POST',
              body: JSON.stringify({ accountId: acc.id }),
            });
            renderTikTokAccount(true, sw.account || acc);
            await renderAccountsDialog();
            showToast(t('accountSwitched', { name: acc.nickname || acc.username || 'Account' }), 2600);
          } catch (err) {
            showToast(err.message, 3500);
          }
        };

        let avEl;
        if (acc.avatar) {
          avEl = document.createElement('img');
          avEl.className = 'account-item-avatar';
          avEl.src = `/api/thumb?url=${encodeURIComponent(acc.avatar)}`;
          avEl.alt = '';
        } else {
          avEl = document.createElement('div');
          avEl.className = 'account-item-avatar';
          avEl.textContent = (acc.nickname || acc.username || 'T').slice(0, 1).toUpperCase();
        }

        const info = document.createElement('div');
        info.className = 'account-item-info';
        const nm = document.createElement('div');
        nm.className = 'account-item-name';
        nm.textContent = acc.nickname || acc.username || 'TikTok Account';
        const un = document.createElement('div');
        un.className = 'account-item-user';
        un.textContent = acc.username ? `@${acc.username}` : '';
        info.append(nm, un);

        row.append(avEl, info);

        if (isActive) {
          const badge = document.createElement('span');
          badge.className = 'account-active-badge';
          badge.textContent = t('accountActive');
          row.appendChild(badge);
        }

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-secondary btn-xs';
        delBtn.textContent = '✕';
        delBtn.title = t('tiktokLogoutBtn');
        delBtn.onclick = async (e) => {
          e.stopPropagation();
          try {
            const r = await apiFetch(`/api/tiktok/accounts/${encodeURIComponent(acc.id)}`, { method: 'DELETE' });
            renderTikTokAccount(Boolean(r.account), r.account || null);
            await renderAccountsDialog();
            showToast(t('accountDeleted'), 2200);
          } catch (err) {
            showToast(err.message, 3500);
          }
        };
        row.appendChild(delBtn);

        el.accountsList.appendChild(row);
      }
    } catch {}
  }

  if (el.topbarAccountPill && el.accountsDialog) {
    el.topbarAccountPill.addEventListener('click', () => {
      el.accountsDialog.showModal();
      renderAccountsDialog();
    });
    el.accountsDialog.addEventListener('close', () => {
      el.accountsDialog.returnValue = '';
    });
  }

  if (el.addNewAccountBtn) {
    el.addNewAccountBtn.addEventListener('click', async () => {
      try {
        await apiFetch('/api/tiktok/accounts/add', { method: 'POST' });
        showToast(t('tiktokLoginOpened'), 4500);
        await renderAccountsDialog();
        setTimeout(() => {
          refreshTikTokAccountStatus();
          if (el.accountsDialog?.open) renderAccountsDialog();
        }, 5000);
      } catch (err) {
        showToast(err.message, 4000);
      }
    });
  }

  if (el.quickLaunchDoomBtn) {
    el.quickLaunchDoomBtn.addEventListener('click', async () => {
      if (state.tiktokAccountMode && window.__ttEmbeddedTikTok && typeof window.__ttWinCtrl === 'function') {
        window.__ttWinCtrl('tiktok-pip');
        showToast(t('openedInDoomToast'), 2200);
        return;
      }
      if (state.activeCollection && state.currentIndex >= 0 && el.openInDoomBtn) {
        el.openInDoomBtn.click();
        return;
      }
      try {
        await apiFetch('/api/doomscroll/launch-tauri', { method: 'POST', body: JSON.stringify({}) });
        showToast(t('doomLaunched'), 2200);
      } catch (err) {
        showToast(err.message, 3500);
      }
    });
  }

  if (el.tiktokLoginBtn) {
    el.tiktokLoginBtn.addEventListener('click', async () => {
      try {
        await apiFetch('/api/tiktok/login', { method: 'POST' });
        showToast(t('tiktokLoginOpened'), 4500);
        setTimeout(refreshTikTokAccountStatus, 4000);
      } catch (err) {
        showToast(err.message, 4000);
      }
    });
  }

  if (el.tiktokLogoutBtn) {
    el.tiktokLogoutBtn.addEventListener('click', async () => {
      try {
        await apiFetch('/api/tiktok/logout', { method: 'POST' });
        await refreshTikTokAccountStatus();
        showToast(t('tiktokLoggedOut'), 2500);
      } catch (err) {
        showToast(err.message, 4000);
      }
    });
  }

  if (el.doomScrollBtn && el.doomScrollDialog) {
    el.doomScrollBtn.addEventListener('click', async () => {
      el.doomScrollDialog.showModal();
      refreshTikTokAccountStatus();
      try {
        const st = await apiFetch('/api/doomscroll/state');
        renderDoomState(st);
      } catch {}
    });
    el.doomScrollDialog.addEventListener('close', () => {
      recordingHotkeyKey = null;
      el.doomScrollDialog.returnValue = '';
    });
  }

  // -------------------------------------------------------------------------
  // Native Borderless DoomScroll PiP Player (requestPictureInPicture + Win32)
  // -------------------------------------------------------------------------
  const doomPlayer = {
    active: false,
    items: [],
    index: -1,
    seenIds: new Set(),
    fetching: false,
    reqId: 0,
  };

  async function doomLoadMoreFeed() {
    if (doomPlayer.fetching) return;
    doomPlayer.fetching = true;
    try {
      const region = el.doomRegionSelect?.value || doomLatestState?.config?.region || 'US';
      const data = await apiFetch(`/api/doomscroll/feed?region=${encodeURIComponent(region)}&count=12`);
      for (const it of (data.items || [])) {
        if (!doomPlayer.seenIds.has(it.id)) {
          doomPlayer.seenIds.add(it.id);
          doomPlayer.items.push(it);
        }
      }
    } catch {}
    finally {
      doomPlayer.fetching = false;
    }
  }

  async function doomPlayIndex(idx) {
    if (idx < 0 || idx >= doomPlayer.items.length || !el.doomPipVideo) return false;
    const reqId = ++doomPlayer.reqId;
    doomPlayer.index = idx;
    const item = doomPlayer.items[idx];
    const source = doomLatestState?.config?.source || el.doomSourceSelect?.value || 'feed';

    if (source === 'feed' && doomPlayer.items.length - idx <= 3) {
      doomLoadMoreFeed();
    }

    let streamUrl = item.streamUrl || '';
    const doomColId = doomPlayer.collectionId || state.activeCollection?.id;
    if (!streamUrl && doomColId && doomColId === state.activeCollection?.id && idx === state.currentIndex && el.videoPlayer.getAttribute('src')) {
      streamUrl = el.videoPlayer.getAttribute('src');
    }
    if (!streamUrl && doomColId) {
      try {
        const res = await apiFetch(`/api/collections/${encodeURIComponent(doomColId)}/video/${idx}`);
        if (reqId !== doomPlayer.reqId) return false;
        if (res.type === 'photo') {
          return doomStep(1);
        }
        streamUrl = res.streamUrl;
      } catch {
        if (reqId !== doomPlayer.reqId) return false;
        return doomStep(1);
      }
    }
    if (!streamUrl || reqId !== doomPlayer.reqId) return false;

    el.doomPipVideo.src = streamUrl;
    el.doomPipVideo.volume = el.videoPlayer.volume;
    el.doomPipVideo.muted = el.videoPlayer.muted;
    el.doomPipVideo.loop = !(doomLatestState?.config?.autoScroll ?? true);

    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: item.title || item.description || 'TikTok',
          artist: item.author ? `@${item.author}` : (item.authorName || 'TikTok'),
        });
      } catch {}
    }

    await new Promise((resolve) => {
      const done = () => {
        el.doomPipVideo.removeEventListener('loadedmetadata', done);
        el.doomPipVideo.removeEventListener('error', done);
        resolve();
      };
      el.doomPipVideo.addEventListener('loadedmetadata', done, { once: true });
      el.doomPipVideo.addEventListener('error', done, { once: true });
      setTimeout(done, 4500);
    });
    if (reqId !== doomPlayer.reqId) return false;
    await el.doomPipVideo.play().catch(() => {});
    return true;
  }

  async function doomStep(delta) {
    if (!doomPlayer.active) return false;
    const nextIdx = doomPlayer.index + delta;
    if (nextIdx < 0) return false;
    const source = doomLatestState?.config?.source || el.doomSourceSelect?.value || 'feed';
    if (nextIdx >= doomPlayer.items.length) {
      if (source === 'feed') {
        await doomLoadMoreFeed();
        if (nextIdx < doomPlayer.items.length) return doomPlayIndex(nextIdx);
      }
      return false;
    }
    return doomPlayIndex(nextIdx);
  }

  async function doomToggleLike() {
    const item = doomPlayer.items[doomPlayer.index];
    if (!item) return;
    try {
      const res = await apiFetch('/api/doomscroll/like', {
        method: 'POST',
        body: JSON.stringify({ video: item }),
      });
      item.liked = Boolean(res.liked);
      showToast(item.liked ? '♥ Saved to DoomScroll Likes' : '♡ Removed from DoomScroll Likes', 1800);
      loadCollectionsList();
    } catch {}
  }

  async function doomStopNativePip() {
    doomPlayer.active = false;
    if (document.pictureInPictureElement === el.doomPipVideo) {
      try { await document.exitPictureInPicture(); } catch {}
    }
    if (el.doomPipVideo) {
      el.doomPipVideo.pause();
      el.doomPipVideo.removeAttribute('src');
      el.doomPipVideo.load();
    }
  }

  if (el.doomPipVideo) {
    el.doomPipVideo.addEventListener('ended', () => {
      if (doomPlayer.active && (doomLatestState?.config?.autoScroll ?? true)) {
        doomStep(1);
      }
    });
    el.doomPipVideo.addEventListener('error', () => {
      if (doomPlayer.active && el.doomPipVideo.getAttribute('src')) {
        setTimeout(() => doomStep(1), 500);
      }
    });
    el.doomPipVideo.addEventListener('leavepictureinpicture', () => {
      if (doomPlayer.active) {
        doomPlayer.active = false;
        el.doomPipVideo.pause();
        el.doomPipVideo.removeAttribute('src');
        el.doomPipVideo.load();
        apiFetch('/api/doomscroll/close', { method: 'POST' }).catch(() => {});
      }
    });
  }

  if (el.doomEngineSelect) {
    el.doomEngineSelect.addEventListener('change', () => {
      patchDoomConfig({ engine: el.doomEngineSelect.value });
    });
  }

  state.tiktokAccountMode = false;

  function syncEmbeddedTikTokBounds() {
    if (!state.tiktokAccountMode || !window.__ttEmbeddedTikTok || typeof window.__ttWinCtrl !== 'function' || !el.tiktokStageMount) {
      return;
    }
    const anyModalOpen = Boolean(document.querySelector('dialog[open]'));
    if (anyModalOpen) {
      window.__ttWinCtrl('tiktok-hide');
      return;
    }
    const r = el.tiktokStageMount.getBoundingClientRect();
    let maxRight = r.right;
    for (const drawerId of ['togetherDrawer', 'commentsDrawer']) {
      const dr = document.getElementById(drawerId);
      if (dr && !dr.hidden) {
        const drRect = dr.getBoundingClientRect();
        if (drRect.width > 0 && drRect.left < maxRight) {
          maxRight = drRect.left;
        }
      }
    }
    const availW = Math.round(maxRight - r.left);
    if (availW >= 180 && r.height >= 100) {
      window.__ttWinCtrl(`tiktok-show?x=${Math.round(r.left)}&y=${Math.round(r.top)}&w=${availW}&h=${Math.round(r.height)}`);
    } else {
      window.__ttWinCtrl('tiktok-hide');
    }
  }

  function enterTikTokAccountStage() {
    if (!el.videoPlayer.paused) el.videoPlayer.pause();
    if (el.photoAudio && !el.photoAudio.paused) el.photoAudio.pause();
    if (!window.__ttEmbeddedTikTok) {
      window.open('https://www.tiktok.com/foryou', '_blank', 'noopener');
      return;
    }
    state.tiktokAccountMode = true;
    el.tiktokLiveModeBtn?.classList.add('active');
    el.welcomeState.hidden = true;
    el.playerArea.hidden = true;
    if (el.tiktokAccountStage) el.tiktokAccountStage.hidden = false;
    if (el.desktopTbCrumb) el.desktopTbCrumb.textContent = t('tiktokFeedNavBtn');
    requestAnimationFrame(() => syncEmbeddedTikTokBounds());
  }

  function exitTikTokAccountStage() {
    if (!state.tiktokAccountMode) return;
    state.tiktokAccountMode = false;
    el.tiktokLiveModeBtn?.classList.remove('active');
    if (el.tiktokAccountStage) el.tiktokAccountStage.hidden = true;
    if (window.__ttEmbeddedTikTok && typeof window.__ttWinCtrl === 'function') {
      window.__ttWinCtrl('tiktok-hide');
    }
    if (state.activeCollection) {
      el.playerArea.hidden = false;
      if (el.desktopTbCrumb) el.desktopTbCrumb.textContent = state.activeCollection.title || t('defaultCollectionName');
    } else {
      el.welcomeState.hidden = false;
    }
  }

  if (el.tiktokLiveModeBtn) {
    el.tiktokLiveModeBtn.addEventListener('click', () => {
      if (state.tiktokAccountMode) exitTikTokAccountStage();
      else enterTikTokAccountStage();
    });
  }

  if (el.tiktokStageOpenPipBtn) {
    el.tiktokStageOpenPipBtn.addEventListener('click', () => {
      if (window.__ttEmbeddedTikTok && typeof window.__ttWinCtrl === 'function') {
        window.__ttWinCtrl('tiktok-pip');
        showToast(t('openedInDoomToast'), 2200);
      }
    });
  }

  if (el.tiktokStageMount && typeof ResizeObserver === 'function') {
    new ResizeObserver(() => syncEmbeddedTikTokBounds()).observe(el.tiktokStageMount);
  }
  window.addEventListener('resize', syncEmbeddedTikTokBounds);
  window.addEventListener('message', (ev) => {
    if (ev.data && ev.data.type === 'ms-tab-activated') {
      requestAnimationFrame(() => syncEmbeddedTikTokBounds());
    }
  });
  // Hide or shrink embedded child webview when dialogs or right-side drawers open so they are never covered
  for (const dlg of document.querySelectorAll('dialog')) {
    const mo = new MutationObserver(() => syncEmbeddedTikTokBounds());
    mo.observe(dlg, { attributes: true, attributeFilter: ['open'] });
    dlg.addEventListener('close', () => syncEmbeddedTikTokBounds());
  }
  for (const drawerId of ['togetherDrawer', 'commentsDrawer']) {
    const dr = document.getElementById(drawerId);
    if (dr) {
      const mo = new MutationObserver(() => syncEmbeddedTikTokBounds());
      mo.observe(dr, { attributes: true, attributeFilter: ['hidden'] });
    }
  }

  if (el.doomAlwaysTikTokAccountToggle) {
    el.doomAlwaysTikTokAccountToggle.addEventListener('change', () => {
      patchDoomConfig({ alwaysOpenInTikTokAccount: el.doomAlwaysTikTokAccountToggle.checked });
    });
  }

  if (el.openInDoomBtn) {
    el.openInDoomBtn.addEventListener('click', async () => {
      if (!state.activeCollection || state.currentIndex < 0) return;
      el.openInDoomBtn.disabled = true;
      try {
        const colId = state.activeCollection.id;
        const idx = state.currentIndex;
        const currentVideo = state.activeCollection.videos?.[idx] || null;
        // Pause main player so audio doesn't overlap
        if (!el.videoPlayer.paused) el.videoPlayer.pause();
        if (el.photoAudio && !el.photoAudio.paused) el.photoAudio.pause();

        // Save exact current index on server so PiP opens on this exact video
        await apiFetch(`/api/collections/${encodeURIComponent(colId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ lastIndex: idx }),
        });

        const alwaysAccount = Boolean(
          lastTikTokAccount?.hasSession &&
          (doomLatestState?.config?.alwaysOpenInTikTokAccount || el.doomAlwaysTikTokAccountToggle?.checked)
        );

        // If "Always open in TikTok.com Account mode" is enabled & user is signed in -> open video URL in tiktok-live PiP!
        if (alwaysAccount && currentVideo?.url) {
          await patchDoomConfig({ source: 'tiktok-live' });
          const st = await apiFetch('/api/doomscroll/launch-tauri', {
            method: 'POST',
            body: JSON.stringify({ targetUrl: currentVideo.url }),
          });
          renderDoomState(st);
          showToast(t('openedInDoomToast'), 2200);
          return;
        }

        const engine = doomLatestState?.config?.engine || el.doomEngineSelect?.value || 'tauri-rust';
        await patchDoomConfig({ source: 'collection', collectionId: colId });

        if (doomLatestState?.running && doomLatestState?.config?.source === 'collection') {
          if (doomPlayer.active) {
            doomPlayer.items = state.activeCollection.videos || [];
            doomPlayer.collectionId = colId;
            await doomPlayIndex(idx);
          } else {
            await apiFetch('/api/doomscroll/command', {
              method: 'POST',
              body: JSON.stringify({ command: 'jumpTo', collectionId: colId, index: idx }),
            });
          }
          showToast(t('openedInDoomToast'), 2000);
          return;
        }

        // Launch DoomScroll PiP directly on this collection & video
        if (engine === 'tauri-rust' && doomLatestState?.tauriPipBuilt !== false) {
          const st = await apiFetch('/api/doomscroll/launch-tauri', { method: 'POST' });
          renderDoomState(st);
          showToast(t('openedInDoomToast'), 2200);
        } else {
          // Reuse existing Launch PiP flow for Native Browser PiP
          if (el.doomSourceSelect) el.doomSourceSelect.value = 'collection';
          populateDoomCollectionsDropdown(colId);
          el.doomLaunchBtn?.click();
        }
      } catch (err) {
        showToast(err.message, 4000);
      } finally {
        el.openInDoomBtn.disabled = false;
      }
    });
  }

  if (el.doomLaunchBtn) {
    el.doomLaunchBtn.addEventListener('click', async () => {
      el.doomLaunchBtn.disabled = true;
      try {
        const engine = el.doomEngineSelect?.value || 'native-pip';
        const source = el.doomSourceSelect.value;
        const selectedColId = el.doomCollectionSelect?.value || state.activeCollection?.id || null;
        const patch = {
          engine,
          source,
          region: el.doomRegionSelect.value,
          collectionId: selectedColId,
        };
        await patchDoomConfig(patch);

        // Option 2: Custom Borderless Overlay (Rust + Tauri v2)
        if (engine === 'tauri-rust') {
          if (!el.videoPlayer.paused) el.videoPlayer.pause();
          const st = await apiFetch('/api/doomscroll/launch-tauri', { method: 'POST' });
          renderDoomState(st);
          el.doomScrollDialog.close('launch');
          showToast(t('doomLaunched'), 2500);
          return;
        }

        // Logged-in TikTok.com For You uses frameless app window; Feed & Collection use TRUE Native Borderless PiP!
        if (source === 'tiktok-live' || !document.pictureInPictureEnabled || !el.doomPipVideo) {
          const st = await apiFetch('/api/doomscroll/launch', { method: 'POST' });
          renderDoomState(st);
          showToast(t('doomLaunched'), 2500);
          return;
        }

        // Pause main player so audio doesn't overlap
        if (!el.videoPlayer.paused) el.videoPlayer.pause();

        doomPlayer.items = [];
        doomPlayer.seenIds.clear();
        doomPlayer.index = -1;
        doomPlayer.active = true;

        let startIdx = 0;
        if (source === 'collection' && selectedColId) {
          let targetCol = state.activeCollection?.id === selectedColId ? state.activeCollection : null;
          if (!targetCol) {
            const colData = await apiFetch(`/api/collections/${encodeURIComponent(selectedColId)}`);
            targetCol = colData.collection;
          }
          if (targetCol?.videos?.length) {
            doomPlayer.items = targetCol.videos;
            doomPlayer.collectionId = targetCol.id;
            startIdx = Math.max(0, (state.activeCollection?.id === targetCol.id && state.currentIndex >= 0) ? state.currentIndex : (targetCol.lastIndex || 0));
          }
        } else {
          doomPlayer.collectionId = null;
          await doomLoadMoreFeed();
        }

        if (doomPlayer.items.length === 0) {
          doomPlayer.active = false;
          throw new Error('No videos available for DoomScroll PiP');
        }

        await doomPlayIndex(startIdx);
        await el.doomPipVideo.requestPictureInPicture();

        if ('mediaSession' in navigator) {
          try {
            navigator.mediaSession.setActionHandler('nexttrack', () => doomStep(1));
            navigator.mediaSession.setActionHandler('previoustrack', () => doomStep(-1));
          } catch {}
        }

        // Attach Win32 helper to Chromium's native PiP HWND for Opacity, Click-Through Lock, Win+D immunity & Global Hotkeys!
        const st = await apiFetch('/api/doomscroll/attach-native-pip', { method: 'POST' });
        renderDoomState(st);
        el.doomScrollDialog.close('launch');
        showToast(t('doomLaunched'), 2500);
      } catch (err) {
        doomPlayer.active = false;
        showToast(err.message, 4500);
      } finally {
        el.doomLaunchBtn.disabled = false;
      }
    });
  }

  if (el.doomCloseBtn) {
    el.doomCloseBtn.addEventListener('click', async () => {
      try {
        await doomStopNativePip();
        await apiFetch('/api/doomscroll/close', { method: 'POST' });
        showToast(t('doomClosed'), 2000);
      } catch {}
    });
  }

  if (el.doomSourceSelect) {
    el.doomSourceSelect.addEventListener('change', () => {
      const source = el.doomSourceSelect.value;
      if (el.doomRegionField) el.doomRegionField.hidden = source !== 'feed';
      if (el.doomCollectionField) el.doomCollectionField.hidden = source !== 'collection';
      populateDoomCollectionsDropdown(el.doomCollectionSelect?.value || state.activeCollection?.id);
      patchDoomConfig({ source, collectionId: el.doomCollectionSelect?.value || state.activeCollection?.id || null });
    });
  }

  if (el.doomCollectionSelect) {
    el.doomCollectionSelect.addEventListener('change', () => {
      patchDoomConfig({ collectionId: el.doomCollectionSelect.value });
    });
  }

  if (el.doomRegionSelect) {
    el.doomRegionSelect.addEventListener('change', () => {
      patchDoomConfig({ region: el.doomRegionSelect.value });
    });
  }

  if (el.doomOpacitySlider) {
    el.doomOpacitySlider.addEventListener('input', () => {
      const pct = Number(el.doomOpacitySlider.value);
      if (el.doomOpacityValue) el.doomOpacityValue.textContent = `${pct}%`;
      patchDoomConfig({ opacity: pct / 100 });
    });
  }

  if (el.doomDynOpacityToggle) {
    el.doomDynOpacityToggle.addEventListener('change', () => {
      if (el.doomDynOpacitySettings) el.doomDynOpacitySettings.hidden = !el.doomDynOpacityToggle.checked;
      patchDoomConfig({ dynamicOpacity: { enabled: el.doomDynOpacityToggle.checked } });
    });
  }

  if (el.doomDynHoverSlider) {
    el.doomDynHoverSlider.addEventListener('input', () => {
      const pct = Number(el.doomDynHoverSlider.value);
      if (el.doomDynHoverValue) el.doomDynHoverValue.textContent = `${pct}%`;
      patchDoomConfig({ dynamicOpacity: { hoverOpacity: pct / 100 } });
    });
  }

  if (el.doomDynIdleSlider) {
    el.doomDynIdleSlider.addEventListener('input', () => {
      const pct = Number(el.doomDynIdleSlider.value);
      if (el.doomDynIdleValue) el.doomDynIdleValue.textContent = `${pct}%`;
      patchDoomConfig({ dynamicOpacity: { idleOpacity: pct / 100 } });
    });
  }

  if (el.doomDynInLockToggle) {
    el.doomDynInLockToggle.addEventListener('change', () => {
      patchDoomConfig({ dynamicOpacity: { inLock: el.doomDynInLockToggle.checked } });
    });
  }

  if (el.doomDynInUnlockedToggle) {
    el.doomDynInUnlockedToggle.addEventListener('change', () => {
      patchDoomConfig({ dynamicOpacity: { inUnlocked: el.doomDynInUnlockedToggle.checked } });
    });
  }

  if (el.doomAutoScrollToggle) {
    el.doomAutoScrollToggle.addEventListener('change', () => {
      patchDoomConfig({ autoScroll: el.doomAutoScrollToggle.checked });
    });
  }

  if (el.doomAutoScrollPicturesToggle) {
    el.doomAutoScrollPicturesToggle.addEventListener('change', () => {
      patchDoomConfig({ autoScrollPictures: el.doomAutoScrollPicturesToggle.checked });
    });
  }

  if (el.doomAutoSkipLivesToggle) {
    el.doomAutoSkipLivesToggle.addEventListener('change', () => {
      patchDoomConfig({ autoSkipEndedLives: el.doomAutoSkipLivesToggle.checked });
    });
  }

  if (el.doomLockToggle) {
    el.doomLockToggle.addEventListener('change', () => {
      patchDoomConfig({ locked: el.doomLockToggle.checked });
    });
  }

  if (el.doomLockAndScrollToggle) {
    el.doomLockAndScrollToggle.addEventListener('change', () => {
      patchDoomConfig({ lockAndScroll: el.doomLockAndScrollToggle.checked });
    });
  }

  const DEFAULT_DOOM_HOTKEYS = {
    next: 'Ctrl+Alt+Down',
    prev: 'Ctrl+Alt+Up',
    like: 'Ctrl+Alt+K',
    lock: 'Ctrl+Alt+L',
    playPause: 'Ctrl+Alt+Space',
    dragResize: 'Ctrl+Alt',
    closeAll: 'Ctrl+Alt+X',
  };

  // Interactive Global Hotkey Recorder (uses physical e.code so Russian/any keyboard layout works!)
  function keyEventToCombo(e) {
    const code = e.code || '';
    if (['ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'ShiftLeft', 'ShiftRight', 'MetaLeft', 'MetaRight'].includes(code)) {
      return null;
    }
    const parts = [];
    if (e.ctrlKey) parts.push('Ctrl');
    if (e.altKey) parts.push('Alt');
    if (e.shiftKey) parts.push('Shift');

    let name = '';
    if (code === 'Space') name = 'Space';
    else if (code.startsWith('Arrow')) name = code.slice(5);
    else if (/^Key([A-Z])$/.test(code)) name = code.slice(3);
    else if (/^Digit([0-9])$/.test(code)) name = code.slice(5);
    else if (/^Numpad([0-9])$/.test(code)) name = code.slice(6);
    else if (/^F([1-9]|1[0-2])$/.test(code)) name = code;
    else if (['Enter', 'Tab', 'Backspace', 'Delete', 'Insert', 'Home', 'End', 'PageUp', 'PageDown'].includes(code)) name = code;
    else {
      // Fallback for unusual keyboards
      const key = e.key || '';
      if (/^F([1-9]|1[0-2])$/i.test(key)) name = key.toUpperCase();
      else if (/^[a-z0-9]$/i.test(key)) name = key.toUpperCase();
      else return null;
    }

    // Require at least one modifier unless it's an F-key (to avoid hijacking normal typing!)
    if (parts.length === 0 && !/^F([1-9]|1[0-2])$/.test(name)) return null;
    parts.push(name);
    return parts.join('+');
  }

  if (el.doomScrollDialog) {
    let pendingModsCombo = '';

    const stopRecording = () => {
      recordingHotkeyKey = null;
      pendingModsCombo = '';
      for (const b of el.doomScrollDialog.querySelectorAll('.hotkey-btn')) b.classList.remove('recording');
    };

    el.doomScrollDialog.addEventListener('click', (e) => {
      const resetBtn = e.target.closest('.hotkey-reset-btn');
      if (resetBtn && resetBtn.dataset.hkReset) {
        const k = resetBtn.dataset.hkReset;
        if (DEFAULT_DOOM_HOTKEYS[k]) {
          stopRecording();
          patchDoomConfig({ hotkeys: { [k]: DEFAULT_DOOM_HOTKEYS[k] } });
        }
        return;
      }

      const btn = e.target.closest('.hotkey-btn');
      if (!btn || !btn.dataset.hk) return;
      stopRecording();
      recordingHotkeyKey = btn.dataset.hk;
      btn.classList.add('recording');
      btn.textContent = t('hkPressKeys');
    });

    // Capture on window so Alt/Ctrl browser menus & Russian layout never break recording
    window.addEventListener('keydown', (e) => {
      if (!recordingHotkeyKey || !el.doomScrollDialog.open) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      if (e.code === 'Escape' || e.key === 'Escape') {
        stopRecording();
        renderDoomState(doomLatestState);
        return;
      }

      // Allow modifier-only hold binds (e.g. Alt, Ctrl+Alt, Shift+Alt) for dragResize
      if (recordingHotkeyKey === 'dragResize' && ['ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
        const mods = [];
        if (e.ctrlKey) mods.push('Ctrl');
        if (e.altKey) mods.push('Alt');
        if (e.shiftKey) mods.push('Shift');
        pendingModsCombo = mods.join('+');
        const activeBtn = el.doomScrollDialog.querySelector('.hotkey-btn.recording');
        if (activeBtn && pendingModsCombo) activeBtn.textContent = pendingModsCombo;
        return;
      }

      const combo = keyEventToCombo(e);
      if (!combo) return;
      const targetKey = recordingHotkeyKey;
      stopRecording();
      patchDoomConfig({ hotkeys: { [targetKey]: combo } });
    }, true);

    window.addEventListener('keyup', (e) => {
      if (recordingHotkeyKey !== 'dragResize' || !pendingModsCombo || !el.doomScrollDialog.open) return;
      if (!e.ctrlKey && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        e.stopPropagation();
        const combo = pendingModsCombo;
        stopRecording();
        patchDoomConfig({ hotkeys: { dragResize: combo } });
      }
    }, true);
  }

  function renderAccountCollectionsList(cols) {
    if (!el.accountColsBox || !el.accountColsList) return;
    const list = Array.isArray(cols) ? cols : [];
    el.accountColsBox.hidden = list.length === 0;
    el.accountColsList.innerHTML = '';
    for (const c of list) {
      const row = document.createElement('div');
      row.className = 'account-col-row';
      const label = document.createElement('span');
      label.textContent = c.count != null ? `${c.name} (${c.count})` : c.name;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary btn-sm';
      btn.textContent = t('loadBtn');
      btn.addEventListener('click', () => {
        if (c.url) {
          startAccountCategorySync({ cat: 'collection-url', title: c.name, url: c.url, incremental: false });
        }
      });
      row.append(label, btn);
      el.accountColsList.appendChild(row);
    }
  }

  if (el.accountSyncLoginBtn) {
    el.accountSyncLoginBtn.addEventListener('click', () => el.tiktokLoginBtn?.click());
  }

  if (el.accountSyncStopBtn) {
    el.accountSyncStopBtn.addEventListener('click', () => {
      if (typeof window.__ttWinCtrl === 'function') window.__ttWinCtrl('tiktok-sync-stop');
      if (el.accountSyncStatus) el.accountSyncStatus.hidden = true;
      if (el.loadBanner) el.loadBanner.hidden = true;
    });
  }

  if (el.accountCatGrid) {
    el.accountCatGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.account-cat-btn');
      if (!btn || btn.disabled) return;
      const cat = btn.dataset.accCat;
      if (!cat) return;
      const titles = {
        favorites: t('catSaved'),
        likes: t('catLiked'),
        reposts: t('catReposts'),
        collections: t('accCatColsTitle'),
      };
      // If user already has a matching Saved/Liked/Reposts collection, merge & prepend new videos into it!
      const existing = cat !== 'collections'
        ? state.collections.find((c) => detectAccountSyncCategory(c) === cat)
        : null;
      startAccountCategorySync({
        cat,
        mergeColId: existing?.id || '',
        title: existing?.title || titles[cat] || 'TikTok',
        incremental: Boolean(existing),
      });
    });
  }

  // Subscribe to DoomScroll live state & global hotkey commands
  try {
    const doomEs = new EventSource('/api/doomscroll/events');
    doomEs.addEventListener('tiktok-account-collections', (ev) => {
      try {
        const d = JSON.parse(ev.data);
        renderAccountCollectionsList(d.collections || []);
      } catch {}
    });
    doomEs.addEventListener('tiktok-sync', async (ev) => {
      try {
        const d = JSON.parse(ev.data);
        if (d.status === 'running') {
          const msg = t('accSyncRunning', { cat: d.category || '', n: d.scanned || 0 });
          if (el.accountSyncStatus) el.accountSyncStatus.hidden = false;
          if (el.accountSyncStatusText) el.accountSyncStatusText.textContent = msg;
          if (el.loadBanner && el.loadBannerText && !el.loadBanner.hidden) el.loadBannerText.textContent = msg;
        } else if (d.status === 'done') {
          if (el.accountSyncStatus) el.accountSyncStatus.hidden = true;
          if (el.loadBanner) el.loadBanner.hidden = true;
          if (d.category === 'collections') {
            const r = await apiFetch('/api/tiktok/account-collections').catch(() => ({ collections: [] }));
            renderAccountCollectionsList(r.collections || []);
            return;
          }
          await loadCollectionsList();
          if (d.collectionId) {
            if (state.activeCollection?.id === d.collectionId) {
              await selectCollection(d.collectionId, 0);
            } else if (!state.activeCollection) {
              await selectCollection(d.collectionId, 0);
            }
          }
          const added = Number(d.added) || 0;
          showToast(added > 0 ? t('accSyncDoneAdded', { n: added }) : t('accSyncDoneUpToDate'), 3500);
        } else if (d.status === 'error') {
          if (el.accountSyncStatus) el.accountSyncStatus.hidden = true;
          if (el.loadBanner) el.loadBanner.hidden = true;
          showToast(d.message || 'Sync error', 4000);
        }
      } catch {}
    });
    doomEs.addEventListener('state', (ev) => {
      try {
        const st = JSON.parse(ev.data);
        renderDoomState(st);
        if (el.doomPipVideo && doomPlayer.active) {
          el.doomPipVideo.loop = !(st.config?.autoScroll ?? true);
        }
      } catch {}
    });
    doomEs.addEventListener('tiktok-account', (ev) => {
      try {
        const d = JSON.parse(ev.data);
        renderTikTokAccount(Boolean(d.hasSession), d.account || null);
      } catch {}
    });
    doomEs.addEventListener('together-live', (ev) => {
      try {
        const d = JSON.parse(ev.data);
        if (!d || !d.url || !state.tiktokAccountMode) return;
        const prev = state.tiktokLiveVideo;
        const urlChanged = !prev || prev.url !== d.url;
        const pauseChanged = !urlChanged && prev && Boolean(prev.paused) !== Boolean(d.paused);
        state.tiktokLiveVideo = {
          url: d.url,
          title: d.title || '',
          author: d.author || '',
          thumbnail: '',
          paused: Boolean(d.paused),
          loop: true,
          loading: false,
          currentTime: typeof d.currentTime === 'number' ? d.currentTime : 0,
          upcoming: Array.isArray(d.upcoming) ? d.upcoming : [],
          reportedAt: Date.now(),
          source: 'tiktok-live',
        };
        if (urlChanged) {
          window.TTTogether?.onLocalVideoChanged?.(state.tiktokLiveVideo);
        } else if (pauseChanged && Date.now() >= (state.tiktokLiveRemoteUntil || 0)) {
          window.TTTogether?.onLocalPlaybackChanged?.({
            paused: Boolean(d.paused),
            currentTime: state.tiktokLiveVideo.currentTime,
            seek: true,
          });
        }
      } catch {}
    });
    doomEs.addEventListener('command', async (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.command === 'openInApp') {
          setGridView(false);
          if (data.collectionId && Number.isInteger(data.index)) {
            if (state.activeCollection?.id === data.collectionId) {
              await playVideoAt(data.index);
            } else {
              await selectCollection(data.collectionId, data.index);
            }
            window.focus();
            showToast(t('doomOpenedInApp') || 'Opened in TT Scroller', 2000);
          } else if (data.video?.url) {
            window.open(data.video.url, '_blank', 'noopener');
          }
          return;
        }
        if (!doomPlayer.active) return;
        if (data.command === 'next') doomStep(1);
        else if (data.command === 'prev') doomStep(-1);
        else if (data.command === 'like') doomToggleLike();
        else if (data.command === 'playPause' && el.doomPipVideo) {
          if (el.doomPipVideo.paused) el.doomPipVideo.play().catch(() => {});
          else el.doomPipVideo.pause();
        } else if (data.command === 'close') {
          doomStopNativePip();
        }
      } catch {}
    });
  } catch {}

  if (el.imageLightboxDialog) {
    el.imageLightboxDialog.addEventListener('close', () => {
      el.imageLightboxDialog.returnValue = '';
    });
  }

  // -------------------------------------------------------------------------
  // Bridge for TikTok Together (public/together.js)
  // -------------------------------------------------------------------------
  async function playRemoteTogetherUrl(remoteVideo) {
    if (!remoteVideo || !remoteVideo.url) return;
    if (state.tiktokAccountMode) exitTikTokAccountStage();
    const reqId = ++state.loadRequestId;
    state.togetherRemoteVideo = remoteVideo;

    el.welcomeState.hidden = true;
    el.playerArea.hidden = false;
    releaseCurrentVideo();
    updateVideoMetaUI(remoteVideo);
    showStageLoading(t('loadingVideo'));

    try {
      const data = await apiFetch(`/api/resolve-url?url=${encodeURIComponent(remoteVideo.url)}`);
      if (reqId !== state.loadRequestId) return;

      const merged = {
        ...remoteVideo,
        title: data.meta?.title || remoteVideo.title || '',
        description: data.meta?.description || remoteVideo.description || '',
        author: data.meta?.author || remoteVideo.author || '',
        authorName: data.meta?.authorName || remoteVideo.authorName || '',
        thumbnail: data.meta?.thumbnail || remoteVideo.thumbnail || '',
        likeCount: data.meta?.likeCount ?? remoteVideo.likeCount,
        viewCount: data.meta?.viewCount ?? remoteVideo.viewCount,
      };
      state.togetherRemoteVideo = merged;
      updateVideoMetaUI(merged);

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
          if (!remoteVideo.paused) el.photoAudio.play().catch(() => {});
        }
        return;
      }

      state.mediaMode = 'video';
      el.photoCarousel.hidden = true;
      el.videoPlayer.hidden = false;
      el.videoPlayer.src = data.streamUrl;
      el.videoPlayer.playbackRate = SPEEDS[state.speedIdx];
      el.videoPlayer.loop = typeof remoteVideo.loop === 'boolean' ? remoteVideo.loop : !state.autoNext;
      const onReadySnap = () => {
        el.videoPlayer.removeEventListener('canplay', onReadySnap);
        window.TTTogether?.onRemoteMediaReady?.();
      };
      el.videoPlayer.addEventListener('canplay', onReadySnap);
      if (typeof remoteVideo.currentTime === 'number' && remoteVideo.currentTime > 0.3) {
        el.videoPlayer.currentTime = remoteVideo.currentTime;
      }
      if (remoteVideo.paused) {
        el.videoPlayer.pause();
        el.videoLoading.hidden = true;
        updatePlayIcons();
      } else {
        el.videoPlayer.play().catch(() => {
          // If browser blocks unmuted autoplay on guest, mute & start playing so it never desyncs!
          el.videoPlayer.muted = true;
          updateMuteIcons();
          el.videoPlayer.play().catch(() => {
            el.videoLoading.hidden = true;
            updatePlayIcons();
          });
        });
      }
    } catch (err) {
      if (reqId !== state.loadRequestId) return;
      showVideoError(err.message, remoteVideo.url);
    }
  }

  function sendTikTokLiveCmd(payload) {
    state.tiktokLiveRemoteUntil = Date.now() + 1200;
    fetch('/api/together/tiktok-live-cmd', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  }

  let togetherPreloadEl = null;
  let lastPrefetchedKey = '';

  function prefetchTogetherUrls(urls) {
    if (!Array.isArray(urls) || urls.length === 0) return;
    const clean = urls.filter((u) => typeof u === 'string' && /^https?:\/\//i.test(u)).slice(0, 3);
    if (clean.length === 0) return;
    const key = clean.join('|');
    if (key === lastPrefetchedKey) return;
    lastPrefetchedKey = key;

    fetch('/api/prefetch-urls', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ urls: clean }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const first = data?.preloaded?.[0];
        if (!first || !first.streamUrl) return;
        // Pre-buffer the very next video's initial bytes into browser cache for near-instant start!
        if (!togetherPreloadEl) {
          togetherPreloadEl = document.createElement('video');
          togetherPreloadEl.muted = true;
          togetherPreloadEl.preload = 'auto';
          togetherPreloadEl.style.display = 'none';
          document.body.appendChild(togetherPreloadEl);
        }
        if (togetherPreloadEl.getAttribute('src') !== first.streamUrl) {
          togetherPreloadEl.src = first.streamUrl;
          try { togetherPreloadEl.load(); } catch {}
        }
      })
      .catch(() => {});
  }

  window.TTTogetherBridge = {
    showToast,
    sendTikTokLiveReaction: (emoji, senderName) => {
      if (!state.tiktokAccountMode) return;
      fetch('/api/together/tiktok-live-cmd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cmd: 'reaction', emoji, senderName }),
      }).catch(() => {});
    },
    prefetchRemoteUrls: prefetchTogetherUrls,
    getUpcomingUrls: () => {
      if (state.tiktokAccountMode && Array.isArray(state.tiktokLiveVideo?.upcoming)) {
        return state.tiktokLiveVideo.upcoming.slice(0, 3);
      }
      const col = state.activeCollection;
      if (!col || !Array.isArray(col.videos) || state.currentIndex < 0) return [];
      const out = [];
      for (let offset = 1; offset <= 3; offset++) {
        const v = col.videos[state.currentIndex + offset];
        if (v && v.url) out.push(v.url);
      }
      return out;
    },
    stepLocalVideo: (delta) => {
      if (state.tiktokAccountMode) {
        sendTikTokLiveCmd({ cmd: 'step', delta });
        return;
      }
      stepVideo(delta);
    },
    getAccountName: () => {
      const txt = el.topbarAccountName?.textContent?.trim();
      return txt || '';
    },
    getCurrentVideo: () => {
      if (state.tiktokAccountMode && state.tiktokLiveVideo && state.tiktokLiveVideo.url) {
        const live = state.tiktokLiveVideo;
        const extra = live.paused ? 0 : Math.min(2.5, Math.max(0, (Date.now() - (live.reportedAt || Date.now())) / 1000));
        return { ...live, currentTime: (live.currentTime || 0) + extra };
      }
      const isLoading = !el.videoLoading.hidden || (state.mediaMode === 'video' && el.videoPlayer.readyState < 2);
      if (state.togetherRemoteVideo && state.togetherRemoteVideo.url) {
        return {
          ...state.togetherRemoteVideo,
          paused: el.videoPlayer.paused,
          loop: el.videoPlayer.loop,
          loading: isLoading,
          currentTime: el.videoPlayer.currentTime || 0,
        };
      }
      const col = state.activeCollection;
      const v = col?.videos?.[state.currentIndex];
      if (!v || !v.url) return null;
      return {
        url: v.url,
        title: v.title || v.description || '',
        author: v.author || '',
        thumbnail: v.thumbnail || '',
        index: state.currentIndex,
        collectionTitle: col.title || '',
        paused: el.videoPlayer.paused,
        loop: el.videoPlayer.loop,
        loading: isLoading,
        currentTime: el.videoPlayer.currentTime || 0,
      };
    },
    getActiveCollectionSnapshot: () => {
      const col = state.activeCollection;
      if (!col || !Array.isArray(col.videos) || col.videos.length === 0) return null;
      const start = Math.max(0, state.currentIndex - 60);
      const end = Math.min(col.videos.length, start + 220);
      const items = [];
      for (let i = start; i < end; i++) {
        const v = col.videos[i];
        items.push({
          index: i,
          url: v.url,
          title: v.title || v.description || `Video #${i + 1}`,
          author: v.author || '',
          thumbnail: v.thumbnail || '',
        });
      }
      return { title: col.title || 'Collection', total: col.videos.length, items };
    },
    playRemoteUrl: playRemoteTogetherUrl,
    applyRemotePlayback: ({ paused, loop, currentTime, seek }) => {
      if (state.tiktokAccountMode) {
        sendTikTokLiveCmd({ cmd: 'playback', paused: Boolean(paused), currentTime, seek: Boolean(seek) });
        if (state.tiktokLiveVideo) {
          state.tiktokLiveVideo.paused = Boolean(paused);
          if (typeof currentTime === 'number') state.tiktokLiveVideo.currentTime = currentTime;
        }
        return;
      }
      const media = state.mediaMode === 'photo' ? el.photoAudio : el.videoPlayer;
      if (!media || !media.getAttribute('src')) return;
      if (typeof loop === 'boolean' && state.mediaMode === 'video') {
        media.loop = loop;
      }
      const baseRate = SPEEDS[state.speedIdx] || 1;
      if (typeof currentTime === 'number' && Number.isFinite(currentTime) && media.readyState >= 1) {
        const dur = media.duration;
        const clamped = Number.isFinite(dur) && dur > 0 ? Math.min(Math.max(0, currentTime), Math.max(0, dur - 0.15)) : Math.max(0, currentTime);
        const signedDrift = clamped - (media.currentTime || 0); // >0 means guest is behind host
        const absDrift = Math.abs(signedDrift);
        const now = Date.now();
        const canHardSeek = now >= (state.lastTogetherHardSeekAt || 0) + 3800;

        if (seek) {
          if (absDrift > 0.25) {
            try { media.currentTime = clamped; state.lastTogetherHardSeekAt = now; } catch {}
          }
          if (state.mediaMode === 'video') media.playbackRate = baseRate;
        } else if (absDrift > 2.6 && canHardSeek) {
          // Large desync (>2.6s): hard seek once with cooldown so it never causes a buffering loop
          try { media.currentTime = clamped; state.lastTogetherHardSeekAt = now; } catch {}
          if (state.mediaMode === 'video') media.playbackRate = baseRate;
        } else if (!paused && state.mediaMode === 'video' && absDrift > 0.4 && absDrift <= 2.6) {
          // Smooth zero-buffering speed catch-up!
          media.playbackRate = signedDrift > 0 ? Math.min(1.12, baseRate * 1.08) : Math.max(0.88, baseRate * 0.93);
        } else if (state.mediaMode === 'video' && media.playbackRate !== baseRate) {
          media.playbackRate = baseRate;
        }
      }
      if (paused) {
        if (!media.paused) {
          media.pause();
          flashCenter('❚❚');
        }
      } else {
        if (media.paused) {
          media.play().catch(() => {
            if (state.mediaMode === 'video') {
              media.muted = true;
              updateMuteIcons();
              media.play().catch(() => {});
            }
          });
          flashCenter('▶');
        }
      }
      updatePlayIcons();
    },
  };

  // Initial Load
  applyLanguage(currentLang);
  refreshTikTokAccountStatus();
  loadCollectionsList({ autoSelect: true });
})();
