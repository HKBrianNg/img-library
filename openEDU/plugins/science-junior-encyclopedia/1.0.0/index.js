// plugins/science-junior-encyclopedia/manifest.json
var manifest_default = {
  id: "science-junior-encyclopedia",
  name: "Junior Encyclopedia",
  nameI18n: {
    "zh-CN": "\u5C11\u513F\u767E\u79D1",
    "zh-TW": "\u5C11\u5152\u767E\u79D1",
    en: "Junior Encyclopedia"
  },
  version: "1.0.0",
  entitlement: "science",
  publisher: "OpenEDU Labs",
  description: "\u5C11\u513F\u767E\u79D1\uFF1A\u6309\u5206\u7C7B\u63A2\u7D22\u4E16\u754C\uFF0C\u56FE\u6587\u8BE6\u60C5\u4E0E\u6D4F\u89C8\u5668\u6717\u8BFB\u3002",
  descriptionI18n: {
    "zh-CN": "\u5C11\u513F\u767E\u79D1\uFF1A\u6309\u5206\u7C7B\u63A2\u7D22\u4E16\u754C\uFF0C\u56FE\u6587\u8BE6\u60C5\u4E0E\u6D4F\u89C8\u5668\u6717\u8BFB\u3002",
    "zh-TW": "\u5C11\u5152\u767E\u79D1\uFF1A\u6309\u5206\u985E\u63A2\u7D22\u4E16\u754C\uFF0C\u5716\u6587\u8A73\u60C5\u8207\u700F\u89BD\u5668\u6717\u8B80\u3002",
    en: "Explore the world by category with illustrated details and browser read-aloud."
  },
  icon: "\u{1F30D}",
  downloads: 3600,
  rating: 4.7,
  ratingCount: 26,
  publishedAt: "2026-12-10",
  lastUpdated: "2026-12-10",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/JuniorEncyclopedia/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/JuniorEncyclopedia/content",
  categories: ["science", "reading"],
  enabled: true,
  entry: "src/index.tsx"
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

// shared/science/i18n.ts
var messages = {
  "zh-CN": {
    "science.menu.knowledge.title": "\u77E5\u8BC6\u5E93",
    "science.menu.knowledge.desc": "\u7CFB\u7EDF\u5316\u77E5\u8BC6\u7BA1\u7406\uFF0C\u6784\u5EFA\u4E2A\u4EBA\u77E5\u8BC6\u4F53\u7CFB",
    "science.menu.encyclopedia.title": "\u5C11\u513F\u767E\u79D1",
    "science.menu.encyclopedia.desc": "\u63A2\u7D22\u4E16\u754C\u7684\u5965\u79D8\uFF0C\u6EE1\u8DB3\u597D\u5947\u5FC3",
    "knowledgebase.title": "\u77E5\u8BC6\u5E93",
    "knowledgebase.description": "\u7CFB\u7EDF\u5316\u77E5\u8BC6\u7BA1\u7406\uFF0C\u6784\u5EFA\u4E2A\u4EBA\u77E5\u8BC6\u4F53\u7CFB",
    "knowledgebase.backToLobby": "\u8FD4\u56DE\u4E66\u7C4D",
    "knowledgebase.speechNotSupported": "\u60A8\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BED\u97F3\u6717\u8BFB",
    "knowledgebase.loading": "\u6B63\u5728\u52A0\u8F7D\u77E5\u8BC6\u5E93\u2026",
    "knowledgebase.loadFailed": "\u52A0\u8F7D\u5931\u8D25",
    "knowledgebase.noContent": "\u6682\u65E0\u5185\u5BB9",
    "knowledgebase.chapterUnit": "\u4E2A\u4E3B\u9898",
    "knowledgebase.backToChapters": "\u5168\u90E8\u4E3B\u9898",
    "knowledgebase.tapToRead": "\u70B9\u6587\u5B57\u6717\u8BFB",
    "knowledgebase.tapToReadYue": "\u70B9\u300C\u7CA4\u300D\u7528\u7CA4\u8BED\u6717\u8BFB",
    "knowledgebase.zhReadNormal": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u666E\u901A\u8BDD",
    "knowledgebase.zhReadYue": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u7CA4\u8BED",
    "knowledgebase.zhReadTip": "\u5207\u6362\u4E2D\u6587\u8BFB\u97F3\uFF08\u8BE6\u60C5\u91CC\u70B9\u4E2D\u6587\u9898\u76EE\u3001\u4E2D\u6587\u6B63\u6587\u90FD\u4F1A\u8DDF\u968F\uFF09",
    "knowledgebase.reading": "\u6717\u8BFB\u4E2D\u2026\uFF08\u518D\u70B9\u505C\u6B62\uFF09",
    "knowledgebase.prev": "\u4E0A\u4E00\u4E2A",
    "knowledgebase.next": "\u4E0B\u4E00\u4E2A",
    "juniorEncyclopedia.title": "\u5C11\u513F\u767E\u79D1",
    "juniorEncyclopedia.description": "\u63A2\u7D22\u4E16\u754C\u7684\u5965\u79D8\uFF0C\u6EE1\u8DB3\u597D\u5947\u5FC3",
    "juniorEncyclopedia.backToLobby": "\u8FD4\u56DE\u4E66\u7C4D",
    "juniorEncyclopedia.loading": "\u52A0\u8F7D\u4E2D\u2026",
    "juniorEncyclopedia.loadFailed": "\u6570\u636E\u52A0\u8F7D\u5931\u8D25",
    "juniorEncyclopedia.emptyData": "\u6570\u636E\u4E3A\u7A7A\u6216\u683C\u5F0F\u4E0D\u5339\u914D",
    "juniorEncyclopedia.contentLoading": "\u52A0\u8F7D\u5185\u5BB9\u4E2D\u2026",
    "juniorEncyclopedia.contentFailed": "\u5185\u5BB9\u52A0\u8F7D\u5931\u8D25",
    "juniorEncyclopedia.viewDetail": "\u67E5\u770B\u8BE6\u60C5",
    "juniorEncyclopedia.detail": "\u8BE6\u7EC6\u5185\u5BB9",
    "juniorEncyclopedia.english": "Eng",
    "juniorEncyclopedia.chinese": "\u4E2D\u6587",
    "juniorEncyclopedia.stop": "\u505C\u6B62",
    "juniorEncyclopedia.paused": "\u5DF2\u6682\u505C",
    "juniorEncyclopedia.noContent": "\u65E0\u5185\u5BB9",
    "juniorEncyclopedia.illustration": "\u63D2\u56FE"
  },
  "zh-TW": {
    "science.menu.knowledge.title": "\u77E5\u8B58\u5EAB",
    "science.menu.knowledge.desc": "\u7CFB\u7D71\u5316\u77E5\u8B58\u7BA1\u7406\uFF0C\u5EFA\u69CB\u500B\u4EBA\u77E5\u8B58\u9AD4\u7CFB",
    "science.menu.encyclopedia.title": "\u5C11\u5152\u767E\u79D1",
    "science.menu.encyclopedia.desc": "\u63A2\u7D22\u4E16\u754C\u7684\u5967\u79D8\uFF0C\u6EFF\u8DB3\u597D\u5947\u5FC3",
    "knowledgebase.title": "\u77E5\u8B58\u5EAB",
    "knowledgebase.description": "\u7CFB\u7D71\u5316\u77E5\u8B58\u7BA1\u7406\uFF0C\u5EFA\u69CB\u500B\u4EBA\u77E5\u8B58\u9AD4\u7CFB",
    "knowledgebase.backToLobby": "\u8FD4\u56DE\u66F8\u7C4D",
    "knowledgebase.speechNotSupported": "\u60A8\u7684\u700F\u89BD\u5668\u4E0D\u652F\u63F4\u8A9E\u97F3\u6717\u8B80",
    "knowledgebase.loading": "\u6B63\u5728\u8F09\u5165\u77E5\u8B58\u5EAB\u2026",
    "knowledgebase.loadFailed": "\u8F09\u5165\u5931\u6557",
    "knowledgebase.noContent": "\u66AB\u7121\u5167\u5BB9",
    "knowledgebase.chapterUnit": "\u500B\u4E3B\u984C",
    "knowledgebase.backToChapters": "\u5168\u90E8\u4E3B\u984C",
    "knowledgebase.tapToRead": "\u9EDE\u6587\u5B57\u6717\u8B80",
    "knowledgebase.tapToReadYue": "\u9EDE\u300C\u7CB5\u300D\u7528\u7CB5\u8A9E\u6717\u8B80",
    "knowledgebase.zhReadNormal": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u570B\u8A9E",
    "knowledgebase.zhReadYue": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u7CB5\u8A9E",
    "knowledgebase.zhReadTip": "\u5207\u63DB\u4E2D\u6587\u8B80\u97F3\uFF08\u8A73\u60C5\u88E1\u9EDE\u4E2D\u6587\u984C\u76EE\u3001\u4E2D\u6587\u6B63\u6587\u90FD\u6703\u8DDF\u96A8\uFF09",
    "knowledgebase.reading": "\u6717\u8B80\u4E2D\u2026\uFF08\u518D\u9EDE\u505C\u6B62\uFF09",
    "knowledgebase.prev": "\u4E0A\u4E00\u500B",
    "knowledgebase.next": "\u4E0B\u4E00\u500B",
    "juniorEncyclopedia.title": "\u5C11\u5152\u767E\u79D1",
    "juniorEncyclopedia.description": "\u63A2\u7D22\u4E16\u754C\u7684\u5967\u79D8\uFF0C\u6EFF\u8DB3\u597D\u5947\u5FC3",
    "juniorEncyclopedia.backToLobby": "\u8FD4\u56DE\u66F8\u7C4D",
    "juniorEncyclopedia.loading": "\u8F09\u5165\u4E2D\u2026",
    "juniorEncyclopedia.loadFailed": "\u8CC7\u6599\u8F09\u5165\u5931\u6557",
    "juniorEncyclopedia.emptyData": "\u8CC7\u6599\u70BA\u7A7A\u6216\u683C\u5F0F\u4E0D\u7B26",
    "juniorEncyclopedia.contentLoading": "\u8F09\u5165\u5167\u5BB9\u4E2D\u2026",
    "juniorEncyclopedia.contentFailed": "\u5167\u5BB9\u8F09\u5165\u5931\u6557",
    "juniorEncyclopedia.viewDetail": "\u67E5\u770B\u8A73\u60C5",
    "juniorEncyclopedia.detail": "\u8A73\u7D30\u5167\u5BB9",
    "juniorEncyclopedia.english": "Eng",
    "juniorEncyclopedia.chinese": "\u4E2D\u6587",
    "juniorEncyclopedia.stop": "\u505C\u6B62",
    "juniorEncyclopedia.paused": "\u5DF2\u66AB\u505C",
    "juniorEncyclopedia.noContent": "\u7121\u5167\u5BB9",
    "juniorEncyclopedia.illustration": "\u63D2\u5716"
  },
  en: {
    "science.menu.knowledge.title": "Knowledge Base",
    "science.menu.knowledge.desc": "Systematic knowledge management to build your knowledge system",
    "science.menu.encyclopedia.title": "Kids Encyclopedia",
    "science.menu.encyclopedia.desc": "Explore mysteries of the world and satisfy curiosity",
    "knowledgebase.title": "Knowledge Base",
    "knowledgebase.description": "Systematic knowledge management",
    "knowledgebase.backToLobby": "Back to Books",
    "knowledgebase.speechNotSupported": "Your browser does not support speech synthesis",
    "knowledgebase.loading": "Loading knowledge base\u2026",
    "knowledgebase.loadFailed": "Failed to load",
    "knowledgebase.noContent": "No content yet",
    "knowledgebase.chapterUnit": "topics",
    "knowledgebase.backToChapters": "All topics",
    "knowledgebase.tapToRead": "Tap text to read",
    "knowledgebase.tapToReadYue": "Tap \u300CCantonese\u300D to read in Cantonese",
    "knowledgebase.zhReadNormal": "ZH reading: Mandarin",
    "knowledgebase.zhReadYue": "ZH reading: Cantonese",
    "knowledgebase.zhReadTip": "Switch Chinese reading (applies to tapping the Chinese title and body in the detail view)",
    "knowledgebase.reading": "Reading\u2026 (tap to stop)",
    "knowledgebase.prev": "Previous",
    "knowledgebase.next": "Next",
    "juniorEncyclopedia.title": "Junior Encyclopedia",
    "juniorEncyclopedia.description": "Explore the wonders of the world",
    "juniorEncyclopedia.backToLobby": "Back to Books",
    "juniorEncyclopedia.loading": "Loading\u2026",
    "juniorEncyclopedia.loadFailed": "Failed to load data",
    "juniorEncyclopedia.emptyData": "Data is empty or has an unexpected format",
    "juniorEncyclopedia.contentLoading": "Loading content\u2026",
    "juniorEncyclopedia.contentFailed": "Failed to load content",
    "juniorEncyclopedia.viewDetail": "View details",
    "juniorEncyclopedia.detail": "Details",
    "juniorEncyclopedia.english": "Eng",
    "juniorEncyclopedia.chinese": "\u4E2D\u6587",
    "juniorEncyclopedia.stop": "Stop",
    "juniorEncyclopedia.paused": "Paused",
    "juniorEncyclopedia.noContent": "No content",
    "juniorEncyclopedia.illustration": "Illustration"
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

// shared/science/constants.ts
var JUNIOR_COURSE_ID = "JuniorEncyclopedia";

// shared/science/fetchJson.ts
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

// shared/science/Modal.tsx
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

// shared/science/cantoneseText.ts
function toHkText(text) {
  return text;
}

// shared/science/speech.ts
var STORAGE_KEY = "openedu:speech_settings";
var DEFAULT_SETTINGS = {
  zhVoice: null,
  enVoice: null,
  rate: 0.9,
  pitch: 1
};
var speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;
var clamp = (n, min, max) => Math.min(max, Math.max(min, n));
function loadSpeechSettings() {
  if (typeof window === "undefined") return { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      zhVoice: typeof parsed.zhVoice === "string" ? parsed.zhVoice : null,
      enVoice: typeof parsed.enVoice === "string" ? parsed.enVoice : null,
      rate: typeof parsed.rate === "number" ? clamp(parsed.rate, 0.5, 1.6) : DEFAULT_SETTINGS.rate,
      pitch: typeof parsed.pitch === "number" ? clamp(parsed.pitch, 0.5, 1.6) : DEFAULT_SETTINGS.pitch
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}
var voicesCache = [];
function readVoices() {
  if (!speechSupported) return [];
  const v = window.speechSynthesis.getVoices();
  if (v && v.length) voicesCache = v;
  return voicesCache;
}
function loadVoices() {
  if (!speechSupported) return Promise.resolve([]);
  const now = readVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener("voiceschanged", onChange);
      resolve(readVoices());
    };
    const onChange = () => finish();
    window.speechSynthesis.addEventListener("voiceschanged", onChange);
    window.setTimeout(finish, 3e3);
  });
}
var ZH_PREFERRED = [
  "xiaoxiao",
  "yunxi",
  "yunyang",
  "xiaoyi",
  "yunxia",
  "xiaohan",
  // 微软神经网络/在线自然语音
  "\u6653\u6653",
  "\u4E91\u5E0C",
  "\u4E91\u626C",
  "\u6653\u4F0A",
  "yaoyao",
  "yaoyao",
  "kangkang",
  // Windows 自带的现代中文音色
  "huihui"
  // 最老的一个，兜底
];
var EN_PREFERRED = ["aria", "jenny", "guy", "sara", "libby", "sonia", "ryan", "natural", "zira", "david", "hazel"];
function scoreVoice(voice, lang) {
  const name = voice.name.toLowerCase();
  const vLang = voice.lang.toLowerCase();
  const base = lang.slice(0, 2).toLowerCase();
  if (!vLang.startsWith(base)) return -1;
  let score = 0;
  if (vLang === lang.toLowerCase()) score += 20;
  if (/online|natural|neural|神经|自然/.test(name)) score += 60;
  if (voice.localService) score += 150;
  const list = lang === "zh-CN" ? ZH_PREFERRED : EN_PREFERRED;
  const idx = list.findIndex((k) => name.includes(k));
  if (idx >= 0) score += Math.max(0, 50 - idx * 4);
  return score;
}
function listVoicesFor(lang) {
  const all = readVoices();
  if (!all.length) return [];
  return all.filter((v) => scoreVoice(v, lang) >= 0).sort((a, b) => scoreVoice(b, lang) - scoreVoice(a, lang));
}
function pickVoice(lang) {
  const settings = loadSpeechSettings();
  const wanted = lang === "en-US" ? settings.enVoice : lang === "zh-CN" ? settings.zhVoice : null;
  const all = readVoices();
  if (wanted) {
    const hit = all.find((v) => v.voiceURI === wanted);
    if (hit) return hit;
  }
  return listVoicesFor(lang)[0] ?? null;
}
function splitSentences(text) {
  return text.split(/(?<=[。！？；.!?;])/).map((s) => s.trim()).filter((s) => s.length > 0);
}
var MAX_CHUNK = 70;
var MIN_CHUNK = 16;
function chunkText(text) {
  const out = [];
  for (const sentence of splitSentences(text)) {
    if (sentence.length <= MAX_CHUNK) {
      out.push(sentence);
      continue;
    }
    const pieces = sentence.split(/(?<=[，,、])/).map((s) => s.trim()).filter(Boolean);
    if (pieces.length <= 1) {
      out.push(sentence);
      continue;
    }
    let buf = "";
    for (const piece of pieces) {
      if (buf && (buf + piece).length > MAX_CHUNK) {
        out.push(buf);
        buf = piece;
      } else {
        buf += piece;
      }
    }
    if (buf) out.push(buf);
  }
  const raw = out.length ? out : [text];
  const merged = [];
  for (const piece of raw) {
    if (merged.length && piece.length < MIN_CHUNK) merged[merged.length - 1] += piece;
    else merged.push(piece);
  }
  return merged;
}
var SPEAK_START_DELAY_MS = 50;
var SPEAK_WATCHDOG_MS = 2500;
var seq = 0;
var active = null;
var MAX_SINGLE_LENGTH = { "zh-CN": 80, "en-US": 260, "zh-HK": 80 };
function normalizePunctuation(text, lang) {
  if (lang !== "zh-CN") return text;
  return text.replace(/,/g, "\uFF0C").replace(/;/g, "\uFF1B").replace(/:/g, "\uFF1A").replace(/!/g, "\uFF01").replace(/\?/g, "\uFF1F");
}
function stopAllSpeech() {
  if (!speechSupported) return;
  const synth = window.speechSynthesis;
  if (!active && !synth.speaking && !synth.pending) return;
  if (active) {
    active.cancel();
    return;
  }
  synth.cancel();
}
function speak(options) {
  const noop = { cancel() {
  }, pause() {
  }, resume() {
  } };
  if (!speechSupported || !options.text) return noop;
  stopAllSpeech();
  const synth = window.speechSynthesis;
  const token = ++seq;
  const lang = options.lang;
  const text = normalizePunctuation(lang === "zh-HK" ? toHkText(options.text) : options.text, lang);
  const chunks = text.length > MAX_SINGLE_LENGTH[lang] ? chunkText(text) : [text];
  const settings = loadSpeechSettings();
  const voice = pickVoice(lang);
  const starts = [];
  let acc = 0;
  for (const c of chunks) {
    starts.push(acc);
    acc += c.length;
  }
  let finished = false;
  let ended = 0;
  let cancelled = false;
  let startTimer = 0;
  let watchdog = 0;
  let started = false;
  let retried = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (watchdog) {
      window.clearTimeout(watchdog);
      watchdog = 0;
    }
    if (active?.token === token) active = null;
    options.onEnd?.();
  };
  const handle = {
    cancel() {
      cancelled = true;
      if (startTimer) window.clearTimeout(startTimer);
      startTimer = 0;
      synth.cancel();
      finish();
    },
    pause() {
      if (!finished) synth.pause();
    },
    resume() {
      if (!finished) synth.resume();
    }
  };
  active = { token, cancel: handle.cancel };
  const rate = clamp(options.rate ?? settings.rate, 0.5, 1.6);
  const pitch = clamp(settings.pitch, 0.5, 1.6);
  startTimer = window.setTimeout(() => {
    if (cancelled || finished) return;
    startTimer = 0;
    if (synth.paused) synth.resume();
    const speakChunks = (useVoice) => {
      chunks.forEach((chunk, index) => {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = lang;
        if (useVoice) utterance.voice = useVoice;
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.onstart = () => {
          started = true;
          if (index === 0) options.onStart?.();
        };
        utterance.onboundary = (event) => {
          if (event.name !== "word" && event.name !== "sentence") return;
          options.onBoundary?.(starts[index] + event.charIndex);
        };
        utterance.onend = () => {
          ended += 1;
          if (ended >= chunks.length) finish();
        };
        utterance.onerror = (event) => {
          options.onError?.(event.error || "error");
          finish();
        };
        synth.speak(utterance);
      });
    };
    const armWatchdog = () => {
      watchdog = window.setTimeout(() => {
        if (cancelled || finished || started) return;
        if (voice && !retried) {
          retried = true;
          synth.cancel();
          options.onError?.("no-start-retry-default");
          speakChunks(null);
          armWatchdog();
          return;
        }
        options.onError?.("no-start");
        finish();
      }, SPEAK_WATCHDOG_MS);
    };
    speakChunks(voice);
    armWatchdog();
  }, SPEAK_START_DELAY_MS);
  return handle;
}
if (speechSupported) {
  void loadVoices();
}

// plugins/science-junior-encyclopedia/src/JuniorEncyclopedia.tsx
function actionButton(primary = false, disabled = false) {
  return {
    padding: "5px 12px",
    borderRadius: 8,
    border: `1px solid ${primary ? "#1677ff" : "#d9d9d9"}`,
    background: primary ? "#1677ff" : "#fff",
    color: primary ? "#fff" : disabled ? "#aaa" : "#333",
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: 13,
    opacity: disabled ? 0.55 : 1
  };
}
function toggleKey(source, key) {
  const next = new Set(source);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  return next;
}
function JuniorEncyclopedia({ contentApi, t }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [contentLoading, setContentLoading] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [currentContent, setCurrentContent] = useState(null);
  const [contentError, setContentError] = useState(null);
  const [openChapters, setOpenChapters] = useState(/* @__PURE__ */ new Set());
  const [openSections, setOpenSections] = useState(/* @__PURE__ */ new Set());
  const [highlightedSentenceIndex, setHighlightedSentenceIndex] = useState(-1);
  const [sentences, setSentences] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingLang, setSpeakingLang] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const speechHandleRef = useRef(null);
  const stopSpeech = () => {
    speechHandleRef.current?.cancel();
    speechHandleRef.current = null;
    if (speechSupported) window.speechSynthesis.cancel();
    setHighlightedSentenceIndex(-1);
    setIsSpeaking(false);
    setSpeakingLang(null);
    setIsPaused(false);
  };
  const togglePauseResume = () => {
    if (!speechSupported || isPaused === false && !isSpeaking) return;
    if (isPaused) {
      speechHandleRef.current?.resume();
      setIsPaused(false);
    } else {
      speechHandleRef.current?.pause();
      setIsPaused(true);
    }
  };
  const speakText = (text, lang) => {
    if (!text || !speechSupported) return;
    stopSpeech();
    const parts = splitSentences(text);
    const starts = [];
    let acc = 0;
    for (const part of parts) {
      starts.push(acc);
      acc += part.length;
    }
    setSentences(parts);
    setHighlightedSentenceIndex(-1);
    setIsSpeaking(true);
    setSpeakingLang(lang === "zh-CN" ? "cn" : "en");
    const resetState = () => {
      setHighlightedSentenceIndex(-1);
      setIsSpeaking(false);
      setSpeakingLang(null);
      setIsPaused(false);
    };
    speechHandleRef.current = speak({
      text,
      lang: lang ?? "en-US",
      onBoundary: (absIndex) => {
        let idx = starts.length - 1;
        for (let i = 0; i < starts.length; i += 1) {
          if (absIndex >= starts[i]) idx = i;
          else break;
        }
        setHighlightedSentenceIndex(idx);
      },
      onEnd: resetState
    });
  };
  useEffect(() => {
    return () => {
      speechHandleRef.current?.cancel();
      if (speechSupported) window.speechSynthesis.cancel();
    };
  }, []);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);
    safeJsonFetch(contentApi.assetUrl(JUNIOR_COURSE_ID, "data.json")).then((json) => {
      if (cancelled) return;
      if (!json?.chapters?.length) {
        setLoadError(t("juniorEncyclopedia.emptyData"));
        return;
      }
      setData(json);
    }).catch((reason) => {
      if (!cancelled) setLoadError(reason instanceof Error ? reason.message : String(reason));
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi, t]);
  const viewContent = async (item) => {
    stopSpeech();
    setModalVisible(true);
    setContentLoading(true);
    setContentError(null);
    setCurrentContent(null);
    setCurrentItem(item);
    try {
      const url = contentApi.assetUrl(JUNIOR_COURSE_ID, `content/${item.contentLink}.json`);
      setCurrentContent(await safeJsonFetch(url));
    } catch (reason) {
      setContentError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      setContentLoading(false);
    }
  };
  const closeModal = () => {
    stopSpeech();
    setModalVisible(false);
    setCurrentContent(null);
    setContentError(null);
  };
  const imageUrl = (link) => {
    if (!link) return void 0;
    if (/^https?:\/\//i.test(link)) return link;
    return contentApi.assetUrl(JUNIOR_COURSE_ID, `content/${link.replace(/^\/+/, "")}`);
  };
  const renderHighlighted = (text, lang, fontSize, color) => {
    if (isSpeaking && speakingLang === lang && sentences.length > 0) {
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize, lineHeight: 1.8, color } }, sentences.map((sentence, index) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "span",
        {
          key: index,
          style: {
            background: index === highlightedSentenceIndex ? "#fff3b0" : "transparent",
            borderRadius: 2,
            padding: "0 2px"
          }
        },
        sentence
      )));
    }
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize, lineHeight: 1.8, color } }, text);
  };
  if (loading) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 48, textAlign: "center", color: "#999" } }, t("juniorEncyclopedia.loading"));
  }
  if (loadError) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 32, color: "#d93025", textAlign: "center" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("juniorEncyclopedia.loadFailed")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { fontSize: 13 } }, loadError));
  }
  if (!data) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 20, maxWidth: 900, margin: "0 auto" } }, data.chapters.map((chapter, chapterIndex) => {
    const chapterKey = `chapter-${chapterIndex}`;
    const chapterOpen = openChapters.has(chapterKey);
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: chapterKey,
        style: { marginBottom: 12, border: "1px solid #eee", borderRadius: 12, overflow: "hidden" }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          onClick: () => setOpenChapters((prev) => toggleKey(prev, chapterKey)),
          style: {
            width: "100%",
            padding: "14px 16px",
            border: "none",
            background: chapterOpen ? "#f5f8ff" : "#fff",
            textAlign: "left",
            cursor: "pointer"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 17, fontWeight: 600 } }, chapter.name),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 13, color: "#888", marginTop: 2 } }, chapter.en)
      ),
      chapterOpen && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "0 16px 16px", background: "#fff" } }, chapter.descriptionCn && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#444", marginBottom: 4 } }, chapter.descriptionCn), chapter.descriptionEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#999", fontSize: 13, marginTop: 0 } }, chapter.descriptionEn), chapter.sections.map((section, sectionIndex) => {
        const sectionKey = `${chapterKey}-section-${sectionIndex}`;
        const sectionOpen = openSections.has(sectionKey);
        return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: sectionKey, style: { borderTop: "1px solid #f0f0f0" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            onClick: () => setOpenSections((prev) => toggleKey(prev, sectionKey)),
            style: {
              width: "100%",
              padding: "12px 4px",
              border: "none",
              background: "transparent",
              textAlign: "left",
              cursor: "pointer"
            }
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { style: { fontSize: 15 } }, section.name),
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { marginLeft: 8, color: "#888", fontSize: 13 } }, section.en)
        ), sectionOpen && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { background: "#fafafa", borderRadius: 8, overflow: "hidden", marginBottom: 10 } }, section.descriptionCn && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { fontSize: 14, color: "#555", margin: "8px 12px 2px" } }, section.descriptionCn), section.descriptionEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { fontSize: 13, color: "#999", margin: "0 12px 8px" } }, section.descriptionEn), section.items.map((item, itemIndex) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            key: `${item.contentLink}-${itemIndex}`,
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              padding: "8px 12px",
              borderTop: "1px solid #f0f0f0"
            }
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 14 } }, item.name), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 11, color: "#aaa" } }, item.en)),
          /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            "button",
            {
              type: "button",
              onClick: () => void viewContent(item),
              style: actionButton(true)
            },
            t("juniorEncyclopedia.viewDetail")
          )
        ))));
      }))
    );
  }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      open: modalVisible,
      onClose: closeModal,
      width: 680,
      title: /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontWeight: 600 } }, t("juniorEncyclopedia.detail")), currentItem && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 12 } }, currentItem.name, " \xB7 ", currentItem.en))
    },
    contentLoading ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 48, textAlign: "center", color: "#999" } }, t("juniorEncyclopedia.contentLoading")) : contentError ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 32, textAlign: "center", color: "#d93025" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("juniorEncyclopedia.contentFailed")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { fontSize: 12 } }, contentError)) : currentContent ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "12px 20px 0", display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        disabled: !currentContent.contentEn,
        onClick: () => speakText(currentContent.contentEn, "en-US"),
        style: actionButton(true, !currentContent.contentEn)
      },
      t("juniorEncyclopedia.english")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        disabled: !currentContent.contentCn,
        onClick: () => speakText(currentContent.contentCn, "zh-CN"),
        style: actionButton(true, !currentContent.contentCn)
      },
      t("juniorEncyclopedia.chinese")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: stopSpeech, style: actionButton(false) }, t("juniorEncyclopedia.stop")), isPaused && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#1677ff", fontSize: 13 } }, "\u23F8 ", t("juniorEncyclopedia.paused"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: { padding: 20, maxHeight: "60vh", overflowY: "auto" },
        onClick: togglePauseResume
      },
      currentContent.imageLink && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", marginBottom: 16 }, onClick: (event) => event.stopPropagation() }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "img",
        {
          src: imageUrl(currentContent.imageLink),
          alt: t("juniorEncyclopedia.illustration"),
          style: { maxWidth: "100%", borderRadius: 8 },
          onError: (event) => {
            event.currentTarget.style.display = "none";
          }
        }
      )),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 14 } }, renderHighlighted(currentContent.contentCn ?? "", "cn", 15, "#222")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, renderHighlighted(currentContent.contentEn ?? "", "en", 14, "#555"))
    )) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 40, textAlign: "center", color: "#999" } }, t("juniorEncyclopedia.noContent"))
  ));
}

// plugins/science-junior-encyclopedia/src/index.tsx
var cleanup;
var plugin = {
  id: "science-junior-encyclopedia",
  version: manifest_default.version,
  activate(ctx) {
    const scienceApi = ctx.getApi("science-core");
    const contentApi = ctx.getApi("content-core");
    if (!scienceApi) throw new Error("science-junior-encyclopedia requires the platform science API");
    if (!contentApi) throw new Error("science-junior-encyclopedia requires the platform content API");
    const t = createT(ctx);
    const title = t("science.menu.encyclopedia.title");
    scienceApi.registerScience({
      id: "science-junior-encyclopedia",
      title,
      route: "/science/encyclopedia",
      icon: "\u{1F30D}",
      description: t("science.menu.encyclopedia.desc")
    });
    ctx.registerRoute({
      path: "/science/encyclopedia",
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(JuniorEncyclopedia, { contentApi, t: createT(routeCtx) })
    });
    cleanup = () => scienceApi.unregisterScience("science-junior-encyclopedia");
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
