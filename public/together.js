'use strict';

(() => {
  // -------------------------------------------------------------------------
  // TikTok Together - Hybrid P2P (WebRTC DataChannel + Redundant MQTT Signaling
  // & Auto-Fallback) + Custom WebSocket Relay / LAN / Radmin VPN
  // -------------------------------------------------------------------------
  const PUBLIC_MQTT_BROKERS = [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt',
  ];

  const ICE_SERVERS = [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun.cloudflare.com:3478' },
  ];

  const REACTION_EMOJIS = ['😂', '🔥', '💀', '❤️', '🤯', '👏', '😭', '👀'];

  const TG_I18N = {
    en: {
      togetherBtn: 'Together',
      togetherTitle: 'TikTok Together',
      yourName: 'Your nickname',
      namePlaceholder: 'Your name…',
      createRoom: 'Create Room',
      joinRoom: 'Join',
      roomCodePlaceholder: 'Room code (e.g. TT-4829)',
      connSectionTitle: 'Connection Mode (P2P / Relay / LAN)',
      connModeP2P: 'P2P Direct + Auto Fallback (Recommended, no VPN)',
      connModeCustom: 'Custom Relay / Radmin VPN / LAN IP',
      customRelayPlaceholder: 'ws://26.x.x.x:47833 or wss://your-relay...',
      lanRelayStart: 'Start LAN / Radmin Relay',
      lanRelayStop: 'Stop LAN Relay',
      lanRelayHint: 'Share one of these addresses with your friend (they pick Custom Relay mode):',
      copyCode: 'Copy',
      copied: 'Copied!',
      leaveRoom: 'Leave',
      tabRoomQueue: 'Room & Queue',
      tabCollection: 'Collection',
      tabSettings: 'Host Controls',
      participants: 'Participants',
      hostBadge: 'Host',
      youBadge: 'You',
      reactionsLabel: 'Quick Reactions',
      queueAddTitle: 'Add to Queue',
      queueUrlPlaceholder: 'Paste TikTok video URL…',
      queueAddBtn: '+ Add',
      queueCurrentBtn: '+ Current video',
      queueEmpty: 'Queue is empty. Paste a TikTok link or pick from the collection.',
      queueHeading: 'Shared Queue',
      queueDisabledMsg: 'Host disabled adding to the queue.',
      collectionHiddenMsg: 'Host disabled browsing their collection.',
      collectionEmptyMsg: 'Host has no active collection selected yet.',
      collectionSearchPlaceholder: 'Search shared collection…',
      playNow: 'Play',
      addQueueShort: '+ Queue',
      permScrollLabel: 'Who can scroll / switch videos',
      permPauseLabel: 'Who can pause / play / seek',
      permFeedLabel: 'Active feed source',
      permQueueLabel: 'Who can add videos to Queue',
      permBrowseLabel: 'Allow participants to view & pick from active collection',
      permHostOnly: 'Host only',
      permEveryone: 'Everyone',
      permDisabled: 'Disabled',
      permFeedHost: "Host's feed / collection",
      permFeedQueue: 'Shared Queue only',
      permFeedPeer: "{name}'s feed",
      guestReadOnlyHint: 'Only the Host can change room permissions.',
      statusConnecting: 'Connecting…',
      statusP2P: 'P2P Direct',
      statusRelay: 'Auto Relay',
      statusCustom: 'Custom Relay',
      roomCreated: 'Room {code} created!',
      roomJoined: 'Joined room {code}!',
      peerJoined: '{name} joined the room',
      peerLeft: '{name} left the room',
      noPermScroll: 'Only the Host can switch videos right now',
      noPermPause: 'Only the Host can pause or seek right now',
      noPermQueue: 'You do not have permission to add to the queue',
      queuedToast: 'Added to shared queue!',
      invalidUrl: 'Paste a valid TikTok URL (https://...)',
      enterCode: 'Enter a room code like TT-4829',
      addedBy: 'by {name}',
      nowPlayingFromQueue: 'Playing from Queue',
      queueFabTitle: 'Add current video to Together Queue',
      peerPaused: '⏸ {name} paused',
      peerResumed: '▶ {name} resumed',
    },
    ru: {
      togetherBtn: 'Вместе',
      togetherTitle: 'TikTok Together',
      yourName: 'Ваш никнейм',
      namePlaceholder: 'Ваше имя…',
      createRoom: 'Создать комнату',
      joinRoom: 'Войти',
      roomCodePlaceholder: 'Код комнаты (напр. TT-4829)',
      connSectionTitle: 'Способ подключения (P2P / Relay / LAN)',
      connModeP2P: 'P2P напрямую + Авто-резерв (без VPN)',
      connModeCustom: 'Свой Relay / Radmin VPN / LAN IP',
      customRelayPlaceholder: 'ws://26.x.x.x:47833 или wss://...',
      lanRelayStart: 'Запустить LAN / Radmin Relay',
      lanRelayStop: 'Остановить LAN Relay',
      lanRelayHint: 'Скиньте один из этих адресов другу (он выберет режим Свой Relay):',
      copyCode: 'Копировать',
      copied: 'Скопировано!',
      leaveRoom: 'Выйти',
      tabRoomQueue: 'Комната и очередь',
      tabCollection: 'Коллекция',
      tabSettings: 'Настройки хоста',
      participants: 'Участники',
      hostBadge: 'Хост',
      youBadge: 'Вы',
      reactionsLabel: 'Быстрые реакции',
      queueAddTitle: 'Закинуть видео в очередь',
      queueUrlPlaceholder: 'Вставьте ссылку на TikTok…',
      queueAddBtn: '+ Добавить',
      queueCurrentBtn: '+ Текущее видео',
      queueEmpty: 'Очередь пуста. Вставьте ссылку на TikTok или выберите видео из коллекции.',
      queueHeading: 'Общая очередь',
      queueDisabledMsg: 'Хост отключил добавление видео в очередь.',
      collectionHiddenMsg: 'Хост скрыл просмотр своей коллекции.',
      collectionEmptyMsg: 'У хоста пока не выбрана коллекция.',
      collectionSearchPlaceholder: 'Поиск по коллекции хоста…',
      playNow: 'Включить',
      addQueueShort: '+ Очередь',
      permScrollLabel: 'Кто может листать видео',
      permPauseLabel: 'Кто может ставить паузу / перематывать',
      permFeedLabel: 'Чью ленту использовать',
      permQueueLabel: 'Кто может добавлять видео в очередь',
      permBrowseLabel: 'Разрешить участникам видеть и выбирать видео из коллекции',
      permHostOnly: 'Только хост',
      permEveryone: 'Все участники',
      permDisabled: 'Отключено',
      permFeedHost: 'Лента / коллекция хоста',
      permFeedQueue: 'Только общая очередь',
      permFeedPeer: 'Лента {name}',
      guestReadOnlyHint: 'Только хост может менять права в комнате.',
      statusConnecting: 'Подключение…',
      statusP2P: 'P2P напрямую',
      statusRelay: 'Авто-релей',
      statusCustom: 'Свой Relay',
      roomCreated: 'Комната {code} создана!',
      roomJoined: 'Вы вошли в комнату {code}!',
      peerJoined: '{name} вошел в комнату',
      peerLeft: '{name} вышел из комнаты',
      noPermScroll: 'Сейчас листать видео может только хост',
      noPermPause: 'Сейчас ставить паузу может только хост',
      noPermQueue: 'Хост ограничил добавление в очередь',
      queuedToast: 'Видео добавлено в общую очередь!',
      invalidUrl: 'Вставьте корректную ссылку TikTok (https://...)',
      enterCode: 'Введите код комнаты, например TT-4829',
      addedBy: 'от {name}',
      nowPlayingFromQueue: 'Из общей очереди',
      queueFabTitle: 'Добавить текущее видео в очередь Together',
      peerPaused: '⏸ {name} поставил(а) на паузу',
      peerResumed: '▶ {name} продолжил(а) просмотр',
    },
  };

  function getLang() {
    return document.documentElement.lang === 'ru' ? 'ru' : 'en';
  }

  function tt(key, vars = null) {
    const dict = TG_I18N[getLang()] || TG_I18N.en;
    let str = dict[key] ?? TG_I18N.en[key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v));
      }
    }
    return str;
  }

  function showToast(msg) {
    if (window.TTTogetherBridge?.showToast) {
      window.TTTogetherBridge.showToast(msg);
    }
  }

  function randomId(len = 8) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let out = '';
    const arr = new Uint8Array(len);
    crypto.getRandomValues(arr);
    for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
    return out;
  }

  function generateRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const arr = new Uint8Array(4);
    crypto.getRandomValues(arr);
    let code = 'TT-';
    for (let i = 0; i < 4; i++) code += chars[arr[i] % chars.length];
    return code;
  }

  function normalizeRoomCode(raw) {
    let s = String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (!s) return '';
    if (!s.startsWith('TT-') && s.length === 4) s = 'TT-' + s;
    return s;
  }

  // -------------------------------------------------------------------------
  // Minimal Pure-JS MQTT 3.1.1 over WebSocket Client (Zero Dependencies)
  // -------------------------------------------------------------------------
  class MiniMqttClient {
    constructor(urls, onMessage, onState) {
      this.urls = urls;
      this.urlIdx = 0;
      this.onMessage = onMessage;
      this.onState = onState;
      this.ws = null;
      this.connected = false;
      this.closed = false;
      this.topic = null;
      this.pingTimer = null;
      this.reconnectTimer = null;
      this.packetId = 1;
      this.encoder = new TextEncoder();
      this.decoder = new TextDecoder();
    }

    encodeVarInt(num) {
      const out = [];
      do {
        let digit = num % 128;
        num = Math.floor(num / 128);
        if (num > 0) digit |= 0x80;
        out.push(digit);
      } while (num > 0);
      return out;
    }

    encodeStr(str) {
      const bytes = this.encoder.encode(str);
      return [(bytes.length >> 8) & 0xff, bytes.length & 0xff, ...bytes];
    }

    connect(topic) {
      this.topic = topic;
      this.closed = false;
      this._openSocket();
    }

    _openSocket() {
      if (this.closed) return;
      const url = this.urls[this.urlIdx % this.urls.length];
      this.onState?.('connecting', url);
      let opened = false;
      try {
        const ws = new WebSocket(url, 'mqtt');
        ws.binaryType = 'arraybuffer';
        this.ws = ws;

        const failTimer = setTimeout(() => {
          if (!opened && !this.closed) {
            try { ws.close(); } catch {}
          }
        }, 5500);

        ws.onopen = () => {
          opened = true;
          clearTimeout(failTimer);
          const cid = 'tt_' + randomId(10);
          const vh = [0, 4, 77, 81, 84, 84, 4, 2, 0, 60];
          const pl = this.encodeStr(cid);
          const rl = this.encodeVarInt(vh.length + pl.length);
          ws.send(new Uint8Array([0x10, ...rl, ...vh, ...pl]));
        };

        ws.onmessage = (ev) => {
          const data = new Uint8Array(ev.data);
          this._parsePackets(data);
        };

        ws.onclose = () => {
          clearTimeout(failTimer);
          this.connected = false;
          clearInterval(this.pingTimer);
          if (!this.closed) {
            this.urlIdx = (this.urlIdx + 1) % this.urls.length;
            this.onState?.('reconnecting', url);
            this.reconnectTimer = setTimeout(() => this._openSocket(), 1800);
          }
        };

        ws.onerror = () => {
          try { ws.close(); } catch {}
        };
      } catch {
        this.urlIdx = (this.urlIdx + 1) % this.urls.length;
        this.reconnectTimer = setTimeout(() => this._openSocket(), 2000);
      }
    }

    _parsePackets(buf) {
      let off = 0;
      while (off < buf.length) {
        const headerByte = buf[off];
        const type = headerByte >> 4;
        off += 1;
        let mult = 1;
        let remLen = 0;
        let byte = 0;
        do {
          if (off >= buf.length) return;
          byte = buf[off++];
          remLen += (byte & 127) * mult;
          mult *= 128;
        } while ((byte & 128) !== 0);

        if (off + remLen > buf.length) return;
        const body = buf.subarray(off, off + remLen);
        off += remLen;

        if (type === 2) {
          // CONNACK
          if (body.length >= 2 && body[1] === 0) {
            this.connected = true;
            this._subscribe(this.topic);
            clearInterval(this.pingTimer);
            this.pingTimer = setInterval(() => {
              if (this.ws && this.ws.readyState === 1) {
                try { this.ws.send(new Uint8Array([0xc0, 0x00])); } catch {}
              }
            }, 25000);
            this.onState?.('connected');
          }
        } else if (type === 3) {
          // PUBLISH
          if (body.length < 2) continue;
          const tLen = (body[0] << 8) | body[1];
          const qos = (headerByte >> 1) & 0x03;
          let pOff = 2 + tLen + (qos > 0 ? 2 : 0);
          if (pOff <= body.length) {
            const payload = this.decoder.decode(body.subarray(pOff));
            this.onMessage?.(payload);
          }
        }
      }
    }

    _subscribe(topic) {
      if (!this.ws || this.ws.readyState !== 1 || !topic) return;
      const pid = this.packetId++ & 0xffff;
      const vh = [(pid >> 8) & 0xff, pid & 0xff];
      const pl = [...this.encodeStr(topic), 0];
      const rl = this.encodeVarInt(vh.length + pl.length);
      this.ws.send(new Uint8Array([0x82, ...rl, ...vh, ...pl]));
    }

    publish(topic, text) {
      if (!this.ws || this.ws.readyState !== 1 || !this.connected) return false;
      const tBytes = this.encodeStr(topic);
      const pBytes = this.encoder.encode(text);
      const rl = this.encodeVarInt(tBytes.length + pBytes.length);
      const pkt = new Uint8Array(1 + rl.length + tBytes.length + pBytes.length);
      pkt[0] = 0x30;
      pkt.set(rl, 1);
      pkt.set(tBytes, 1 + rl.length);
      pkt.set(pBytes, 1 + rl.length + tBytes.length);
      try {
        this.ws.send(pkt);
        return true;
      } catch {
        return false;
      }
    }

    close() {
      this.closed = true;
      this.connected = false;
      clearInterval(this.pingTimer);
      clearTimeout(this.reconnectTimer);
      try { this.ws?.close(); } catch {}
      this.ws = null;
    }
  }

  // -------------------------------------------------------------------------
  // Hybrid Room Transport: WebRTC P2P DataChannel + Auto MQTT / Custom WS Relay
  // -------------------------------------------------------------------------
  class TogetherTransport {
    constructor(opts) {
      this.peerId = opts.peerId;
      this.roomCode = opts.roomCode;
      this.mode = opts.mode || 'p2p'; // 'p2p' | 'custom'
      this.customUrl = opts.customUrl || '';
      this.onAppMessage = opts.onAppMessage;
      this.onTransportChange = opts.onTransportChange;
      this.onPeerDisconnected = opts.onPeerDisconnected;
      this.getPeerCount = opts.getPeerCount || (() => 0);

      this.mqtt = null;
      this.customWs = null;
      this.topic = `tt-scroller-together/v1/${this.roomCode}`;
      this.pcs = new Map(); // remoteId -> { pc, dc, open }
      this.seenMids = new Set();
      this.closed = false;
    }

    _dispatchAppMessage(msg) {
      if (!msg || msg.from === this.peerId) return;
      if (msg.mid) {
        if (this.seenMids.has(msg.mid)) return;
        this.seenMids.add(msg.mid);
        if (this.seenMids.size > 150) {
          const first = this.seenMids.values().next().value;
          this.seenMids.delete(first);
        }
      }
      this.onAppMessage?.(msg);
    }

    start() {
      this.closed = false;
      if (this.mode === 'custom' && this.customUrl) {
        this._startCustomWs();
      } else {
        this._startMqttP2P();
      }
    }

    _startCustomWs() {
      this.onTransportChange?.('connecting');
      let url = this.customUrl.trim();
      if (!/^wss?:\/\//i.test(url)) url = 'ws://' + url;
      const sep = url.includes('?') ? '&' : '?';
      const fullUrl = `${url}${sep}room=${encodeURIComponent(this.roomCode)}`;
      try {
        const ws = new WebSocket(fullUrl);
        this.customWs = ws;
        ws.onopen = () => {
          this.onTransportChange?.('custom');
        };
        ws.onmessage = (ev) => {
          try {
            const msg = JSON.parse(String(ev.data));
            this._dispatchAppMessage(msg);
          } catch {}
        };
        ws.onclose = () => {
          if (!this.closed) {
            this.onTransportChange?.('connecting');
            setTimeout(() => { if (!this.closed) this._startCustomWs(); }, 2500);
          }
        };
        ws.onerror = () => { try { ws.close(); } catch {} };
      } catch {
        this.onTransportChange?.('connecting');
      }
    }

    _startMqttP2P() {
      this.mqtt = new MiniMqttClient(
        PUBLIC_MQTT_BROKERS,
        (raw) => this._handleSignalOrRelay(raw),
        (st) => {
          if (st === 'connected') {
            this._updateBadge();
            this._sendSignal({ sig: 'announce', from: this.peerId });
          } else {
            this.onTransportChange?.('connecting');
          }
        }
      );
      this.mqtt.connect(this.topic);
    }

    _sendSignal(obj) {
      if (!this.mqtt || !this.mqtt.connected) return false;
      return this.mqtt.publish(this.topic, JSON.stringify(obj));
    }

    _updateBadge() {
      if (this.mode === 'custom') {
        this.onTransportChange?.(this.customWs?.readyState === 1 ? 'custom' : 'connecting');
        return;
      }
      let anyP2POpen = false;
      for (const entry of this.pcs.values()) {
        if (entry.open) { anyP2POpen = true; break; }
      }
      if (anyP2POpen) this.onTransportChange?.('p2p');
      else if (this.mqtt?.connected) this.onTransportChange?.('relay');
      else this.onTransportChange?.('connecting');
    }

    async _ensurePeerConnection(remoteId, initiator) {
      if (this.pcs.has(remoteId)) return this.pcs.get(remoteId);
      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
      const entry = { pc, dc: null, open: false };
      this.pcs.set(remoteId, entry);

      const bindDc = (dc) => {
        entry.dc = dc;
        dc.onopen = () => {
          entry.open = true;
          this._updateBadge();
        };
        dc.onclose = () => {
          entry.open = false;
          this._updateBadge();
        };
        dc.onmessage = (ev) => {
          try {
            const msg = JSON.parse(String(ev.data));
            this._dispatchAppMessage(msg);
          } catch {}
        };
      };

      pc.onicecandidate = (ev) => {
        if (ev.candidate) {
          this._sendSignal({
            sig: 'ice',
            from: this.peerId,
            to: remoteId,
            candidate: ev.candidate,
          });
        }
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
          entry.open = false;
          this._updateBadge();
        }
      };

      if (initiator) {
        const dc = pc.createDataChannel('tt-together', { ordered: true });
        bindDc(dc);
        try {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          this._sendSignal({
            sig: 'offer',
            from: this.peerId,
            to: remoteId,
            sdp: pc.localDescription,
          });
        } catch {}
      } else {
        pc.ondatachannel = (ev) => bindDc(ev.channel);
      }

      return entry;
    }

    async _handleSignalOrRelay(raw) {
      let msg;
      try { msg = JSON.parse(raw); } catch { return; }
      if (!msg || msg.from === this.peerId) return;
      if (msg.to && msg.to !== this.peerId) return;

      if (msg.sig) {
        if (msg.sig === 'announce') {
          // Deterministic initiator avoids WebRTC glare; reply with targeted announce if the other peer should initiate
          const initiator = this.peerId > msg.from;
          if (initiator) {
            await this._ensurePeerConnection(msg.from, true);
          } else if (!msg.reply) {
            this._sendSignal({ sig: 'announce', from: this.peerId, to: msg.from, reply: true });
          }
          return;
        }
        if (msg.sig === 'offer' && msg.sdp) {
          const entry = await this._ensurePeerConnection(msg.from, false);
          try {
            await entry.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
            const answer = await entry.pc.createAnswer();
            await entry.pc.setLocalDescription(answer);
            this._sendSignal({
              sig: 'answer',
              from: this.peerId,
              to: msg.from,
              sdp: entry.pc.localDescription,
            });
          } catch {}
          return;
        }
        if (msg.sig === 'answer' && msg.sdp) {
          const entry = this.pcs.get(msg.from);
          if (entry) {
            try {
              await entry.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
            } catch {}
          }
          return;
        }
        if (msg.sig === 'ice' && msg.candidate) {
          const entry = this.pcs.get(msg.from);
          if (entry) {
            try {
              await entry.pc.addIceCandidate(new RTCIceCandidate(msg.candidate));
            } catch {}
          }
          return;
        }
        return;
      }

      // Application message delivered via MQTT auto-fallback (when P2P isn't open yet or blocked by symmetric NAT)
      if (msg.type) {
        this._dispatchAppMessage(msg);
      }
    }

    send(payload, targetPeerId = null) {
      const msg = { ...payload, from: this.peerId, mid: randomId(8) };
      if (targetPeerId) msg.to = targetPeerId;
      const text = JSON.stringify(msg);

      if (this.mode === 'custom') {
        if (this.customWs && this.customWs.readyState === 1) {
          try { this.customWs.send(text); } catch {}
        }
        return;
      }

      // Try WebRTC P2P DataChannels first; fall back to MQTT for any peer without an open DataChannel
      if (targetPeerId) {
        const entry = this.pcs.get(targetPeerId);
        if (entry && entry.open && entry.dc?.readyState === 'open') {
          try { entry.dc.send(text); return; } catch {}
        }
        this._sendSignal(msg);
        return;
      }

      let openP2PCount = 0;
      for (const entry of this.pcs.values()) {
        if (entry.open && entry.dc?.readyState === 'open') {
          try {
            entry.dc.send(text);
            openP2PCount += 1;
          } catch {}
        }
      }
      const expectedRemotePeers = Math.max(1, this.getPeerCount() - 1);
      if (openP2PCount < expectedRemotePeers) {
        this._sendSignal(msg);
      }
    }

    close() {
      this.closed = true;
      for (const entry of this.pcs.values()) {
        try { entry.dc?.close(); } catch {}
        try { entry.pc?.close(); } catch {}
      }
      this.pcs.clear();
      if (this.mqtt) {
        this.mqtt.close();
        this.mqtt = null;
      }
      if (this.customWs) {
        try { this.customWs.close(); } catch {}
        this.customWs = null;
      }
    }
  }

  // -------------------------------------------------------------------------
  // TikTok Together Controller
  // -------------------------------------------------------------------------
  const localPeerId = 'p_' + randomId(8);
  const state = {
    connected: false,
    isHost: false,
    roomCode: '',
    hostId: '',
    nickname: localStorage.getItem('tt_together_nick') || '',
    connMode: localStorage.getItem('tt_together_mode') || 'p2p',
    customRelayUrl: localStorage.getItem('tt_together_relay') || '',
    transportStatus: 'offline', // 'connecting' | 'p2p' | 'relay' | 'custom'
    activeTab: 'room', // 'room' | 'collection' | 'settings'
    peers: new Map(), // peerId -> { id, name, isHost, lastSeen }
    settings: {
      whoCanScroll: 'host', // 'host' | 'everyone'
      whoCanPause: 'everyone', // 'host' | 'everyone'
      feedSource: 'host', // 'host' | 'queue' | '<peerId>'
      allowCollectionBrowse: true,
      whoCanQueue: 'everyone', // 'everyone' | 'host' | 'off'
    },
    nowPlaying: null,
    queue: [],
    sharedCollection: null, // { title, total, items: [{ index, url, title, author, thumbnail }] }
    collectionSearch: '',
    suppressLocalEventsUntil: 0,
    ignoreSyncTickUntil: 0,
    syncSeq: 0,
    heartbeatTimer: null,
    syncTickTimer: null,
    lastKnownSync: null,
    lanRelayRunning: false,
    lanAddresses: [],
  };

  let transport = null;

  // DOM References
  const el = {
    topBtn: document.getElementById('togetherBtn'),
    topBtnDot: document.getElementById('togetherStatusDot'),
    topBtnLabel: document.getElementById('togetherBtnLabel'),
    drawer: document.getElementById('togetherDrawer'),
    closeDrawerBtn: document.getElementById('closeTogetherBtn'),
    setupView: document.getElementById('togetherSetupView'),
    roomView: document.getElementById('togetherRoomView'),
    nickInput: document.getElementById('togetherNickInput'),
    createRoomBtn: document.getElementById('togetherCreateRoomBtn'),
    joinCodeInput: document.getElementById('togetherJoinCodeInput'),
    joinRoomBtn: document.getElementById('togetherJoinRoomBtn'),
    connModeSelect: document.getElementById('togetherConnModeSelect'),
    customRelayBox: document.getElementById('togetherCustomRelayBox'),
    customRelayInput: document.getElementById('togetherCustomRelayInput'),
    lanRelayBtn: document.getElementById('togetherLanRelayBtn'),
    lanRelayList: document.getElementById('togetherLanRelayList'),
    roomCodeText: document.getElementById('togetherRoomCodeText'),
    copyCodeBtn: document.getElementById('togetherCopyCodeBtn'),
    transportBadge: document.getElementById('togetherTransportBadge'),
    leaveRoomBtn: document.getElementById('togetherLeaveRoomBtn'),
    tabs: document.getElementById('togetherTabs'),
    panelRoom: document.getElementById('togetherPanelRoom'),
    panelCollection: document.getElementById('togetherPanelCollection'),
    panelSettings: document.getElementById('togetherPanelSettings'),
    peersList: document.getElementById('togetherPeersList'),
    peersCount: document.getElementById('togetherPeersCount'),
    drawerReactionsRow: document.getElementById('togetherDrawerReactions'),
    queueAddBox: document.getElementById('togetherQueueAddBox'),
    queueDisabledNote: document.getElementById('togetherQueueDisabledNote'),
    queueUrlInput: document.getElementById('togetherQueueUrlInput'),
    queueAddBtn: document.getElementById('togetherQueueAddBtn'),
    queueCurrentBtn: document.getElementById('togetherQueueCurrentBtn'),
    queueCountBadge: document.getElementById('togetherQueueCountBadge'),
    queueList: document.getElementById('togetherQueueList'),
    collectionSearchInput: document.getElementById('togetherCollectionSearch'),
    collectionList: document.getElementById('togetherCollectionList'),
    permScrollSelect: document.getElementById('tgPermScroll'),
    permPauseSelect: document.getElementById('tgPermPause'),
    permFeedSelect: document.getElementById('tgPermFeed'),
    permQueueSelect: document.getElementById('tgPermQueue'),
    permBrowseCheck: document.getElementById('tgPermBrowse'),
    guestReadOnlyHint: document.getElementById('tgGuestReadOnlyHint'),
    stageReactionBar: document.getElementById('togetherStageReactionBar'),
    stageReactionsLayer: document.getElementById('togetherReactionsLayer'),
    stageQueueQuickBtn: document.getElementById('togetherStageQueueBtn'),
  };

  function getDisplayName() {
    const typed = (el.nickInput?.value || state.nickname || '').trim();
    if (typed) return typed.slice(0, 24);
    const acc = window.TTTogetherBridge?.getAccountName?.();
    if (acc) return acc.slice(0, 24);
    return state.isHost ? 'Host' : 'Friend';
  }

  function applyTogetherI18n() {
    if (!el.drawer) return;
    for (const node of el.drawer.querySelectorAll('[data-tg-i18n]')) {
      const k = node.getAttribute('data-tg-i18n');
      if (k) node.textContent = tt(k);
    }
    for (const node of el.drawer.querySelectorAll('[data-tg-placeholder]')) {
      const k = node.getAttribute('data-tg-placeholder');
      if (k) node.placeholder = tt(k);
    }
    if (el.topBtnLabel && !state.connected) {
      el.topBtnLabel.textContent = tt('togetherBtn');
    }
    if (el.stageQueueQuickBtn) {
      el.stageQueueQuickBtn.title = tt('queueFabTitle');
    }
    if (state.connected) renderRoomUI();
  }

  function canScroll() {
    if (!state.connected) return true;
    if (state.isHost) return true;
    if (state.settings.feedSource === localPeerId) return true;
    return state.settings.whoCanScroll === 'everyone';
  }

  function canPause() {
    if (!state.connected) return true;
    if (state.isHost) return true;
    return state.settings.whoCanPause === 'everyone';
  }

  function canQueue() {
    if (!state.connected) return false;
    if (state.settings.whoCanQueue === 'off') return false;
    if (state.isHost) return true;
    return state.settings.whoCanQueue === 'everyone';
  }

  function isFeedController() {
    if (!state.connected) return false;
    if (state.settings.feedSource === 'host') return state.isHost;
    if (state.settings.feedSource === localPeerId) return true;
    return false;
  }

  // -------------------------------------------------------------------------
  // Flying Emoji Reactions over #videoFrame
  // -------------------------------------------------------------------------
  function spawnFlyingEmoji(emoji, senderName) {
    window.TTTogetherBridge?.sendTikTokLiveReaction?.(emoji, senderName);
    const layer = el.stageReactionsLayer;
    if (!layer) return;
    const item = document.createElement('div');
    item.className = 'tg-flying-reaction';
    const leftPct = 14 + Math.random() * 72;
    const drift = (Math.random() - 0.5) * 70;
    item.style.left = `${leftPct}%`;
    item.style.setProperty('--tg-drift', `${drift.toFixed(0)}px`);

    const em = document.createElement('span');
    em.className = 'tg-flying-emoji';
    em.textContent = emoji;

    const who = document.createElement('span');
    who.className = 'tg-flying-sender';
    who.textContent = senderName || '';

    item.append(em, who);
    layer.appendChild(item);
    setTimeout(() => item.remove(), 2250);
  }

  function sendReaction(emoji) {
    if (!state.connected || !transport) return;
    const name = getDisplayName();
    spawnFlyingEmoji(emoji, name);
    transport.send({
      type: 'reaction',
      emoji,
      senderName: name,
    });
  }

  // -------------------------------------------------------------------------
  // Room Lifecycle (Create / Join / Leave)
  // -------------------------------------------------------------------------
  function startRoom({ isHost, roomCode }) {
    leaveRoom(true);
    state.connected = true;
    state.isHost = isHost;
    state.roomCode = roomCode;
    state.hostId = isHost ? localPeerId : '';
    state.peers.clear();
    state.peers.set(localPeerId, {
      id: localPeerId,
      name: getDisplayName(),
      isHost,
      lastSeen: Date.now(),
    });
    state.queue = [];
    state.nowPlaying = null;
    state.sharedCollection = null;
    state.transportStatus = 'connecting';

    if (el.nickInput?.value.trim()) {
      state.nickname = el.nickInput.value.trim();
      localStorage.setItem('tt_together_nick', state.nickname);
    }

    if (isHost) {
      const cur = window.TTTogetherBridge?.getCurrentVideo?.();
      if (cur && cur.url) state.nowPlaying = cur;
      refreshHostCollectionSnapshot();
    }

    transport = new TogetherTransport({
      peerId: localPeerId,
      roomCode,
      mode: state.connMode,
      customUrl: state.customRelayUrl,
      getPeerCount: () => state.peers.size,
      onAppMessage: handleIncomingMessage,
      onTransportChange: (st) => {
        state.transportStatus = st;
        renderRoomHeader();
        if (st === 'p2p' || st === 'relay' || st === 'custom') {
          announcePresence();
        }
      },
    });
    transport.start();

    clearInterval(state.syncTickTimer);
    state.syncTickTimer = setInterval(() => {
      if (!state.connected || !transport || !state.isHost) return;
      const cur = window.TTTogetherBridge?.getCurrentVideo?.();
      if (!cur || !cur.url) return;
      // Don't send stale 0:00 ticks while Host's own video is still loading/resolving
      if (cur.loading) return;
      state.nowPlaying = cur;
      transport.send({
        type: 'sync_tick',
        seq: state.syncSeq,
        url: cur.url,
        title: cur.title || '',
        author: cur.author || '',
        thumbnail: cur.thumbnail || '',
        paused: Boolean(cur.paused),
        loop: Boolean(cur.loop),
        currentTime: typeof cur.currentTime === 'number' ? cur.currentTime : 0,
      });
    }, 2400);

    clearInterval(state.heartbeatTimer);
    state.heartbeatTimer = setInterval(() => {
      if (!state.connected || !transport) return;
      transport.send({
        type: 'ping',
        name: getDisplayName(),
        isHost: state.isHost,
      });
      // Prune stale peers (> 30s without ping)
      const now = Date.now();
      let changed = false;
      for (const [pid, p] of state.peers.entries()) {
        if (pid !== localPeerId && now - p.lastSeen > 30000) {
          state.peers.delete(pid);
          changed = true;
        }
      }
      if (changed) renderPeersAndSettings();
    }, 9000);

    renderRoomUI();
    showToast(tt(isHost ? 'roomCreated' : 'roomJoined', { code: roomCode }));
  }

  function leaveRoom(silent = false) {
    if (state.connected && transport) {
      transport.send({ type: 'leave', name: getDisplayName() });
    }
    clearInterval(state.heartbeatTimer);
    state.heartbeatTimer = null;
    clearInterval(state.syncTickTimer);
    state.syncTickTimer = null;
    state.lastKnownSync = null;
    state.syncSeq = 0;
    state.ignoreSyncTickUntil = 0;
    if (transport) {
      transport.close();
      transport = null;
    }
    state.connected = false;
    state.isHost = false;
    state.roomCode = '';
    state.hostId = '';
    state.peers.clear();
    state.queue = [];
    state.sharedCollection = null;
    state.transportStatus = 'offline';
    renderRoomUI();
    if (!silent) showToast(tt('leaveRoom'));
  }

  function announcePresence() {
    if (!transport || !state.connected) return;
    transport.send({
      type: 'hello',
      name: getDisplayName(),
      isHost: state.isHost,
    });
  }

  function refreshHostCollectionSnapshot() {
    if (!state.isHost) return;
    if (!state.settings.allowCollectionBrowse) {
      state.sharedCollection = null;
      return;
    }
    const snap = window.TTTogetherBridge?.getActiveCollectionSnapshot?.();
    state.sharedCollection = snap || null;
  }

  function collectUpcomingUrls() {
    const urls = [];
    const seen = new Set();
    const curUrl = state.nowPlaying?.url;
    if (curUrl) seen.add(curUrl);
    for (const q of state.queue) {
      if (q && q.url && !seen.has(q.url)) {
        seen.add(q.url);
        urls.push(q.url);
      }
      if (urls.length >= 3) return urls;
    }
    const feedNext = window.TTTogetherBridge?.getUpcomingUrls?.() || [];
    for (const u of feedNext) {
      if (u && !seen.has(u)) {
        seen.add(u);
        urls.push(u);
      }
      if (urls.length >= 3) break;
    }
    return urls;
  }

  function broadcastFullState(targetPeerId = null) {
    if (!state.isHost || !transport) return;
    refreshHostCollectionSnapshot();
    const cur = window.TTTogetherBridge?.getCurrentVideo?.();
    if (cur && cur.url) state.nowPlaying = cur;
    transport.send({
      type: 'state_sync',
      hostId: localPeerId,
      settings: state.settings,
      nowPlaying: state.nowPlaying,
      queue: state.queue,
      upcoming: collectUpcomingUrls(),
      sharedCollection: state.settings.allowCollectionBrowse ? state.sharedCollection : null,
      peers: Array.from(state.peers.values()),
    }, targetPeerId);
  }

  // -------------------------------------------------------------------------
  // Incoming Message Handling
  // -------------------------------------------------------------------------
  function handleIncomingMessage(msg) {
    if (!state.connected || !msg || !msg.type) return;
    const fromId = msg.from;

    if (fromId && msg.name) {
      const existing = state.peers.get(fromId);
      state.peers.set(fromId, {
        id: fromId,
        name: msg.name,
        isHost: Boolean(msg.isHost || fromId === state.hostId),
        lastSeen: Date.now(),
      });
      if (!existing && msg.type === 'hello') {
        showToast(tt('peerJoined', { name: msg.name }));
      }
    } else if (fromId && state.peers.has(fromId)) {
      state.peers.get(fromId).lastSeen = Date.now();
    }

    switch (msg.type) {
      case 'hello': {
        if (state.isHost) {
          broadcastFullState(fromId);
          renderPeersAndSettings();
        } else if (msg.isHost) {
          state.hostId = fromId;
          renderPeersAndSettings();
        }
        break;
      }

      case 'ping': {
        if (fromId && state.peers.has(fromId)) {
          state.peers.get(fromId).lastSeen = Date.now();
        }
        break;
      }

      case 'leave': {
        if (fromId && state.peers.has(fromId)) {
          const left = state.peers.get(fromId);
          state.peers.delete(fromId);
          showToast(tt('peerLeft', { name: left.name }));
          renderPeersAndSettings();
        }
        break;
      }

      case 'state_sync': {
        if (state.isHost) return;
        state.hostId = msg.hostId || fromId;
        if (msg.settings) state.settings = { ...state.settings, ...msg.settings };
        if (Array.isArray(msg.queue)) state.queue = msg.queue;
        state.sharedCollection = msg.sharedCollection || null;
        if (Array.isArray(msg.peers)) {
          for (const p of msg.peers) {
            if (p && p.id && p.id !== localPeerId) {
              state.peers.set(p.id, { ...p, lastSeen: Date.now() });
            }
          }
        }
        if (msg.nowPlaying && msg.nowPlaying.url) {
          const prevUrl = state.nowPlaying?.url;
          state.nowPlaying = msg.nowPlaying;
          if (msg.nowPlaying.url !== prevUrl) {
            applyRemoteVideo(msg.nowPlaying);
          }
        }
        if (Array.isArray(msg.upcoming) && msg.upcoming.length > 0) {
          window.TTTogetherBridge?.prefetchRemoteUrls?.(msg.upcoming);
        }
        renderRoomUI();
        break;
      }

      case 'play_video': {
        if (!msg.video || !msg.video.url) return;
        // Host validates scroll permission if message came from a guest
        if (state.isHost) {
          const allowed = state.settings.whoCanScroll === 'everyone' || state.settings.feedSource === fromId;
          if (!allowed) return;
          state.syncSeq += 1;
          state.nowPlaying = msg.video;
          state.lastKnownSync = null;
          applyRemoteVideo(msg.video);
          // Re-broadcast to other guests so everyone stays in sync
          transport.send({ type: 'play_video', seq: state.syncSeq, video: msg.video, upcoming: collectUpcomingUrls() });
        } else {
          if (typeof msg.seq === 'number') state.syncSeq = Math.max(state.syncSeq, msg.seq);
          state.nowPlaying = msg.video;
          state.lastKnownSync = null;
          applyRemoteVideo(msg.video);
          if (Array.isArray(msg.upcoming) && msg.upcoming.length > 0) {
            window.TTTogetherBridge?.prefetchRemoteUrls?.(msg.upcoming);
          }
        }
        break;
      }

      case 'playback': {
        if (state.isHost && state.settings.whoCanPause !== 'everyone') {
          // Guest tried to pause when not allowed: push Host's authoritative state back immediately
          const cur = window.TTTogetherBridge?.getCurrentVideo?.();
          if (cur && cur.url) {
            transport.send({
              type: 'playback',
              seq: state.syncSeq,
              paused: Boolean(cur.paused),
              currentTime: typeof cur.currentTime === 'number' ? cur.currentTime : 0,
              seek: true,
              silent: true,
            }, fromId);
          }
          return;
        }
        if (state.isHost) {
          state.syncSeq += 1;
        } else if (typeof msg.seq === 'number') {
          if (msg.seq < state.syncSeq) return;
          state.syncSeq = msg.seq;
        }
        // Always lock exact frame on pause/resume (no drift when pausing or resuming!)
        const exactTime = typeof msg.currentTime === 'number'
          ? (msg.paused ? msg.currentTime : msg.currentTime + 0.08)
          : null;
        state.lastKnownSync = {
          url: state.nowPlaying?.url || null,
          paused: Boolean(msg.paused),
          currentTime: exactTime,
          receivedAt: Date.now(),
        };
        state.suppressLocalEventsUntil = Date.now() + 900;
        state.ignoreSyncTickUntil = Date.now() + 1200;
        window.TTTogetherBridge?.applyRemotePlayback?.({
          paused: Boolean(msg.paused),
          currentTime: exactTime,
          seek: true,
        });
        if (!msg.silent && msg.actorName) {
          showToast(tt(msg.paused ? 'peerPaused' : 'peerResumed', { name: msg.actorName }));
        }
        if (state.isHost) {
          transport.send({
            type: 'playback',
            seq: state.syncSeq,
            paused: Boolean(msg.paused),
            currentTime: typeof msg.currentTime === 'number' ? msg.currentTime : null,
            seek: true,
            actorName: msg.actorName || state.peers.get(fromId)?.name || '',
            silent: true,
          });
        }
        break;
      }

      case 'sync_tick': {
        if (state.isHost || !msg.url) return;
        // Brief grace window after a local Guest pause/play so an in-flight tick doesn't fight it
        if (Date.now() < state.ignoreSyncTickUntil) return;
        if (typeof msg.seq === 'number') state.syncSeq = msg.seq;

        const targetTime = typeof msg.currentTime === 'number'
          ? (msg.paused ? msg.currentTime : msg.currentTime + 0.08)
          : null;
        state.lastKnownSync = {
          url: msg.url,
          paused: Boolean(msg.paused),
          loop: typeof msg.loop === 'boolean' ? msg.loop : undefined,
          currentTime: targetTime,
          receivedAt: Date.now(),
        };
        const curLocal = window.TTTogetherBridge?.getCurrentVideo?.();
        if (!curLocal || curLocal.url !== msg.url) {
          const video = {
            url: msg.url,
            title: msg.title || '',
            author: msg.author || '',
            thumbnail: msg.thumbnail || '',
            paused: Boolean(msg.paused),
            loop: typeof msg.loop === 'boolean' ? msg.loop : undefined,
            currentTime: targetTime || 0,
          };
          state.nowPlaying = video;
          applyRemoteVideo(video);
          break;
        }
        if (curLocal.loading) break;
        state.suppressLocalEventsUntil = Date.now() + 750;
        window.TTTogetherBridge?.applyRemotePlayback?.({
          paused: Boolean(msg.paused),
          loop: typeof msg.loop === 'boolean' ? msg.loop : undefined,
          currentTime: targetTime,
          seek: Boolean(msg.paused),
        });
        break;
      }

      case 'reaction': {
        if (msg.emoji) {
          spawnFlyingEmoji(String(msg.emoji).slice(0, 8), msg.senderName || 'Friend');
        }
        break;
      }

      case 'queue_add': {
        if (!msg.item || !msg.item.url) return;
        if (state.isHost) {
          if (state.settings.whoCanQueue !== 'everyone') return;
          state.queue.push(msg.item);
          broadcastFullState();
          renderQueue();
        }
        break;
      }

      case 'queue_remove': {
        if (state.isHost && msg.itemId) {
          state.queue = state.queue.filter((q) => q.id !== msg.itemId);
          broadcastFullState();
          renderQueue();
        }
        break;
      }

      case 'queue_play': {
        if (state.isHost && msg.itemId) {
          const allowed = state.settings.whoCanScroll === 'everyone';
          if (!allowed) return;
          playQueueItemById(msg.itemId);
        }
        break;
      }

      case 'request_step': {
        if (!state.isHost) return;
        const allowed = state.settings.whoCanScroll === 'everyone' || state.settings.feedSource === fromId;
        if (!allowed) return;
        const delta = Number(msg.delta) > 0 ? 1 : -1;
        if (delta > 0 && playNextFromQueueIfAny()) return;
        window.TTTogetherBridge?.stepLocalVideo?.(delta);
        break;
      }

      case 'collection_pick': {
        if (state.isHost && msg.url) {
          if (state.settings.whoCanScroll === 'everyone') {
            const video = {
              url: msg.url,
              title: msg.title || '',
              author: msg.author || '',
              thumbnail: msg.thumbnail || '',
              index: msg.index,
              paused: false,
              currentTime: 0,
            };
            state.nowPlaying = video;
            applyRemoteVideo(video);
            transport.send({ type: 'play_video', video });
          } else if (state.settings.whoCanQueue === 'everyone') {
            addQueueItem({
              url: msg.url,
              title: msg.title || '',
              author: msg.author || '',
              thumbnail: msg.thumbnail || '',
              addedBy: msg.senderName || 'Friend',
            });
          }
        }
        break;
      }
    }
  }

  function applyRemoteVideo(video) {
    state.suppressLocalEventsUntil = Date.now() + 1800;
    window.TTTogetherBridge?.playRemoteUrl?.(video);
  }

  // -------------------------------------------------------------------------
  // Queue Helpers
  // -------------------------------------------------------------------------
  function addQueueItem({ url, title, author, thumbnail, addedBy }) {
    const cleanUrl = String(url || '').trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      showToast(tt('invalidUrl'));
      return;
    }
    if (!canQueue()) {
      showToast(tt('noPermQueue'));
      return;
    }
    const item = {
      id: 'q_' + randomId(8),
      url: cleanUrl,
      title: title || cleanUrl.replace(/^https?:\/\/(www\.)?tiktok\.com\//i, '').slice(0, 48),
      author: author || '',
      thumbnail: thumbnail || '',
      addedBy: addedBy || getDisplayName(),
      addedAt: Date.now(),
    };
    if (state.isHost) {
      state.queue.push(item);
      broadcastFullState();
      renderQueue();
    } else {
      transport?.send({ type: 'queue_add', item }, state.hostId || null);
    }
    showToast(tt('queuedToast'));
  }

  function playQueueItemById(itemId) {
    const idx = state.queue.findIndex((q) => q.id === itemId);
    if (idx === -1) return;
    if (!state.isHost) {
      if (!canScroll()) {
        showToast(tt('noPermScroll'));
        return;
      }
      transport?.send({ type: 'queue_play', itemId }, state.hostId || null);
      return;
    }
    const [item] = state.queue.splice(idx, 1);
    const video = {
      url: item.url,
      title: item.title,
      author: item.author,
      thumbnail: item.thumbnail,
      paused: false,
      currentTime: 0,
      fromQueue: true,
    };
    state.nowPlaying = video;
    applyRemoteVideo(video);
    transport?.send({ type: 'play_video', video });
    broadcastFullState();
    renderQueue();
  }

  function playNextFromQueueIfAny() {
    if (!state.connected || !state.isHost || state.queue.length === 0) return false;
    playQueueItemById(state.queue[0].id);
    return true;
  }

  // -------------------------------------------------------------------------
  // Rendering UI
  // -------------------------------------------------------------------------
  function renderRoomHeader() {
    if (!el.topBtn) return;
    el.topBtn.classList.toggle('active', state.connected);
    if (el.topBtnDot) el.topBtnDot.hidden = !state.connected;
    if (el.topBtnLabel) {
      el.topBtnLabel.textContent = state.connected
        ? `${tt('togetherBtn')} • ${state.peers.size}`
        : tt('togetherBtn');
    }
    if (el.stageReactionBar) {
      el.stageReactionBar.hidden = !state.connected;
    }
    if (el.roomCodeText) el.roomCodeText.textContent = state.roomCode || '';
    if (el.transportBadge) {
      const map = {
        connecting: ['tg-badge-warn', tt('statusConnecting')],
        p2p: ['tg-badge-ok', tt('statusP2P')],
        relay: ['tg-badge-cyan', tt('statusRelay')],
        custom: ['tg-badge-ok', tt('statusCustom')],
      };
      const [cls, label] = map[state.transportStatus] || ['tg-badge-warn', tt('statusConnecting')];
      el.transportBadge.className = `tg-transport-badge ${cls}`;
      el.transportBadge.textContent = label;
    }
  }

  function renderPeersAndSettings() {
    if (el.peersCount) el.peersCount.textContent = String(state.peers.size);
    if (el.peersList) {
      el.peersList.innerHTML = '';
      for (const p of state.peers.values()) {
        const chip = document.createElement('div');
        chip.className = 'tg-peer-chip' + (p.isHost ? ' is-host' : '');
        const dot = document.createElement('span');
        dot.className = 'tg-peer-dot';
        const nm = document.createElement('span');
        nm.textContent = p.name + (p.id === localPeerId ? ` (${tt('youBadge')})` : '');
        chip.append(dot, nm);
        if (p.isHost) {
          const b = document.createElement('span');
          b.className = 'tg-host-tag';
          b.textContent = tt('hostBadge');
          chip.appendChild(b);
        }
        el.peersList.appendChild(chip);
      }
    }

    // Host controls
    const disabled = !state.isHost;
    if (el.permScrollSelect) {
      el.permScrollSelect.value = state.settings.whoCanScroll;
      el.permScrollSelect.disabled = disabled;
    }
    if (el.permPauseSelect) {
      el.permPauseSelect.value = state.settings.whoCanPause;
      el.permPauseSelect.disabled = disabled;
    }
    if (el.permQueueSelect) {
      el.permQueueSelect.value = state.settings.whoCanQueue;
      el.permQueueSelect.disabled = disabled;
    }
    if (el.permBrowseCheck) {
      el.permBrowseCheck.checked = Boolean(state.settings.allowCollectionBrowse);
      el.permBrowseCheck.disabled = disabled;
    }
    if (el.permFeedSelect) {
      el.permFeedSelect.innerHTML = '';
      const addOpt = (val, text) => {
        const o = document.createElement('option');
        o.value = val;
        o.textContent = text;
        el.permFeedSelect.appendChild(o);
      };
      addOpt('host', tt('permFeedHost'));
      addOpt('queue', tt('permFeedQueue'));
      for (const p of state.peers.values()) {
        if (!p.isHost) {
          addOpt(p.id, tt('permFeedPeer', { name: p.name }));
        }
      }
      el.permFeedSelect.value = state.settings.feedSource;
      if (!el.permFeedSelect.value) el.permFeedSelect.value = 'host';
      el.permFeedSelect.disabled = disabled;
    }
    if (el.guestReadOnlyHint) {
      el.guestReadOnlyHint.hidden = state.isHost;
    }
  }

  function renderQueue() {
    if (el.queueCountBadge) el.queueCountBadge.textContent = String(state.queue.length);
    const allowed = canQueue();
    if (el.queueAddBox) el.queueAddBox.hidden = !allowed;
    if (el.queueDisabledNote) el.queueDisabledNote.hidden = allowed;
    if (el.stageQueueQuickBtn) el.stageQueueQuickBtn.hidden = !allowed;

    if (!el.queueList) return;
    el.queueList.innerHTML = '';
    if (state.queue.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'tg-empty';
      empty.textContent = tt('queueEmpty');
      el.queueList.appendChild(empty);
      return;
    }
    for (const item of state.queue) {
      const row = document.createElement('div');
      row.className = 'tg-queue-item';

      const info = document.createElement('div');
      info.className = 'tg-queue-info';
      const title = document.createElement('div');
      title.className = 'tg-queue-title';
      title.textContent = item.title || item.url;
      const meta = document.createElement('div');
      meta.className = 'tg-queue-meta';
      meta.textContent = [item.author ? `@${item.author}` : '', tt('addedBy', { name: item.addedBy || 'Friend' })]
        .filter(Boolean)
        .join(' • ');
      info.append(title, meta);

      const acts = document.createElement('div');
      acts.className = 'tg-queue-actions';
      if (canScroll()) {
        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'btn btn-primary btn-xs';
        playBtn.textContent = '▶';
        playBtn.title = tt('playNow');
        playBtn.onclick = () => playQueueItemById(item.id);
        acts.appendChild(playBtn);
      }
      if (state.isHost) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-secondary btn-xs';
        delBtn.textContent = '✕';
        delBtn.onclick = () => {
          state.queue = state.queue.filter((q) => q.id !== item.id);
          broadcastFullState();
          renderQueue();
        };
        acts.appendChild(delBtn);
      }

      row.append(info, acts);
      el.queueList.appendChild(row);
    }
  }

  function renderSharedCollection() {
    if (!el.collectionList) return;
    el.collectionList.innerHTML = '';

    if (!state.settings.allowCollectionBrowse && !state.isHost) {
      const msg = document.createElement('div');
      msg.className = 'tg-empty';
      msg.textContent = tt('collectionHiddenMsg');
      el.collectionList.appendChild(msg);
      return;
    }

    const col = state.sharedCollection;
    if (!col || !Array.isArray(col.items) || col.items.length === 0) {
      const msg = document.createElement('div');
      msg.className = 'tg-empty';
      msg.textContent = tt('collectionEmptyMsg');
      el.collectionList.appendChild(msg);
      return;
    }

    const q = state.collectionSearch.trim().toLowerCase();
    const filtered = q
      ? col.items.filter((v) =>
          (v.title || '').toLowerCase().includes(q) ||
          (v.author || '').toLowerCase().includes(q)
        )
      : col.items;

    const head = document.createElement('div');
    head.className = 'tg-col-head';
    head.textContent = `${col.title} (${filtered.length}/${col.total})`;
    el.collectionList.appendChild(head);

    for (const v of filtered.slice(0, 120)) {
      const row = document.createElement('div');
      row.className = 'tg-col-item';

      if (v.thumbnail) {
        const img = document.createElement('img');
        img.className = 'tg-col-thumb';
        img.src = `/api/thumb?url=${encodeURIComponent(v.thumbnail)}`;
        img.loading = 'lazy';
        img.alt = '';
        row.appendChild(img);
      }

      const info = document.createElement('div');
      info.className = 'tg-queue-info';
      const title = document.createElement('div');
      title.className = 'tg-queue-title';
      title.textContent = v.title || `Video #${(v.index ?? 0) + 1}`;
      const meta = document.createElement('div');
      meta.className = 'tg-queue-meta';
      meta.textContent = v.author ? `@${v.author}` : `#${(v.index ?? 0) + 1}`;
      info.append(title, meta);

      const acts = document.createElement('div');
      acts.className = 'tg-queue-actions';
      if (canScroll()) {
        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'btn btn-primary btn-xs';
        playBtn.textContent = '▶';
        playBtn.title = tt('playNow');
        playBtn.onclick = () => {
          if (state.isHost) {
            const video = { ...v, paused: false, currentTime: 0 };
            state.nowPlaying = video;
            applyRemoteVideo(video);
            transport?.send({ type: 'play_video', video });
          } else {
            transport?.send({
              type: 'collection_pick',
              index: v.index,
              url: v.url,
              title: v.title,
              author: v.author,
              thumbnail: v.thumbnail,
              senderName: getDisplayName(),
            }, state.hostId || null);
          }
        };
        acts.appendChild(playBtn);
      }
      if (canQueue()) {
        const qBtn = document.createElement('button');
        qBtn.type = 'button';
        qBtn.className = 'btn btn-secondary btn-xs';
        qBtn.textContent = '+';
        qBtn.title = tt('addQueueShort');
        qBtn.onclick = () => addQueueItem({
          url: v.url,
          title: v.title,
          author: v.author,
          thumbnail: v.thumbnail,
        });
        acts.appendChild(qBtn);
      }

      row.append(info, acts);
      el.collectionList.appendChild(row);
    }
  }

  function renderRoomUI() {
    renderRoomHeader();
    if (el.setupView) el.setupView.hidden = state.connected;
    if (el.roomView) el.roomView.hidden = !state.connected;
    if (!state.connected) return;
    renderPeersAndSettings();
    renderQueue();
    renderSharedCollection();
  }

  function setDrawerOpen(open) {
    if (!el.drawer) return;
    el.drawer.hidden = !open;
    if (open) {
      if (!el.nickInput.value) {
        el.nickInput.value = state.nickname || window.TTTogetherBridge?.getAccountName?.() || '';
      }
      applyTogetherI18n();
      renderRoomUI();
    }
  }

  // -------------------------------------------------------------------------
  // LAN / Radmin Relay UI
  // -------------------------------------------------------------------------
  async function refreshLanRelayUI() {
    try {
      const res = await fetch('/api/together/lan-relay');
      if (!res.ok) return;
      const data = await res.json();
      state.lanRelayRunning = Boolean(data.running);
      state.lanAddresses = Array.isArray(data.addresses) ? data.addresses : [];
      if (el.lanRelayBtn) {
        el.lanRelayBtn.textContent = state.lanRelayRunning ? tt('lanRelayStop') : tt('lanRelayStart');
      }
      if (el.lanRelayList) {
        el.lanRelayList.hidden = !state.lanRelayRunning || state.lanAddresses.length === 0;
        el.lanRelayList.innerHTML = '';
        if (state.lanRelayRunning && state.lanAddresses.length > 0) {
          const hint = document.createElement('div');
          hint.className = 'tg-lan-hint';
          hint.textContent = tt('lanRelayHint');
          el.lanRelayList.appendChild(hint);
          for (const a of state.lanAddresses) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tg-lan-addr-btn';
            btn.textContent = `${a.wsUrl} (${a.name})`;
            btn.onclick = () => {
              navigator.clipboard?.writeText(a.wsUrl).catch(() => {});
              if (el.customRelayInput) {
                el.customRelayInput.value = a.wsUrl;
                state.customRelayUrl = a.wsUrl;
                localStorage.setItem('tt_together_relay', a.wsUrl);
              }
              showToast(tt('copied'));
            };
            el.lanRelayList.appendChild(btn);
          }
        }
      }
    } catch {}
  }

  // -------------------------------------------------------------------------
  // Wire UI Events
  // -------------------------------------------------------------------------
  function buildEmojiButtons(container) {
    if (!container) return;
    container.innerHTML = '';
    for (const emoji of REACTION_EMOJIS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tg-emoji-btn';
      btn.textContent = emoji;
      btn.onclick = () => sendReaction(emoji);
      container.appendChild(btn);
    }
  }

  buildEmojiButtons(el.drawerReactionsRow);
  buildEmojiButtons(el.stageReactionBar?.querySelector('.tg-stage-emojis'));

  el.topBtn?.addEventListener('click', () => {
    setDrawerOpen(el.drawer.hidden);
  });

  el.closeDrawerBtn?.addEventListener('click', () => setDrawerOpen(false));

  if (el.connModeSelect) {
    el.connModeSelect.value = state.connMode;
    if (el.customRelayBox) el.customRelayBox.hidden = state.connMode !== 'custom';
    el.connModeSelect.addEventListener('change', () => {
      state.connMode = el.connModeSelect.value;
      localStorage.setItem('tt_together_mode', state.connMode);
      if (el.customRelayBox) el.customRelayBox.hidden = state.connMode !== 'custom';
      if (state.connMode === 'custom') refreshLanRelayUI();
    });
  }

  if (el.customRelayInput) {
    el.customRelayInput.value = state.customRelayUrl;
    el.customRelayInput.addEventListener('input', () => {
      state.customRelayUrl = el.customRelayInput.value.trim();
      localStorage.setItem('tt_together_relay', state.customRelayUrl);
    });
  }

  el.lanRelayBtn?.addEventListener('click', async () => {
    try {
      await fetch('/api/together/lan-relay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !state.lanRelayRunning }),
      });
      await refreshLanRelayUI();
    } catch {}
  });

  el.createRoomBtn?.addEventListener('click', () => {
    const code = generateRoomCode();
    startRoom({ isHost: true, roomCode: code });
  });

  el.joinRoomBtn?.addEventListener('click', () => {
    const code = normalizeRoomCode(el.joinCodeInput?.value);
    if (!code) {
      showToast(tt('enterCode'));
      return;
    }
    startRoom({ isHost: false, roomCode: code });
  });

  el.joinCodeInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      el.joinRoomBtn?.click();
    }
  });

  el.copyCodeBtn?.addEventListener('click', () => {
    if (!state.roomCode) return;
    navigator.clipboard?.writeText(state.roomCode).catch(() => {});
    showToast(`${tt('copied')} (${state.roomCode})`);
  });

  el.leaveRoomBtn?.addEventListener('click', () => leaveRoom(false));

  el.tabs?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tg-tab]');
    if (!btn) return;
    state.activeTab = btn.dataset.tgTab;
    for (const b of el.tabs.querySelectorAll('[data-tg-tab]')) {
      b.classList.toggle('active', b.dataset.tgTab === state.activeTab);
    }
    if (el.panelRoom) el.panelRoom.hidden = state.activeTab !== 'room';
    if (el.panelCollection) el.panelCollection.hidden = state.activeTab !== 'collection';
    if (el.panelSettings) el.panelSettings.hidden = state.activeTab !== 'settings';
    if (state.activeTab === 'collection') {
      if (state.isHost) {
        refreshHostCollectionSnapshot();
        broadcastFullState();
      }
      renderSharedCollection();
    }
  });

  el.queueAddBtn?.addEventListener('click', () => {
    const url = el.queueUrlInput?.value.trim();
    if (!url) return;
    addQueueItem({ url });
    el.queueUrlInput.value = '';
  });

  el.queueUrlInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      el.queueAddBtn?.click();
    }
  });

  const handleQueueCurrent = () => {
    const cur = window.TTTogetherBridge?.getCurrentVideo?.();
    if (!cur || !cur.url) {
      showToast(tt('invalidUrl'));
      return;
    }
    addQueueItem({
      url: cur.url,
      title: cur.title,
      author: cur.author,
      thumbnail: cur.thumbnail,
    });
  };
  el.queueCurrentBtn?.addEventListener('click', handleQueueCurrent);
  el.stageQueueQuickBtn?.addEventListener('click', handleQueueCurrent);

  el.collectionSearchInput?.addEventListener('input', () => {
    state.collectionSearch = el.collectionSearchInput.value || '';
    renderSharedCollection();
  });

  // Host Permission Controls
  const onHostSettingChange = () => {
    if (!state.isHost) return;
    state.settings.whoCanScroll = el.permScrollSelect?.value || 'host';
    state.settings.whoCanPause = el.permPauseSelect?.value || 'everyone';
    state.settings.feedSource = el.permFeedSelect?.value || 'host';
    state.settings.whoCanQueue = el.permQueueSelect?.value || 'everyone';
    state.settings.allowCollectionBrowse = Boolean(el.permBrowseCheck?.checked);
    refreshHostCollectionSnapshot();
    broadcastFullState();
    renderQueue();
    renderSharedCollection();
  };

  el.permScrollSelect?.addEventListener('change', onHostSettingChange);
  el.permPauseSelect?.addEventListener('change', onHostSettingChange);
  el.permFeedSelect?.addEventListener('change', onHostSettingChange);
  el.permQueueSelect?.addEventListener('change', onHostSettingChange);
  el.permBrowseCheck?.addEventListener('change', onHostSettingChange);

  // -------------------------------------------------------------------------
  // Public Hooks called by app.js
  // -------------------------------------------------------------------------
  window.TTTogether = {
    isConnected: () => state.connected,
    canLocalScroll: (notify = true) => {
      const ok = canScroll();
      if (!ok && notify) showToast(tt('noPermScroll'));
      return ok;
    },
    canLocalPause: (notify = true) => {
      const ok = canPause();
      if (!ok && notify) showToast(tt('noPermPause'));
      return ok;
    },
    onLocalVideoChanged: (video) => {
      if (!state.connected || !transport || !video || !video.url) return;
      if (!canScroll() && !isFeedController()) return;
      if (state.isHost) {
        state.syncSeq += 1;
      } else {
        state.ignoreSyncTickUntil = Date.now() + 2200;
      }
      state.nowPlaying = video;
      state.lastKnownSync = null;
      transport.send({
        type: 'play_video',
        seq: state.isHost ? state.syncSeq : undefined,
        video,
        upcoming: state.isHost ? collectUpcomingUrls() : undefined,
      });
      if (state.isHost) {
        refreshHostCollectionSnapshot();
      }
    },
    requestRemoteStep: (delta) => {
      if (!state.connected || state.isHost || !transport) return false;
      if (!canScroll()) {
        showToast(tt('noPermScroll'));
        return true;
      }
      // If Guest is watching Host's feed/collection (not Guest's own feed), ask Host to step Host's feed!
      if (state.settings.feedSource !== localPeerId) {
        state.ignoreSyncTickUntil = Date.now() + 2200;
        transport.send({ type: 'request_step', delta: delta > 0 ? 1 : -1 }, state.hostId || null);
        return true;
      }
      return false;
    },
    onLocalCollectionChanged: () => {
      if (!state.connected || !state.isHost) return;
      refreshHostCollectionSnapshot();
      broadcastFullState();
      renderSharedCollection();
    },
    onLocalPlaybackChanged: ({ paused, currentTime, seek }) => {
      if (!state.connected || !transport) return;
      if (!canPause()) return;
      if (state.isHost) {
        state.syncSeq += 1;
      } else {
        // Guests NEVER bump authoritative syncSeq (prevents permanent sync_tick lockout!)
        state.ignoreSyncTickUntil = Date.now() + 2200;
      }
      state.lastKnownSync = {
        url: state.nowPlaying?.url || null,
        paused: Boolean(paused),
        currentTime: typeof currentTime === 'number' ? currentTime : null,
        receivedAt: Date.now(),
      };
      transport.send({
        type: 'playback',
        seq: state.isHost ? state.syncSeq : undefined,
        paused: Boolean(paused),
        currentTime: typeof currentTime === 'number' ? currentTime : null,
        seek: true,
        actorName: getDisplayName(),
      });
    },
    onLocalVideoEnded: () => {
      if (!state.connected) return false;
      if (playNextFromQueueIfAny()) return true;
      // Guests never independently advance to a different local video - wait for Host sync
      if (!state.isHost) return true;
      return false;
    },
    onRemoteMediaReady: () => {
      // As soon as Guest's video finishes buffering, immediately snap to Host's latest live timestamp!
      if (!state.connected || state.isHost || !state.lastKnownSync) return;
      const sync = state.lastKnownSync;
      const curLocal = window.TTTogetherBridge?.getCurrentVideo?.();
      if (!curLocal || (sync.url && curLocal.url !== sync.url)) return;
      const elapsed = sync.paused ? 0 : Math.max(0, (Date.now() - sync.receivedAt) / 1000);
      const targetTime = typeof sync.currentTime === 'number' ? sync.currentTime + elapsed : null;
      state.suppressLocalEventsUntil = Date.now() + 800;
      window.TTTogetherBridge?.applyRemotePlayback?.({
        paused: sync.paused,
        currentTime: targetTime,
        seek: true,
      });
    },
    onLanguageChanged: () => {
      applyTogetherI18n();
    },
  };

  applyTogetherI18n();
})();
