// plugins/music-cn-nursery/manifest.json
var manifest_default = {
  id: "music-cn-nursery",
  name: "Chinese Nursery Rhymes",
  nameI18n: {
    "zh-CN": "\u4E2D\u6587\u513F\u6B4C",
    "zh-TW": "\u4E2D\u6587\u5152\u6B4C",
    en: "Chinese Nursery Rhymes"
  },
  version: "1.0.0",
  entitlement: "music",
  publisher: "OpenEDU Labs",
  description: "\u4E2D\u6587\u513F\u6B4C\uFF1A\u7ECF\u5178\u513F\u6B4C\uFF0C\u542C\u6B4C\u5B66\u8BED\u8A00\uFF0C\u652F\u6301\u6B4C\u8BCD\u540C\u6B65\u4E0E\u97F3\u91CF\u63A7\u5236\u3002",
  descriptionI18n: {
    "zh-CN": "\u4E2D\u6587\u513F\u6B4C\uFF1A\u7ECF\u5178\u513F\u6B4C\uFF0C\u542C\u6B4C\u5B66\u8BED\u8A00\uFF0C\u652F\u6301\u6B4C\u8BCD\u540C\u6B65\u4E0E\u97F3\u91CF\u63A7\u5236\u3002",
    "zh-TW": "\u4E2D\u6587\u5152\u6B4C\uFF1A\u7D93\u5178\u5152\u6B4C\uFF0C\u807D\u6B4C\u5B78\u8A9E\u8A00\uFF0C\u652F\u63F4\u6B4C\u8A5E\u540C\u6B65\u8207\u97F3\u91CF\u63A7\u5236\u3002",
    en: "Classic Chinese nursery rhymes with synced lyrics and volume control."
  },
  icon: "\u{1F9F8}",
  downloads: 3200,
  rating: 4.7,
  ratingCount: 21,
  publishedAt: "2026-12-10",
  lastUpdated: "2026-12-10",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/ChineseSongs/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/ChineseSongs",
  categories: ["music", "songs"],
  enabled: true,
  entry: "src/index.tsx"
};

// shared/music/categories.ts
var SONG_CATEGORY = {
  /** 儿歌 */
  nursery: "\u513F\u6B4C",
  /** 流行歌曲 */
  pop: "\u6D41\u884C\u6B4C\u66F2"
};

// shared/pluginI18n.ts
function createPluginTranslator(locale, messages2, platformT) {
  return (key, fallback) => {
    const localized = messages2[locale]?.[key];
    if (localized) return localized;
    const platformValue = platformT?.(key);
    const zhFallback = messages2["zh-CN"][key];
    if (platformValue && platformValue !== key && platformValue !== zhFallback) {
      return platformValue;
    }
    return zhFallback ?? fallback ?? key;
  };
}

// shared/music/i18n.ts
var messages = {
  "zh-CN": {
    "music.menu.cnNursery.title": "\u4E2D\u6587\u513F\u6B4C",
    "music.menu.cnNursery.desc": "\u4E2D\u6587\u513F\u6B4C",
    "music.menu.cnPop.title": "\u4E2D\u6587\u6D41\u884C\u6B4C",
    "music.menu.cnPop.desc": "\u4E2D\u6587\u6D41\u884C\u6B4C",
    "music.menu.enNursery.title": "\u82F1\u6587\u513F\u6B4C",
    "music.menu.enNursery.desc": "\u82F1\u6587\u513F\u6B4C",
    "music.menu.enPop.title": "\u82F1\u6587\u6D41\u884C\u6B4C",
    "music.menu.enPop.desc": "\u82F1\u6587\u6D41\u884C\u6B4C",
    "music.chineseNursery.title": "\u4E2D\u6587\u513F\u6B4C",
    "music.chineseNursery.subtitle": "\u7ECF\u5178\u513F\u6B4C\uFF0C\u542C\u6B4C\u5B66\u82F1\u8BED",
    "music.chinesePop.title": "\u4E2D\u6587\u6D41\u884C",
    "music.chinesePop.subtitle": "\u597D\u542C\u7684\u4E2D\u6587\u6D41\u884C\u6B4C\u66F2",
    "music.englishNursery.title": "\u82F1\u6587\u513F\u6B4C",
    "music.englishNursery.subtitle": "\u82F1\u6587\u513F\u6B4C\uFF0C\u542C\u6B4C\u5B66\u82F1\u8BED",
    "music.englishPop.title": "\u82F1\u6587\u6D41\u884C",
    "music.englishPop.subtitle": "\u7ECF\u5178\u82F1\u6587\u6D41\u884C\u91D1\u66F2",
    "music.songsUnit": "\u9996\u6B4C\u66F2",
    "music.unknownArtist": "\u672A\u77E5",
    "music.play": "\u64AD\u653E",
    "music.loading": "\u52A0\u8F7D\u4E2D",
    "music.refresh": "\u66F4\u65B0",
    "music.loadFailed": "\u6570\u636E\u52A0\u8F7D\u5931\u8D25",
    "music.dataEmpty": "\u6570\u636E\u4E3A\u7A7A\u6216\u683C\u5F0F\u4E0D\u5339\u914D",
    "music.lyricLoading": "\u6B4C\u8BCD\u52A0\u8F7D\u4E2D",
    "music.noLyric": "\u6682\u65E0\u6B4C\u8BCD",
    "music.emptyName": "(\u7A7A)",
    "music.noAudio": "\u6682\u65E0",
    "music.playBtn": "\u64AD\u653E",
    "music.pauseBtn": "\u6682\u505C",
    "music.resumeBtn": "\u7EE7\u7EED",
    "music.stopBtn": "\u505C\u6B62",
    "music.player": "\u64AD\u653E\u5668",
    "music.noContent": "\u6682\u65E0\u5185\u5BB9"
  },
  "zh-TW": {
    "music.menu.cnNursery.title": "\u4E2D\u6587\u5152\u6B4C",
    "music.menu.cnNursery.desc": "\u4E2D\u6587\u5152\u6B4C",
    "music.menu.cnPop.title": "\u4E2D\u6587\u6D41\u884C\u6B4C",
    "music.menu.cnPop.desc": "\u4E2D\u6587\u6D41\u884C\u6B4C",
    "music.menu.enNursery.title": "\u82F1\u6587\u5152\u6B4C",
    "music.menu.enNursery.desc": "\u82F1\u6587\u5152\u6B4C",
    "music.menu.enPop.title": "\u82F1\u6587\u6D41\u884C\u6B4C",
    "music.menu.enPop.desc": "\u82F1\u6587\u6D41\u884C\u6B4C",
    "music.chineseNursery.title": "\u4E2D\u6587\u5152\u6B4C",
    "music.chineseNursery.subtitle": "\u7D93\u5178\u5152\u6B4C\uFF0C\u807D\u6B4C\u5B78\u82F1\u8A9E",
    "music.chinesePop.title": "\u4E2D\u6587\u6D41\u884C",
    "music.chinesePop.subtitle": "\u597D\u807D\u7684\u4E2D\u6587\u6D41\u884C\u6B4C\u66F2",
    "music.englishNursery.title": "\u82F1\u6587\u5152\u6B4C",
    "music.englishNursery.subtitle": "\u82F1\u6587\u5152\u6B4C\uFF0C\u807D\u6B4C\u5B78\u82F1\u8A9E",
    "music.englishPop.title": "\u82F1\u6587\u6D41\u884C",
    "music.englishPop.subtitle": "\u7D93\u5178\u82F1\u6587\u6D41\u884C\u91D1\u66F2",
    "music.songsUnit": "\u9996\u6B4C\u66F2",
    "music.unknownArtist": "\u672A\u77E5",
    "music.play": "\u64AD\u653E",
    "music.loading": "\u8F09\u5165\u4E2D",
    "music.refresh": "\u66F4\u65B0",
    "music.loadFailed": "\u8B80\u53D6\u8CC7\u6599\u5931\u6557",
    "music.dataEmpty": "\u8CC7\u6599\u70BA\u7A7A\u6216\u683C\u5F0F\u4E0D\u7B26",
    "music.lyricLoading": "\u6B4C\u8A5E\u8F09\u5165\u4E2D",
    "music.noLyric": "\u66AB\u7121\u6B4C\u8A5E",
    "music.emptyName": "(\u7A7A)",
    "music.noAudio": "\u66AB\u7121",
    "music.playBtn": "\u64AD\u653E",
    "music.pauseBtn": "\u66AB\u505C",
    "music.resumeBtn": "\u7E7C\u7E8C",
    "music.stopBtn": "\u505C\u6B62",
    "music.player": "\u64AD\u653E\u5668",
    "music.noContent": "\u66AB\u7121\u5167\u5BB9"
  },
  en: {
    "music.menu.cnNursery.title": "Chinese Nursery Rhymes",
    "music.menu.cnNursery.desc": "Chinese nursery rhymes",
    "music.menu.cnPop.title": "Chinese Pop Songs",
    "music.menu.cnPop.desc": "Chinese pop songs",
    "music.menu.enNursery.title": "English Nursery Rhymes",
    "music.menu.enNursery.desc": "English nursery rhymes",
    "music.menu.enPop.title": "English Pop Songs",
    "music.menu.enPop.desc": "English pop songs",
    "music.chineseNursery.title": "Chinese Nursery Rhymes",
    "music.chineseNursery.subtitle": "Classic nursery rhymes, learn by listening",
    "music.chinesePop.title": "Chinese Pop",
    "music.chinesePop.subtitle": "Nice Chinese pop songs",
    "music.englishNursery.title": "English Nursery Rhymes",
    "music.englishNursery.subtitle": "English nursery rhymes, learn English by listening",
    "music.englishPop.title": "English Pop",
    "music.englishPop.subtitle": "Classic English pop hits",
    "music.songsUnit": "songs",
    "music.unknownArtist": "Unknown",
    "music.play": "Play",
    "music.loading": "Loading",
    "music.refresh": "Refresh",
    "music.loadFailed": "Failed to load data",
    "music.dataEmpty": "Data is empty or malformed",
    "music.lyricLoading": "Loading lyrics",
    "music.noLyric": "No lyrics",
    "music.emptyName": "(empty)",
    "music.noAudio": "N/A",
    "music.playBtn": "Play",
    "music.pauseBtn": "Pause",
    "music.resumeBtn": "Resume",
    "music.stopBtn": "Stop",
    "music.player": "Player",
    "music.noContent": "No content"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// openedu-react:react
var React = globalThis.__OPENEDU_REACT__;
if (!React) throw new Error("OpenEDU React runtime is not available");
var Children = React.Children;
var Component = React.Component;
var Fragment = React.Fragment;
var Profiler = React.Profiler;
var PureComponent = React.PureComponent;
var StrictMode = React.StrictMode;
var Suspense = React.Suspense;
var __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
var act = React.act;
var cloneElement = React.cloneElement;
var createContext = React.createContext;
var createElement = React.createElement;
var createFactory = React.createFactory;
var createRef = React.createRef;
var forwardRef = React.forwardRef;
var isValidElement = React.isValidElement;
var lazy = React.lazy;
var memo = React.memo;
var startTransition = React.startTransition;
var unstable_act = React.unstable_act;
var useCallback = React.useCallback;
var useContext = React.useContext;
var useDebugValue = React.useDebugValue;
var useDeferredValue = React.useDeferredValue;
var useEffect = React.useEffect;
var useId = React.useId;
var useImperativeHandle = React.useImperativeHandle;
var useInsertionEffect = React.useInsertionEffect;
var useLayoutEffect = React.useLayoutEffect;
var useMemo = React.useMemo;
var useReducer = React.useReducer;
var useRef = React.useRef;
var useState = React.useState;
var useSyncExternalStore = React.useSyncExternalStore;
var useTransition = React.useTransition;
var version = React.version;

// shared/music/fetchJson.ts
async function safeJsonFetch(url) {
  const response = await fetch(url);
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}. ${text.slice(0, 160)}`);
  }
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    throw new Error(`Expected JSON from ${url}, got "${contentType}". ${text.slice(0, 160)}`);
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON from ${url}`);
  }
}

// shared/music/Modal.tsx
function Modal({ open, title, onClose, width = 680, children }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  const panelWidth = typeof width === "number" ? `${width}px` : width;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 1e3,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16
      },
      onMouseDown: onClose
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        style: {
          width: panelWidth,
          maxWidth: "96vw",
          maxHeight: "86vh",
          overflow: "auto",
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 18px 48px rgba(0,0,0,0.24)"
        },
        onMouseDown: (event) => event.stopPropagation()
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "14px 20px",
            borderBottom: "1px solid #f0f0f0"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0 } }, title),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            "aria-label": "Close",
            onClick: onClose,
            style: {
              border: "none",
              background: "transparent",
              color: "#888",
              fontSize: 22,
              lineHeight: 1,
              cursor: "pointer"
            }
          },
          "\xD7"
        )
      ),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, children)
    )
  );
}

// shared/music/useAudioPlayer.ts
function useAudioPlayer() {
  const audioRef = useRef(null);
  const [hasAudio, setHasAudio] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);
  const destroyAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  }, []);
  const play = useCallback(
    (url) => {
      destroyAudio();
      const audio = new Audio(url);
      audio.volume = volume;
      audio.ontimeupdate = () => setCurrentTime(audio.currentTime);
      audio.onloadedmetadata = () => setDuration(audio.duration);
      audio.onended = () => {
        setIsPlaying(false);
        setCurrentTime(0);
      };
      audio.onerror = () => setIsPlaying(false);
      audioRef.current = audio;
      setHasAudio(true);
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    },
    [destroyAudio, volume]
  );
  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);
  const resume = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, []);
  const stop = useCallback(() => {
    destroyAudio();
    setHasAudio(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [destroyAudio]);
  const seek = useCallback(
    (time) => {
      const audio = audioRef.current;
      if (!audio) return;
      const max = duration > 0 ? duration : Infinity;
      const clamped = Math.max(0, Math.min(time, max));
      audio.currentTime = clamped;
      setCurrentTime(clamped);
    },
    [duration]
  );
  const setVolume = useCallback((v) => {
    const clamped = Math.max(0, Math.min(v, 1));
    setVolumeState(clamped);
    if (audioRef.current) audioRef.current.volume = clamped;
  }, []);
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);
  return {
    hasAudio,
    isPlaying,
    currentTime,
    duration,
    volume,
    play,
    pause,
    resume,
    stop,
    seek,
    setVolume
  };
}

// shared/music/lyrics.ts
var LINE_REGEX = /^\[(\d{2}):(\d{2})\.(\d{2,3})(?::zh)?\]\s*(.*)$/;
function parseLRC(lrcText) {
  const map = /* @__PURE__ */ new Map();
  for (const line of lrcText.split("\n")) {
    const match = line.match(LINE_REGEX);
    if (!match) continue;
    const min = parseInt(match[1], 10);
    const sec = parseInt(match[2], 10);
    const ms = parseInt(match[3].padEnd(3, "0"), 10);
    const time = Number((min * 60 + sec + ms / 1e3).toFixed(3));
    const text = match[4].trim();
    if (!text) continue;
    const entry = map.get(time) ?? { time, text: "" };
    if (line.includes(":zh]")) {
      entry.textZh = text;
    } else {
      entry.text = text;
    }
    map.set(time, entry);
  }
  return Array.from(map.values()).filter((e) => e.text || e.textZh).sort((a, b) => a.time - b.time);
}

// shared/music/useLyrics.ts
function useLyrics(lyricUrl) {
  const [lines, setLines] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLines([]);
    if (!lyricUrl) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(lyricUrl).then((res) => res.text()).then((text) => {
      if (!cancelled) setLines(parseLRC(text));
    }).catch(() => {
      if (!cancelled) setLines([]);
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [lyricUrl]);
  return { lines, loading };
}

// shared/music/SongPlayerModal.tsx
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec.toString().padStart(2, "0")}`;
}
function SongPlayerModal({ open, song, audioUrl, lyricUrl, onClose, t }) {
  const player = useAudioPlayer();
  const { lines: lyrics, loading: lyricsLoading } = useLyrics(
    open && song ? lyricUrl || void 0 : void 0
  );
  const songKey = song?.name ?? "";
  useEffect(() => {
    player.stop();
  }, [songKey, open, player.stop]);
  const activeIndex = useMemo(() => {
    if (!player.isPlaying && player.currentTime === 0) return -1;
    for (let i = lyrics.length - 1; i >= 0; i -= 1) {
      if (player.currentTime >= lyrics[i].time) return i;
    }
    return -1;
  }, [player.currentTime, player.isPlaying, lyrics]);
  const lyricContainerRef = useRef(null);
  useEffect(() => {
    if (activeIndex < 0) return;
    lyricContainerRef.current?.querySelector(".lyric-active")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activeIndex]);
  const togglePlay = () => {
    if (player.isPlaying) player.pause();
    else if (player.hasAudio && player.currentTime > 0) player.resume();
    else player.play(audioUrl);
  };
  const toggleLabel = player.isPlaying ? t("music.pauseBtn") : player.hasAudio && player.currentTime > 0 ? t("music.resumeBtn") : t("music.playBtn");
  const handleProgressClick = (event) => {
    if (!player.duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min((event.clientX - rect.left) / rect.width, 1));
    player.seek(ratio * player.duration);
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      open,
      onClose,
      width: 700,
      title: /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, song?.name || t("music.player")), song && audioUrl && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          onClick: togglePlay,
          style: {
            padding: "4px 14px",
            borderRadius: 8,
            border: "1px solid #1677ff",
            background: player.isPlaying ? "#fff" : "#1677ff",
            color: player.isPlaying ? "#1677ff" : "#fff",
            cursor: "pointer"
          }
        },
        toggleLabel
      ), player.hasAudio && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          onClick: player.stop,
          style: { padding: "4px 14px", borderRadius: 8, border: "1px solid #d9d9d9", background: "#fff", cursor: "pointer" }
        },
        t("music.stopBtn")
      )))
    },
    song ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "0 20px 20px" } }, audioUrl && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 12, padding: "8px 0", borderBottom: "1px solid #f0f0f0" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#888", minWidth: 35 } }, formatTime(player.currentTime)), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        onClick: handleProgressClick,
        style: {
          flex: 1,
          height: 6,
          background: "#e8e8e8",
          borderRadius: 3,
          position: "relative",
          cursor: player.duration > 0 ? "pointer" : "default"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          style: {
            width: `${player.duration > 0 ? player.currentTime / player.duration * 100 : 0}%`,
            height: "100%",
            background: "#1677ff",
            borderRadius: 3
          }
        }
      )
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#888", minWidth: 35 } }, formatTime(player.duration))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#888" } }, "\u{1F50A}"), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "input",
      {
        type: "range",
        "aria-label": "volume",
        min: 0,
        max: 1,
        step: 0.05,
        value: player.volume,
        onChange: (event) => player.setVolume(Number(event.target.value)),
        style: { width: 90 }
      }
    ))), lyrics.length > 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        ref: lyricContainerRef,
        style: { padding: "8px 0", maxHeight: "55vh", overflowY: "auto" }
      },
      lyrics.map((line, index) => {
        const active = index === activeIndex;
        return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            key: index,
            className: active ? "lyric-active" : "",
            onClick: () => player.seek(line.time),
            style: {
              padding: "8px 12px",
              background: active ? "#e6f4ff" : "transparent",
              borderRadius: 4,
              textAlign: "center",
              cursor: player.hasAudio ? "pointer" : "default"
            }
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            "div",
            {
              style: {
                fontSize: active ? 22 : 14,
                fontWeight: active ? 700 : 400,
                color: active ? "#1677ff" : "#333",
                lineHeight: 1.8
              }
            },
            line.text || line.textZh,
            line.text && line.textZh && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: active ? "#4096ff" : "#999", marginLeft: 8 } }, "/ ", line.textZh)
          )
        );
      })
    ) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 40, color: "#999" } }, lyricsLoading ? t("music.lyricLoading") : t("music.noLyric")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 12, padding: "12px 0", borderTop: "1px solid #f0f0f0" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 16, fontWeight: 500 } }, song.name), song.en && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 14, color: "#555", marginTop: 2 } }, song.en))) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 40, textAlign: "center", color: "#999" } }, t("music.noContent"))
  );
}

// shared/music/SongsPage.tsx
function toggleKey(source, key) {
  const next = new Set(source);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  return next;
}
function SongsPage({ contentApi, courseId, category, t, locale }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openGroups, setOpenGroups] = useState(/* @__PURE__ */ new Set());
  const [modalOpen, setModalOpen] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);
  const resolveUrl = (relativePath) => {
    if (!relativePath) return "";
    if (/^https?:\/\//i.test(relativePath)) return relativePath;
    return contentApi.assetUrl(courseId, relativePath);
  };
  const hasAudio = (item) => !!item.audio && item.audio !== "/audio/";
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setOpenGroups(/* @__PURE__ */ new Set());
    safeJsonFetch(contentApi.assetUrl(courseId, "data.json")).then((json) => {
      if (cancelled) return;
      const picked = (json.categories ?? []).filter(
        (entry) => !category || entry.name === category
      );
      if (picked.flatMap((entry) => entry.items ?? []).length === 0) {
        setError({ kind: "empty" });
        return;
      }
      setData(json);
    }).catch((reason) => {
      if (!cancelled) {
        setError({ kind: "http", detail: reason instanceof Error ? reason.message : String(reason) });
      }
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi, courseId, category]);
  const groups = useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    (data?.categories ?? []).filter((entry) => !category || entry.name === category).forEach((entry) => {
      (entry.items ?? []).forEach((item) => {
        const key = String(item.artist ?? "").trim() || t("music.unknownArtist");
        const list = map.get(key) ?? [];
        list.push(item);
        map.set(key, list);
      });
    });
    return [...map.entries()].map(([artist, list]) => ({ artist, list }));
  }, [data, category, t]);
  if (loading) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 48, textAlign: "center", color: "#999" } }, t("music.loading"));
  }
  if (error) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 24 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", { style: { color: "#ff7875" } }, t("music.loadFailed")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#888", fontSize: 13 } }, error.kind === "empty" ? t("music.dataEmpty") : error.detail));
  }
  if (!data) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { height: "100%", padding: 20, maxWidth: 960, margin: "0 auto", overflowY: "auto", boxSizing: "border-box" } }, groups.map((group, groupIndex) => {
    const open = openGroups.has(groupIndex);
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: `${group.artist}-${groupIndex}`,
        style: { marginBottom: 12, border: "1px solid #f0f0f0", borderRadius: 10, overflow: "hidden" }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          onClick: () => setOpenGroups((prev) => toggleKey(prev, groupIndex)),
          style: {
            width: "100%",
            padding: "12px 16px",
            border: "none",
            background: open ? "#f7f9ff" : "#fff",
            textAlign: "left",
            cursor: "pointer"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { style: { fontSize: 16 } }, group.artist),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { marginLeft: 8, color: "#888", fontSize: 13 } }, group.list.length, " ", t("music.songsUnit"))
      ),
      open && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { background: "#fff" } }, group.list.map((item, itemIndex) => {
        const itemSubText = locale === "zh-TW" ? item.zhTW ?? item.zh ?? item.en : locale === "en" ? item.en : item.zh ?? item.en;
        return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            key: `${groupIndex}-${itemIndex}-${item.name}`,
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              padding: "8px 12px",
              borderTop: itemIndex > 0 ? "1px solid #f0f0f0" : "none"
            }
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 14 } }, item.name || t("music.emptyName")), itemSubText && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 11, color: "#999", marginTop: 2 } }, itemSubText)),
          hasAudio(item) ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            "button",
            {
              type: "button",
              onClick: () => {
                setCurrentSong(item);
                setModalOpen(true);
              },
              style: {
                flexShrink: 0,
                marginLeft: 12,
                border: "none",
                background: "transparent",
                color: "#4096ff",
                fontSize: 14,
                cursor: "pointer"
              }
            },
            t("music.play")
          ) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { flexShrink: 0, marginLeft: 12, color: "#ccc", fontSize: 13 } }, t("music.noAudio"))
        );
      }))
    );
  }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    SongPlayerModal,
    {
      open: modalOpen,
      song: currentSong,
      audioUrl: currentSong && hasAudio(currentSong) ? resolveUrl(currentSong.audio) : "",
      lyricUrl: currentSong?.lyric ? resolveUrl(currentSong.lyric) : "",
      onClose: () => {
        setModalOpen(false);
        setCurrentSong(null);
      },
      t
    }
  ));
}

// plugins/music-cn-nursery/src/index.tsx
var ENTRY_ID = "music-cn-nursery";
var ROUTE = "/music/cn-nursery";
var COURSE_ID = "ChineseSongs";
var CATEGORY = SONG_CATEGORY.nursery;
var ICON = "\u{1F9F8}";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const musicApi = ctx.getApi("music-core");
    const contentApi = ctx.getApi("content-core");
    if (!musicApi) throw new Error("music-cn-nursery requires the platform music API");
    if (!contentApi) throw new Error("music-cn-nursery requires the platform content API");
    const t = createT(ctx);
    const title = t("music.menu.cnNursery.title");
    musicApi.registerMusic({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: ICON,
      description: t("music.menu.cnNursery.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SongsPage,
        {
          contentApi,
          courseId: COURSE_ID,
          category: CATEGORY,
          titleKey: "music.chineseNursery.title",
          subtitleKey: "music.chineseNursery.subtitle",
          t: createT(routeCtx),
          locale: routeCtx.locale
        }
      )
    });
    cleanup = () => musicApi.unregisterMusic(ENTRY_ID);
  },
  deactivate() {
    cleanup?.();
    cleanup = void 0;
  }
};
var src_default = plugin;
export {
  src_default as default
};
