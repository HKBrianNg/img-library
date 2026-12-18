// plugins/english-vocabulary/manifest.json
var manifest_default = {
  id: "english-vocabulary",
  name: "English Vocabulary",
  nameI18n: {
    "zh-CN": "\u82F1\u6587\u5B57\u6C47",
    "zh-TW": "\u82F1\u6587\u5B57\u5F59",
    en: "English Vocabulary"
  },
  version: "1.0.0",
  entitlement: "english",
  publisher: "OpenEDU Labs",
  description: "\u6309\u7EA7\u522B\u5206\u7EC4\u7684\u82F1\u6587\u5B57\u6C47\u8868\uFF0C\u53EF\u6A21\u7CCA\u4E2D\u6587\u81EA\u6D4B\uFF0C\u70B9\u82F1\u6587\u542C\u82F1\u6587\u3001\u70B9\u4E2D\u6587\u542C\u4E2D\u6587\u3002",
  descriptionI18n: {
    "zh-CN": "\u6309\u7EA7\u522B\u5206\u7EC4\u7684\u82F1\u6587\u5B57\u6C47\u8868\uFF0C\u53EF\u6A21\u7CCA\u4E2D\u6587\u81EA\u6D4B\uFF0C\u70B9\u82F1\u6587\u542C\u82F1\u6587\u3001\u70B9\u4E2D\u6587\u542C\u4E2D\u6587\u3002",
    "zh-TW": "\u6309\u7D1A\u5225\u5206\u7D44\u7684\u82F1\u6587\u5B57\u5F59\u8868\uFF0C\u53EF\u6A21\u7CCA\u4E2D\u6587\u81EA\u6E2C\uFF0C\u9EDE\u82F1\u6587\u807D\u82F1\u6587\u3001\u9EDE\u4E2D\u6587\u807D\u4E2D\u6587\u3002",
    en: "Level-by-level English word lists with a Chinese blur toggle and click-to-listen English and Chinese audio."
  },
  icon: "\u{1F524}",
  downloads: 1200,
  rating: 4.7,
  ratingCount: 10,
  publishedAt: "2026-12-18",
  lastUpdated: "2026-12-18",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/EnglishWord/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/EnglishWord",
  categories: ["english", "learning"],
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

// plugins/english-vocabulary/src/i18n.ts
var messages = {
  "zh-CN": {
    "vocab.menu.title": "\u82F1\u6587\u5B57\u6C47",
    "vocab.menu.desc": "\u6309\u7EA7\u522B\u5217\u51FA\u5355\u5B57\u4E0E\u4E2D\u6587\uFF0C\u70B9\u51FB\u5373\u53EF\u542C\u53D1\u97F3",
    "vocab.loading": "\u6B63\u5728\u8BFB\u53D6\u5B57\u6C47\u8D44\u6599\u2026",
    "vocab.loadFailed": "\u5B57\u6C47\u8D44\u6599\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u5185\u5BB9\u76EE\u5F55\u8BBE\u7F6E",
    "vocab.empty": "\u8FD9\u4E2A\u7EA7\u522B\u6CA1\u6709\u5355\u5B57",
    "vocab.noMatch": "\u8FD9\u4E2A\u5206\u7C7B\u6CA1\u6709\u5355\u5B57",
    "vocab.levelLabel": "\u7EA7\u522B",
    "vocab.groupLabel": "\u5206\u7C7B",
    "vocab.groupAll": "\u5168\u90E8\u5206\u7C7B",
    "vocab.blurChinese": "\u6A21\u7CCA\u4E2D\u6587",
    "vocab.showChinese": "\u663E\u793A\u4E2D\u6587",
    "vocab.hint": "\u70B9\u51FB\u82F1\u6587\u542C\u82F1\u6587\uFF0C\u70B9\u51FB\u4E2D\u6587\u542C\u4E2D\u6587",
    "vocab.wordCount": "\u5355\u5B57",
    "vocab.ungrouped": "\u672A\u5206\u7EC4",
    "vocab.learnStart": "\u5F00\u59CB\u5B66\u4E60",
    "vocab.learnPause": "\u6682\u505C",
    "vocab.learnResume": "\u7EE7\u7EED",
    "vocab.learnEnd": "\u7ED3\u675F",
    "vocab.learnCheck": "\u6838\u5BF9",
    "vocab.learnReplay": "\u91CD\u542C",
    "vocab.learnInput": "\u8F93\u5165\u82F1\u6587\u5355\u5B57",
    "vocab.learnCard": "\u7B2C",
    "vocab.learnCorrect": "\u7B54\u5BF9\u4E86\uFF0C\u4E0B\u4E00\u5F20",
    "vocab.learnWrong": "\u4E0D\u5BF9\uFF0C\u518D\u8BD5\u4E00\u6B21",
    "vocab.learnPaused": "\u5DF2\u6682\u505C",
    "vocab.learnDone": "\u672C\u5206\u7C7B\u5355\u5B57\u5DF2\u5168\u90E8\u5B66\u5B8C",
    "vocab.learnHint": "\u542C\u82F1\u6587\u548C\u4E2D\u6587\u53D1\u97F3\u540E\u8F93\u5165\u82F1\u6587\uFF0C\u6309 Enter \u6838\u5BF9",
    "vocab.learnScope": "\u5206\u7C7B\uFF1A",
    "vocab.learnReading": "\u6717\u8BFB\u4E2D\u2026",
    "vocab.learned": "\u5DF2\u5B66",
    "vocab.unlearned": "\u672A\u5B66",
    "vocab.markLearned": "\u6807\u8BB0\u5DF2\u5B66",
    "vocab.markUnlearned": "\u6807\u8BB0\u672A\u5B66",
    "vocab.markAllLearned": "\u6807\u8BB0\u5DF2\u5B66",
    "vocab.markedDone": "\u5DF2\u5168\u90E8\u6807\u8BB0\u4E3A\u5DF2\u5B66",
    "vocab.zhVoiceLabel": "\u4E2D\u6587\u8BFB\u97F3",
    "vocab.zhVoiceMandarin": "\u666E\u901A\u8BDD",
    "vocab.zhVoiceCantonese": "\u7CA4\u8BED",
    "vocab.zhVoiceMute": "\u9759\u97F3",
    "vocab.statusLabel": "\u72B6\u6001",
    "vocab.statusAll": "\u5168\u90E8",
    "vocab.imageSearchHint": "\u70B9\u51FB\u56FE\u7247\u5728 Bing \u641C\u7D22\u76F8\u5173\u56FE\u7247",
    "vocab.downloadHtml": "\u4E0B\u8F7D HTML",
    "vocab.downloadHint": "\u628A\u5F53\u524D\u7EA7\u522B\u3001\u5206\u7C7B\u4E0E\u72B6\u6001\u7B5B\u9009\u7ED3\u679C\u5BFC\u51FA\u6210\u53EF\u72EC\u7ACB\u6253\u5F00\u7684 HTML",
    "vocab.downloadFailed": "\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"
  },
  "zh-TW": {
    "vocab.menu.title": "\u82F1\u6587\u5B57\u5F59",
    "vocab.menu.desc": "\u6309\u7D1A\u5225\u5217\u51FA\u55AE\u5B57\u8207\u4E2D\u6587\uFF0C\u9EDE\u64CA\u5373\u53EF\u807D\u767C\u97F3",
    "vocab.loading": "\u6B63\u5728\u8B80\u53D6\u5B57\u5F59\u8CC7\u6599\u2026",
    "vocab.loadFailed": "\u5B57\u5F59\u8CC7\u6599\u8B80\u53D6\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u6216\u5167\u5BB9\u76EE\u9304\u8A2D\u5B9A",
    "vocab.empty": "\u9019\u500B\u7D1A\u5225\u6C92\u6709\u55AE\u5B57",
    "vocab.noMatch": "\u9019\u500B\u5206\u985E\u6C92\u6709\u55AE\u5B57",
    "vocab.levelLabel": "\u7D1A\u5225",
    "vocab.groupLabel": "\u5206\u985E",
    "vocab.groupAll": "\u5168\u90E8\u5206\u985E",
    "vocab.blurChinese": "\u6A21\u7CCA\u4E2D\u6587",
    "vocab.showChinese": "\u986F\u793A\u4E2D\u6587",
    "vocab.hint": "\u9EDE\u64CA\u82F1\u6587\u807D\u82F1\u6587\uFF0C\u9EDE\u64CA\u4E2D\u6587\u807D\u4E2D\u6587",
    "vocab.wordCount": "\u55AE\u5B57",
    "vocab.ungrouped": "\u672A\u5206\u7D44",
    "vocab.learnStart": "\u958B\u59CB\u5B78\u7FD2",
    "vocab.learnPause": "\u66AB\u505C",
    "vocab.learnResume": "\u7E7C\u7E8C",
    "vocab.learnEnd": "\u7D50\u675F",
    "vocab.learnCheck": "\u6838\u5C0D",
    "vocab.learnReplay": "\u91CD\u807D",
    "vocab.learnInput": "\u8F38\u5165\u82F1\u6587\u55AE\u5B57",
    "vocab.learnCard": "\u7B2C",
    "vocab.learnCorrect": "\u7B54\u5C0D\u4E86\uFF0C\u4E0B\u4E00\u5F35",
    "vocab.learnWrong": "\u4E0D\u5C0D\uFF0C\u518D\u8A66\u4E00\u6B21",
    "vocab.learnPaused": "\u5DF2\u66AB\u505C",
    "vocab.learnDone": "\u672C\u5206\u985E\u55AE\u5B57\u5DF2\u5168\u90E8\u5B78\u5B8C",
    "vocab.learnHint": "\u807D\u82F1\u6587\u548C\u4E2D\u6587\u767C\u97F3\u5F8C\u8F38\u5165\u82F1\u6587\uFF0C\u6309 Enter \u6838\u5C0D",
    "vocab.learnScope": "\u5206\u985E\uFF1A",
    "vocab.learnReading": "\u6717\u8B80\u4E2D\u2026",
    "vocab.learned": "\u5DF2\u5B78",
    "vocab.unlearned": "\u672A\u5B78",
    "vocab.markLearned": "\u6A19\u8A18\u5DF2\u5B78",
    "vocab.markUnlearned": "\u6A19\u8A18\u672A\u5B78",
    "vocab.markAllLearned": "\u6A19\u8A18\u5DF2\u5B78",
    "vocab.markedDone": "\u5DF2\u5168\u90E8\u6A19\u8A18\u70BA\u5DF2\u5B78",
    "vocab.zhVoiceLabel": "\u4E2D\u6587\u8B80\u97F3",
    "vocab.zhVoiceMandarin": "\u666E\u901A\u8A71",
    "vocab.zhVoiceCantonese": "\u7CB5\u8A9E",
    "vocab.zhVoiceMute": "\u975C\u97F3",
    "vocab.statusLabel": "\u72C0\u614B",
    "vocab.statusAll": "\u5168\u90E8",
    "vocab.imageSearchHint": "\u9EDE\u64CA\u5716\u7247\u5728 Bing \u641C\u5C0B\u76F8\u95DC\u5716\u7247",
    "vocab.downloadHtml": "\u4E0B\u8F09 HTML",
    "vocab.downloadHint": "\u628A\u76EE\u524D\u7D1A\u5225\u3001\u5206\u985E\u8207\u72C0\u614B\u7BE9\u9078\u7D50\u679C\u532F\u51FA\u6210\u53EF\u7368\u7ACB\u958B\u555F\u7684 HTML",
    "vocab.downloadFailed": "\u532F\u51FA\u5931\u6557\uFF0C\u8ACB\u91CD\u8A66"
  },
  en: {
    "vocab.menu.title": "English Vocabulary",
    "vocab.menu.desc": "Level-by-level words with Chinese, click to listen",
    "vocab.loading": "Loading vocabulary\u2026",
    "vocab.loadFailed": "Could not load vocabulary; check your network or content folder",
    "vocab.empty": "No words in this level",
    "vocab.noMatch": "No words in this category",
    "vocab.levelLabel": "Level",
    "vocab.groupLabel": "Category",
    "vocab.groupAll": "All categories",
    "vocab.blurChinese": "Blur Chinese",
    "vocab.showChinese": "Show Chinese",
    "vocab.hint": "Click English for English audio, click Chinese for Chinese audio",
    "vocab.wordCount": "Words",
    "vocab.ungrouped": "Ungrouped",
    "vocab.learnStart": "Start Learning",
    "vocab.learnPause": "Pause",
    "vocab.learnResume": "Resume",
    "vocab.learnEnd": "End",
    "vocab.learnCheck": "Check",
    "vocab.learnReplay": "Replay",
    "vocab.learnInput": "Type the English word",
    "vocab.learnCard": "Card",
    "vocab.learnCorrect": "Correct! Next card",
    "vocab.learnWrong": "Not quite, try again",
    "vocab.learnPaused": "Paused",
    "vocab.learnDone": "All words in this category completed",
    "vocab.learnHint": "Listen to the English and Chinese audio, type the English word, press Enter to check",
    "vocab.learnScope": "Category: ",
    "vocab.learnReading": "Reading\u2026",
    "vocab.learned": "Learned",
    "vocab.unlearned": "Not learned",
    "vocab.markLearned": "Mark learned",
    "vocab.markUnlearned": "Mark unlearned",
    "vocab.markAllLearned": "Mark as learned",
    "vocab.markedDone": "All marked as learned",
    "vocab.zhVoiceLabel": "Chinese audio",
    "vocab.zhVoiceMandarin": "Mandarin",
    "vocab.zhVoiceCantonese": "Cantonese",
    "vocab.zhVoiceMute": "Mute",
    "vocab.statusLabel": "Status",
    "vocab.statusAll": "All",
    "vocab.imageSearchHint": "Click image to search Bing Images",
    "vocab.downloadHtml": "Download HTML",
    "vocab.downloadHint": "Export the current level, category and status filter as a standalone HTML file",
    "vocab.downloadFailed": "Export failed, please try again"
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

// shared/english/cantoneseText.ts
function toHkText(text) {
  return text;
}

// shared/english/speech.ts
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

// shared/english/audioPlayback.ts
function playMp3OrSpeak(options) {
  if (!options.url) {
    return speak({
      text: options.text,
      lang: options.lang,
      onStart: options.onStart,
      onEnd: options.onEnd,
      onError: options.onError
    });
  }
  const audio = new Audio(options.url);
  if (options.rate && options.rate > 0) audio.playbackRate = options.rate;
  let handle = null;
  let fellBack = false;
  const fallback = () => {
    if (fellBack) return;
    fellBack = true;
    handle = speak({
      text: options.text,
      lang: options.lang,
      onStart: options.onStart,
      onEnd: options.onEnd,
      onError: options.onError
    });
  };
  audio.onplaying = () => options.onStart?.();
  audio.onended = () => options.onEnd?.();
  audio.onerror = fallback;
  audio.play().catch(fallback);
  return {
    cancel() {
      if (fellBack) handle?.cancel();
      else {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
    },
    pause() {
      if (fellBack) handle?.pause();
      else audio.pause();
    },
    resume() {
      if (fellBack) handle?.resume();
      else audio.play().catch(() => {
      });
    }
  };
}

// shared/english/progress.ts
var STORAGE_KEY2 = "openedu-v2-english-progress.v1";
function platformProgressApi() {
  return globalThis.__OPENEDU_PROGRESS_API__;
}
function isStatus(value) {
  return value === "pending" || value === "learning" || value === "mastered";
}
function normalize(value) {
  const raw = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  const result = {};
  Object.entries(raw).forEach(([key, item]) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return;
    const entry = item;
    if (!isStatus(entry.status) || typeof entry.course !== "string") return;
    const normalized = { status: entry.status, course: entry.course };
    if (typeof entry.chapter === "string") normalized.chapter = entry.chapter;
    if (typeof entry.zh === "string") normalized.zh = entry.zh;
    if (typeof entry.en === "string") normalized.en = entry.en;
    result[key] = normalized;
  });
  return result;
}
function readProgress() {
  if (typeof localStorage === "undefined") return {};
  try {
    return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY2) ?? "{}"));
  } catch {
    return {};
  }
}
var writeQueue = Promise.resolve();
function writeProgress(map) {
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY2, JSON.stringify(map));
    } catch {
    }
  }
  const api = platformProgressApi();
  if (!api) return;
  writeQueue = writeQueue.then(() => api.writeProgress(map)).catch(() => {
  });
}
function useCourseProgress(course) {
  const api = useMemo(() => platformProgressApi(), []);
  const [map, setMap] = useState(() => readProgress());
  const revision = useRef(0);
  useEffect(() => {
    if (!api) return;
    let cancelled = false;
    const startedAt = revision.current;
    void api.readProgress().then((stored) => {
      if (!cancelled && revision.current === startedAt) setMap(normalize(stored));
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [api]);
  const setStatus = useCallback(
    (key, status, meta = {}) => {
      revision.current += 1;
      setMap((previous) => {
        const next = {
          ...previous,
          [key]: { ...meta, status, course }
        };
        writeProgress(next);
        return next;
      });
    },
    [course]
  );
  const setStatuses = useCallback(
    (updates) => {
      if (!updates.length) return;
      revision.current += 1;
      setMap((previous) => {
        const next = { ...previous };
        updates.forEach(({ key, status, meta }) => {
          next[key] = { ...meta ?? {}, status, course };
        });
        writeProgress(next);
        return next;
      });
    },
    [course]
  );
  const toggleStatus = useCallback(
    (key, meta = {}, current) => {
      const from = current ?? map[key]?.status ?? "pending";
      if (from === "mastered") return;
      setStatus(key, from === "pending" ? "learning" : "pending", meta);
    },
    [map, setStatus]
  );
  const getEntry = useCallback(
    (key) => {
      const entry = map[key];
      return entry && entry.course === course ? entry : void 0;
    },
    [map, course]
  );
  const getStatus = useCallback(
    (key) => getEntry(key)?.status ?? "pending",
    [getEntry]
  );
  return { map, getEntry, getStatus, setStatus, setStatuses, toggleStatus };
}

// shared/english/fetchJson.ts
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

// plugins/english-vocabulary/src/audio.ts
var COURSE = "EnglishWord";
function slugify(text) {
  return (text || "").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/^-+|-+$/g, "");
}
function buildSlugs(items, stem) {
  const used = /* @__PURE__ */ new Set();
  const pick = (base) => {
    if (!used.has(base)) {
      used.add(base);
      return base;
    }
    for (let n = 2; ; n += 1) {
      const candidate = `${base}-${n}`;
      if (!used.has(candidate)) {
        used.add(candidate);
        return candidate;
      }
    }
  };
  return items.map((item, index) => {
    const zh = String(item.name ?? "").trim();
    const en = String(item.en ?? "").trim();
    const sentenceZh = String(item.zh_sentense ?? "").trim();
    const sentenceEn = String(item.en_sentense ?? "").trim();
    if (!zh && !en && !sentenceZh && !sentenceEn) return "";
    let slug = slugify(en) || slugify(zh);
    if (!slug) slug = `${stem}_${String(index + 1).padStart(3, "0")}`;
    return pick(slug);
  });
}
function wordAudioUrl(contentApi, stem, slug, lang) {
  if (!stem || !slug) return void 0;
  return contentApi.assetUrl(COURSE, `audio/${stem}/${slug}_${lang}.mp3`);
}

// plugins/english-vocabulary/src/data.ts
function asText(value) {
  if (value == null) return "";
  return (typeof value === "string" ? value : String(value)).trim();
}
function isRecord(value) {
  return typeof value === "object" && value !== null;
}
function stemOf(contentLink) {
  return contentLink.replace(/\.json$/i, "").replace(/^.*\//, "");
}
async function loadLevels(contentApi) {
  const index = await safeJsonFetch(
    contentApi.assetUrl(COURSE, "data.json")
  );
  const chapters = Array.isArray(index?.chapters) ? index.chapters : [];
  return chapters.filter(isRecord).map((chapter) => {
    const contentLink = asText(chapter.contentLink);
    const id = stemOf(contentLink);
    return {
      id,
      name: asText(chapter.name) || id,
      en: asText(chapter.en) || id,
      contentLink
    };
  }).filter((level) => level.id && level.contentLink);
}
async function loadLevel(contentApi, level) {
  const raw = await safeJsonFetch(contentApi.assetUrl(COURSE, level.contentLink));
  const items = Array.isArray(raw) ? raw.filter(isRecord).map((item) => ({
    name: asText(item.name),
    en: asText(item.en),
    zh_sentense: asText(item.zh_sentense),
    en_sentense: asText(item.en_sentense)
  })) : [];
  const slugs = buildSlugs(items, level.id);
  const words = [];
  (Array.isArray(raw) ? raw : []).forEach((entry, index) => {
    const item = items[index];
    const slug = slugs[index];
    if (!item || !slug) return;
    const en = item.en ?? "";
    const zh = item.name ?? "";
    if (!en && !zh) return;
    const audioUrlEn = wordAudioUrl(contentApi, level.id, slug, "en");
    const audioUrlZh = wordAudioUrl(contentApi, level.id, slug, "zh");
    const audioUrlYue = wordAudioUrl(contentApi, level.id, slug, "yue");
    const imageFile = `${slug.replace(/-\d+$/, "")}.jpg`;
    const thumb = contentApi.assetUrl(COURSE, `content/thumb/${imageFile}`);
    const image = contentApi.assetUrl(COURSE, `content/${imageFile}`);
    words.push({
      key: `${level.id}:${index}`,
      en,
      zh,
      group: isRecord(entry) ? asText(entry.group) : "",
      ...audioUrlEn ? { audioUrlEn } : {},
      ...audioUrlZh ? { audioUrlZh } : {},
      ...audioUrlYue ? { audioUrlYue } : {},
      thumb,
      image
    });
  });
  const groups = Array.from(new Set(words.map((word) => word.group).filter(Boolean)));
  return { level, words, groups };
}

// plugins/english-vocabulary/src/exportHtml.ts
var CDN_ROOT = "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU";
function absoluteUrl(url) {
  if (!url) return "";
  const devMatch = url.match(/^https?:\/\/[^/]+\/data\/(.+)$/i);
  if (devMatch) return `${CDN_ROOT}/${devMatch[1]}`;
  if (/^(https?:|data:|blob:)/i.test(url)) return url;
  return `${CDN_ROOT}/${url.replace(/^\/+/, "").replace(/^data\//, "")}`;
}
var EXPORT_LABEL_KEYS = {
  zhVoiceLabel: "vocab.zhVoiceLabel",
  zhVoiceMandarin: "vocab.zhVoiceMandarin",
  zhVoiceCantonese: "vocab.zhVoiceCantonese",
  zhVoiceMute: "vocab.zhVoiceMute",
  statusLabel: "vocab.statusLabel",
  statusAll: "vocab.statusAll",
  learned: "vocab.learned",
  unlearned: "vocab.unlearned",
  showChinese: "vocab.showChinese",
  blurChinese: "vocab.blurChinese",
  learnStart: "vocab.learnStart",
  learnHint: "vocab.learnHint",
  learnInput: "vocab.learnInput",
  learnCheck: "vocab.learnCheck",
  learnReplay: "vocab.learnReplay",
  learnPause: "vocab.learnPause",
  learnResume: "vocab.learnResume",
  learnEnd: "vocab.learnEnd",
  learnCard: "vocab.learnCard",
  learnPaused: "vocab.learnPaused",
  learnCorrect: "vocab.learnCorrect",
  learnWrong: "vocab.learnWrong",
  learnDone: "vocab.learnDone",
  learnReading: "vocab.learnReading",
  wordCount: "vocab.wordCount",
  imageSearchHint: "vocab.imageSearchHint",
  hint: "vocab.hint",
  markLearned: "vocab.markLearned",
  markUnlearned: "vocab.markUnlearned"
};
function collectExportLabels(t) {
  const labels = {};
  Object.keys(EXPORT_LABEL_KEYS).forEach((key) => {
    labels[key] = t(EXPORT_LABEL_KEYS[key]);
  });
  return labels;
}
function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function buildVocabularyHtml(payload) {
  const words = payload.words.map((word) => ({
    key: word.key,
    en: word.en,
    zh: word.zh,
    group: word.group,
    audioUrlEn: absoluteUrl(word.audioUrlEn),
    audioUrlZh: absoluteUrl(word.audioUrlZh),
    audioUrlYue: absoluteUrl(word.audioUrlYue),
    thumb: absoluteUrl(word.thumb),
    image: absoluteUrl(word.image)
  }));
  const serialized = JSON.stringify({ ...payload, words }).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="${escapeHtml(payload.locale)}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(payload.title)}</title>
<style>
  :root { color-scheme: light; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #f7f8fa; color: #222; }
  .page { max-width: 1080px; margin: 0 auto; padding: 20px 18px 48px; }
  h1 { font-size: 22px; margin: 0 0 4px; }
  .sub { color: #888; font-size: 13px; margin-bottom: 14px; }
  .bar { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 10px 14px; background: #fff; border: 1px solid #eee; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,.04); margin-bottom: 12px; }
  .bar label { font-size: 13px; color: #666; }
  button, select, input { font-family: inherit; font-size: 13px; padding: 6px 12px; border: 1px solid #d9d9d9; border-radius: 8px; background: #fff; color: #333; cursor: pointer; }
  button:disabled, select:disabled, input:disabled { opacity: .55; cursor: default; }
  .primary { background: #ff4d4f; border: 1px solid #ff4d4f; color: #fff; }
  .on { background: #ff4d4f; border: 1px solid #ff4d4f; color: #fff; }
  .hint { color: #999; font-size: 12px; }
  .msg { font-size: 13px; }
  .ok { color: #389e0d; }
  .bad { color: #cf1322; }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
  .card { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; background: #fff; border: 1px solid #eee; border-radius: 10px; box-shadow: 0 1px 3px rgba(0,0,0,.05); }
  .card.hi { border: 2px solid #ff4d4f; background: #fff7f6; box-shadow: 0 0 0 3px rgba(255,77,79,.15); }
  .card.done { opacity: .55; }
  .card img { width: 100%; height: 108px; object-fit: cover; border-radius: 8px; background: #f7f8fa; cursor: pointer; }
  .en { border: 0; background: transparent; padding: 0; font-family: inherit; text-align: left; font-size: 18px; font-weight: 600; color: #222; cursor: pointer; }
  .zh { border: 0; background: transparent; padding: 0; font-family: inherit; text-align: left; font-size: 14px; color: #666; cursor: pointer; user-select: none; transition: filter .18s ease; }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 2px; }
  .tag { font-size: 11px; color: #aaa; background: #f7f8fa; border-radius: 4px; padding: 1px 6px; }
  .badge { font-size: 11px; padding: 2px 8px; border-radius: 999px; border: 1px solid #e0e0e0; background: #f7f8fa; color: #aaa; cursor: pointer; flex-shrink: 0; }
  .badge.learned { border: 1px solid #b7eb8f; background: #f6ffed; color: #389e0d; }
  .count { margin-left: auto; color: #888; font-size: 13px; }
</style>
</head>
<body>
<div class="page">
  <h1 id="title"></h1>
  <div class="sub" id="sub"></div>
  <div class="bar" id="bar"></div>
  <div class="cards" id="cards"></div>
</div>
<script id="payload" type="application/json">${serialized}<\/script>
<script>
(function () {
  var D = JSON.parse(document.getElementById('payload').textContent);
  var L = D.labels;
  var WORDS = D.words;
  var KEY = 'openedu-vocabulary-standalone-progress.v1';
  var GAP = 160;
  var stored = {};
  try { stored = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { stored = {}; }

  var state = { zhMode: 'zh', status: 'all', blurred: false, learning: false, paused: false, seqLocked: false, index: 0, words: [], answer: '', feedback: null, seq: 0, handle: null, gap: null, watchdog: null };
  var bar = document.getElementById('bar');
  var cardsEl = document.getElementById('cards');
  document.getElementById('title').textContent = D.title;
  document.getElementById('sub').textContent = D.scope;

  function isLearned(w) { return stored[w.key] === 'mastered'; }
  function setLearned(w, on) { stored[w.key] = on ? 'mastered' : 'pending'; try { localStorage.setItem(KEY, JSON.stringify(stored)); } catch (e) {} }
  function visible() {
    return WORDS.filter(function (w) {
      if (state.status === 'learned' && !isLearned(w)) return false;
      if (state.status === 'unlearned' && isLearned(w)) return false;
      return true;
    });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function cancelPlay() {
    state.seq += 1;
    if (state.handle) { state.handle.cancel(); state.handle = null; }
    if (state.gap) { clearTimeout(state.gap); state.gap = null; }
    if (state.watchdog) { clearTimeout(state.watchdog); state.watchdog = null; }
  }
  function playPart(w, lang, after) {
    var seq = state.seq;
    var url = lang === 'en' ? w.audioUrlEn : lang === 'yue' ? w.audioUrlYue : w.audioUrlZh;
    var text = lang === 'en' ? w.en : w.zh;
    var voice = lang === 'en' ? 'en-US' : lang === 'yue' ? 'zh-HK' : 'zh-CN';
    if (!text) { after(); return; }
    var finish = function () { if (seq === state.seq) after(); };
    if (!url) { tts(text, voice, finish); return; }
    var audio = new Audio(url);
    audio.onerror = function () { tts(text, voice, finish); };
    audio.onended = finish;
    state.handle = { cancel: function () { audio.pause(); audio.removeAttribute('src'); audio.load(); } };
    var p = audio.play();
    if (p && p.catch) p.catch(function () { tts(text, voice, finish); });
  }
  function tts(text, lang, done) {
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) { done(); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
      state.handle = { cancel: function () { window.speechSynthesis.cancel(); } };
    } catch (e) { done(); }
  }
  function speakWord(w, done) {
    cancelPlay();
    var seq = state.seq;
    var finished = false;
    var finish = function () {
      if (finished) return;
      finished = true;
      if (state.watchdog) { clearTimeout(state.watchdog); state.watchdog = null; }
      if (seq === state.seq && done) done();
    };
    // \u97F3\u6863\u6216\u8BED\u97F3\u5F15\u64CE\u90FD\u6CA1\u6709\u56DE\u547C\u65F6\u515C\u5E95\u89E3\u9501\u8F93\u5165\uFF0C\u907F\u514D\u5B66\u4E60\u6D41\u7A0B\u5361\u4F4F\u3002
    state.watchdog = setTimeout(finish, 6000);
    playPart(w, 'en', function () {
      if (state.zhMode === 'mute') { finish(); return; }
      state.gap = setTimeout(function () { playPart(w, state.zhMode, finish); }, GAP);
    });
  }

  function openBing(w) {
    var q = (w.zh || w.en || '').trim();
    if (!q) return;
    window.open('https://www.bing.com/images/search?q=' + encodeURIComponent(q) + '&form=HDRSC2&first=1', '_blank', 'noopener,noreferrer');
  }
  function imageError(el, fallback) {
    if (fallback && !el.dataset.fellBack) { el.dataset.fellBack = '1'; el.src = fallback; return; }
    el.style.display = 'none';
  }

  function renderBar() {
    var learned = visible().filter(isLearned).length;
    bar.innerHTML = '';
    function add(tag, attrs, text) {
      var el = document.createElement(tag);
      Object.keys(attrs || {}).forEach(function (k) { if (k === 'style') el.style.cssText = attrs[k]; else el[k] = attrs[k]; });
      if (text != null) el.textContent = text;
      bar.appendChild(el);
      return el;
    }
    add('label', {}, L.zhVoiceLabel);
    var voice = add('select', { id: 'voice' });
    [['zh', L.zhVoiceMandarin], ['yue', L.zhVoiceCantonese], ['mute', L.zhVoiceMute]].forEach(function (o) {
      var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; voice.appendChild(op);
    });
    voice.value = state.zhMode;
    voice.disabled = state.learning;
    voice.onchange = function () { state.zhMode = voice.value; };
    add('label', {}, L.statusLabel);
    var status = add('select', { id: 'status' });
    [['all', L.statusAll], ['learned', L.learned], ['unlearned', L.unlearned]].forEach(function (o) {
      var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; status.appendChild(op);
    });
    status.value = state.status;
    status.disabled = state.learning;
    status.onchange = function () {
      state.status = status.value; state.learning = false; state.paused = false; state.seqLocked = false;
      state.words = []; state.index = 0; state.answer = ''; state.feedback = null;
      cancelPlay(); render();
    };
    var blur = add('button', { type: 'button', className: state.blurred ? 'on' : '' }, state.blurred ? L.showChinese : L.blurChinese);
    blur.onclick = function () { state.blurred = !state.blurred; render(); focusInput(); };
    if (!state.learning) {
      var start = add('button', { type: 'button', className: 'primary' }, L.learnStart);
      start.disabled = visible().length === 0;
      start.onclick = startLearning;
      add('span', { className: 'hint' }, L.learnHint);
    } else {
      var input = add('input', { id: 'answer', type: 'text', placeholder: L.learnInput });
      input.value = state.answer;
      input.disabled = state.paused || state.seqLocked;
      input.oninput = function () { state.answer = input.value; if (state.feedback === 'wrong') state.feedback = null; };
      input.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); checkAnswer(); } };
      var check = add('button', { type: 'button', className: 'primary' }, L.learnCheck);
      check.disabled = state.paused || state.seqLocked;
      check.onclick = checkAnswer;
      var replay = add('button', { type: 'button' }, L.learnReplay);
      replay.disabled = state.paused || state.seqLocked;
      replay.onclick = function () { var w = state.words[state.index]; if (w) speakWord(w, release); };
      var pause = add('button', { type: 'button' }, state.paused ? L.learnResume : L.learnPause);
      pause.onclick = function () {
        if (state.paused) { state.paused = false; renderBar(); readCurrent(); }
        else { cancelPlay(); state.paused = true; renderBar(); }
      };
      var end = add('button', { type: 'button' }, L.learnEnd);
      end.onclick = endLearning;
      add('span', { className: 'count' }, L.learnCard + ' ' + (state.index + 1) + ' / ' + state.words.length);
      if (state.paused) add('span', { className: 'msg' }, L.learnPaused);
      if (state.seqLocked && !state.paused) add('span', { className: 'msg' }, L.learnReading);
      if (state.feedback) add('span', { className: 'msg ' + (state.feedback === 'correct' ? 'ok' : 'bad') }, state.feedback === 'correct' ? L.learnCorrect : L.learnWrong);
    }
    add('span', { className: 'count' }, L.wordCount + ' ' + visible().length + ' \xB7 ' + L.learned + ' ' + learned + ' \xB7 ' + L.unlearned + ' ' + (visible().length - learned));
  }

  function render() {
    renderBar();
    var list = visible();
    cardsEl.innerHTML = '';
    var current = state.learning ? state.words[state.index] : null;
    var hi = current ? list.findIndex(function (w) { return w.key === current.key; }) : -1;
    list.forEach(function (w, i) {
      var card = document.createElement('div');
      card.className = 'card' + (i === hi ? ' hi' : '') + (state.learning && hi >= 0 && i < hi ? ' done' : '');
      if (w.thumb) {
        var img = document.createElement('img');
        img.src = w.thumb; img.alt = w.en || w.zh; img.loading = 'lazy';
        img.title = L.imageSearchHint;
        img.onclick = function () { openBing(w); focusInput(); };
        img.onerror = function () { imageError(img, w.image); };
        card.appendChild(img);
      }
      var en = document.createElement('button');
      en.type = 'button'; en.className = 'en'; en.textContent = w.en || w.zh; en.title = L.hint;
      en.onclick = function () { speakWord(w, null); focusInput(); };
      card.appendChild(en);
      var zh = document.createElement('button');
      zh.type = 'button'; zh.className = 'zh'; zh.textContent = w.zh || '\u2014'; zh.title = L.hint;
      if (state.blurred) zh.style.filter = 'blur(5px)';
      zh.onclick = function () { if (state.zhMode !== 'mute') speakWord({ en: '', zh: w.zh, audioUrlEn: '', audioUrlZh: w.audioUrlZh, audioUrlYue: w.audioUrlYue }, null); focusInput(); };
      card.appendChild(zh);
      var row = document.createElement('div'); row.className = 'row';
      var tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = w.group || '';
      row.appendChild(tag);
      var learned = isLearned(w);
      var badge = document.createElement('button');
      badge.type = 'button'; badge.className = 'badge' + (learned ? ' learned' : '');
      badge.textContent = learned ? '\u2713 ' + L.learned : '\u25CB ' + L.unlearned;
      badge.title = learned ? L.markUnlearned : L.markLearned;
      badge.onclick = function () { setLearned(w, !isLearned(w)); render(); focusInput(); };
      row.appendChild(badge);
      card.appendChild(row);
      cardsEl.appendChild(card);
    });
    if (current) {
      var el = cardsEl.children[hi];
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    focusInput();
  }

  function focusInput() {
    var el = document.getElementById('answer');
    if (el && !el.disabled && document.activeElement !== el) el.focus({ preventScroll: true });
  }
  function lock(on) { state.seqLocked = on; renderBar(); focusInput(); }
  function release() { if (state.learning && !state.paused) lock(false); }
  function readCurrent() {
    var w = state.words[state.index];
    if (!w) { endLearning(); return; }
    lock(true);
    speakWord(w, release);
  }
  function startLearning() {
    cancelPlay();
    state.words = visible().slice();
    state.index = 0;
    state.learning = true;
    state.paused = false;
    state.answer = '';
    state.feedback = null;
    state.seqLocked = false;
    render();
    readCurrent();
  }
  function endLearning() {
    cancelPlay();
    state.learning = false;
    state.paused = false;
    state.seqLocked = false;
    state.words = [];
    state.index = 0;
    state.answer = '';
    state.feedback = null;
    render();
  }
  function checkAnswer() {
    if (!state.learning || state.paused || state.seqLocked) return;
    var el = document.getElementById('answer');
    var w = state.words[state.index];
    if (!w || !el) return;
    var value = el.value;
    var norm = function (s) { return s.trim().toLowerCase().replace(/\\s+/g, ' '); };
    if (!norm(value)) return;
    if (norm(value) === norm(w.en)) {
      state.answer = '';
      state.feedback = 'correct';
      state.index += 1;
      if (state.index >= state.words.length) { state.feedback = null; endLearning(); document.getElementById('sub').textContent = D.scope + ' \xB7 ' + L.learnDone; return; }
      render();
      readCurrent();
    } else {
      state.feedback = 'wrong';
      renderBar();
      focusInput();
    }
  }
  render();
})();
<\/script>
</body>
</html>`;
}
function downloadVocabularyHtml(html, fileName) {
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
}

// plugins/english-vocabulary/src/traditional.ts
var CHAR_MAP = {
  "\u4E0E": "\u8207",
  "\u4E13": "\u5C08",
  "\u4E1A": "\u696D",
  "\u4E2A": "\u500B",
  "\u4E30": "\u8C50",
  "\u4E34": "\u81E8",
  "\u4E3A": "\u70BA",
  "\u4E49": "\u7FA9",
  "\u4E4C": "\u70CF",
  "\u4E50": "\u6A02",
  "\u4E60": "\u7FD2",
  "\u4E61": "\u9109",
  "\u4E66": "\u66F8",
  "\u4E8E": "\u65BC",
  "\u4E91": "\u96F2",
  "\u4EA7": "\u7522",
  "\u4EB2": "\u89AA",
  "\u4ECE": "\u5F9E",
  "\u4EEA": "\u5100",
  "\u4EEC": "\u5011",
  "\u4F17": "\u773E",
  "\u4F18": "\u512A",
  "\u4F19": "\u5925",
  "\u4F1A": "\u6703",
  "\u4F1E": "\u5098",
  "\u4F20": "\u50B3",
  "\u4F2A": "\u507D",
  "\u4F53": "\u9AD4",
  "\u503E": "\u50BE",
  "\u50A8": "\u5132",
  "\u5173": "\u95DC",
  "\u517B": "\u990A",
  "\u5185": "\u5167",
  "\u518C": "\u518A",
  "\u5199": "\u5BEB",
  "\u519C": "\u8FB2",
  "\u51B3": "\u6C7A",
  "\u51C0": "\u6DE8",
  "\u51C6": "\u6E96",
  "\u51C9": "\u6DBC",
  "\u51E0": "\u5E7E",
  "\u5212": "\u5283",
  "\u522B": "\u5225",
  "\u5242": "\u5291",
  "\u5267": "\u5287",
  "\u529E": "\u8FA6",
  "\u52A1": "\u52D9",
  "\u52A8": "\u52D5",
  "\u533A": "\u5340",
  "\u533B": "\u91AB",
  "\u534F": "\u5354",
  "\u5355": "\u55AE",
  "\u5367": "\u81E5",
  "\u536B": "\u885B",
  "\u5386": "\u6B77",
  "\u538B": "\u58D3",
  "\u53A8": "\u5EDA",
  "\u53CC": "\u96D9",
  "\u53D1": "\u767C",
  "\u53D8": "\u8B8A",
  "\u53F0": "\u81FA",
  "\u53F6": "\u8449",
  "\u53F7": "\u865F",
  "\u540E": "\u5F8C",
  "\u542C": "\u807D",
  "\u542F": "\u555F",
  "\u5458": "\u54E1",
  "\u5578": "\u562F",
  "\u56E2": "\u5718",
  "\u56ED": "\u5712",
  "\u56F4": "\u570D",
  "\u56FD": "\u570B",
  "\u56FE": "\u5716",
  "\u5706": "\u5713",
  "\u5723": "\u8056",
  "\u573A": "\u5834",
  "\u574F": "\u58DE",
  "\u575A": "\u5805",
  "\u57AB": "\u588A",
  "\u5899": "\u7246",
  "\u58F0": "\u8072",
  "\u58F6": "\u58FA",
  "\u5907": "\u5099",
  "\u590D": "\u5FA9",
  "\u591F": "\u5920",
  "\u5934": "\u982D",
  "\u5939": "\u593E",
  "\u594B": "\u596E",
  "\u5988": "\u5ABD",
  "\u5B66": "\u5B78",
  "\u5B9D": "\u5BF6",
  "\u5B9E": "\u5BE6",
  "\u5BAB": "\u5BAE",
  "\u5BBD": "\u5BEC",
  "\u5BBE": "\u8CD3",
  "\u5BF9": "\u5C0D",
  "\u5BFC": "\u5C0E",
  "\u5C1D": "\u5617",
  "\u5C42": "\u5C64",
  "\u5C5E": "\u5C6C",
  "\u5C7F": "\u5DBC",
  "\u5C9B": "\u5CF6",
  "\u5CE1": "\u5CFD",
  "\u5E01": "\u5E63",
  "\u5E08": "\u5E2B",
  "\u5E18": "\u7C3E",
  "\u5E26": "\u5E36",
  "\u5E2E": "\u5E6B",
  "\u5E72": "\u5E79",
  "\u5E86": "\u6176",
  "\u5E93": "\u5EAB",
  "\u5E94": "\u61C9",
  "\u5E99": "\u5EDF",
  "\u5E9F": "\u5EE2",
  "\u5F00": "\u958B",
  "\u5F02": "\u7570",
  "\u5F52": "\u6B78",
  "\u5F53": "\u7576",
  "\u5F81": "\u5FB5",
  "\u5F84": "\u5F91",
  "\u5FC6": "\u61B6",
  "\u6001": "\u614B",
  "\u603B": "\u7E3D",
  "\u6052": "\u6046",
  "\u60EB": "\u618A",
  "\u60EF": "\u6163",
  "\u613F": "\u9858",
  "\u61D2": "\u61F6",
  "\u620F": "\u6232",
  "\u6237": "\u6236",
  "\u626B": "\u6383",
  "\u6270": "\u64FE",
  "\u62A4": "\u8B77",
  "\u62A5": "\u5831",
  "\u62C5": "\u64D4",
  "\u62E9": "\u64C7",
  "\u6362": "\u63DB",
  "\u636E": "\u64DA",
  "\u6570": "\u6578",
  "\u65E0": "\u7121",
  "\u65E7": "\u820A",
  "\u65F6": "\u6642",
  "\u672F": "\u8853",
  "\u673A": "\u6A5F",
  "\u6742": "\u96DC",
  "\u6743": "\u6B0A",
  "\u6760": "\u69D3",
  "\u6761": "\u689D",
  "\u6765": "\u4F86",
  "\u6781": "\u6975",
  "\u6784": "\u69CB",
  "\u67DC": "\u6AC3",
  "\u67E0": "\u6AB8",
  "\u6807": "\u6A19",
  "\u680F": "\u6B04",
  "\u6811": "\u6A39",
  "\u6837": "\u6A23",
  "\u68A6": "\u5922",
  "\u68C0": "\u6AA2",
  "\u6A2A": "\u6A6B",
  "\u6A31": "\u6AFB",
  "\u6B22": "\u6B61",
  "\u6BD5": "\u7562",
  "\u6C14": "\u6C23",
  "\u6C47": "\u532F",
  "\u6C61": "\u6C59",
  "\u6C64": "\u6E6F",
  "\u6C9F": "\u6E9D",
  "\u6CC4": "\u6D29",
  "\u6CFC": "\u6F51",
  "\u6D01": "\u6F54",
  "\u6D4E": "\u6FDF",
  "\u6D4F": "\u700F",
  "\u6E29": "\u6EAB",
  "\u6E38": "\u904A",
  "\u6E7E": "\u7063",
  "\u6E7F": "\u6EBC",
  "\u6EE4": "\u6FFE",
  "\u6EE9": "\u7058",
  "\u706F": "\u71C8",
  "\u707E": "\u707D",
  "\u7089": "\u7210",
  "\u70B9": "\u9EDE",
  "\u70BC": "\u7149",
  "\u70E7": "\u71D2",
  "\u70ED": "\u71B1",
  "\u7231": "\u611B",
  "\u7237": "\u723A",
  "\u72B6": "\u72C0",
  "\u72EC": "\u7368",
  "\u72EE": "\u7345",
  "\u730E": "\u7375",
  "\u7315": "\u737C",
  "\u732A": "\u8C6C",
  "\u732B": "\u8C93",
  "\u732C": "\u875F",
  "\u73AF": "\u74B0",
  "\u73B0": "\u73FE",
  "\u7535": "\u96FB",
  "\u753B": "\u756B",
  "\u76D0": "\u9E7D",
  "\u76D8": "\u76E4",
  "\u7801": "\u78BC",
  "\u7840": "\u790E",
  "\u793C": "\u79AE",
  "\u79BB": "\u96E2",
  "\u79C6": "\u7A08",
  "\u79CD": "\u7A2E",
  "\u79EF": "\u7A4D",
  "\u79F0": "\u7A31",
  "\u7B0B": "\u7B4D",
  "\u7B14": "\u7B46",
  "\u7B51": "\u7BC9",
  "\u7B5D": "\u7B8F",
  "\u7B7E": "\u7C64",
  "\u7B80": "\u7C21",
  "\u7BEE": "\u7C43",
  "\u7C7B": "\u985E",
  "\u7D27": "\u7DCA",
  "\u7EA2": "\u7D05",
  "\u7EA6": "\u7D04",
  "\u7EA7": "\u7D1A",
  "\u7EAA": "\u7D00",
  "\u7EAC": "\u7DEF",
  "\u7EAF": "\u7D14",
  "\u7EB2": "\u7DB1",
  "\u7EB3": "\u7D0D",
  "\u7EB8": "\u7D19",
  "\u7EBF": "\u7DDA",
  "\u7EC3": "\u7DF4",
  "\u7EC4": "\u7D44",
  "\u7EC6": "\u7D30",
  "\u7EC7": "\u7E54",
  "\u7ECF": "\u7D93",
  "\u7ED3": "\u7D50",
  "\u7EDC": "\u7D61",
  "\u7EDD": "\u7D55",
  "\u7EDF": "\u7D71",
  "\u7EE3": "\u7E61",
  "\u7EE7": "\u7E7C",
  "\u7EEA": "\u7DD2",
  "\u7EED": "\u7E8C",
  "\u7EF3": "\u7E69",
  "\u7EF4": "\u7DAD",
  "\u7EF5": "\u7DBF",
  "\u7EFC": "\u7D9C",
  "\u7EFF": "\u7DA0",
  "\u7F13": "\u7DE9",
  "\u7F18": "\u7DE3",
  "\u7F29": "\u7E2E",
  "\u7F51": "\u7DB2",
  "\u804C": "\u8077",
  "\u8054": "\u806F",
  "\u806A": "\u8070",
  "\u80C0": "\u8139",
  "\u80F6": "\u81A0",
  "\u8111": "\u8166",
  "\u811A": "\u8173",
  "\u8138": "\u81C9",
  "\u827A": "\u85DD",
  "\u8282": "\u7BC0",
  "\u82A6": "\u8606",
  "\u82F9": "\u860B",
  "\u8303": "\u7BC4",
  "\u830E": "\u8396",
  "\u8360": "\u85BA",
  "\u8367": "\u7192",
  "\u836F": "\u85E5",
  "\u841D": "\u863F",
  "\u8424": "\u87A2",
  "\u8425": "\u71DF",
  "\u8471": "\u8525",
  "\u84DD": "\u85CD",
  "\u865A": "\u865B",
  "\u866B": "\u87F2",
  "\u867E": "\u8766",
  "\u8681": "\u87FB",
  "\u8682": "\u879E",
  "\u869D": "\u8814",
  "\u8721": "\u881F",
  "\u8854": "\u929C",
  "\u886C": "\u896F",
  "\u889C": "\u896A",
  "\u88C5": "\u88DD",
  "\u88E4": "\u8932",
  "\u89C1": "\u898B",
  "\u89C2": "\u89C0",
  "\u89C4": "\u898F",
  "\u89C6": "\u8996",
  "\u89C8": "\u89BD",
  "\u89C9": "\u89BA",
  "\u89E6": "\u89F8",
  "\u8BA1": "\u8A08",
  "\u8BA2": "\u8A02",
  "\u8BA4": "\u8A8D",
  "\u8BA9": "\u8B93",
  "\u8BB0": "\u8A18",
  "\u8BB8": "\u8A31",
  "\u8BBA": "\u8AD6",
  "\u8BBE": "\u8A2D",
  "\u8BBF": "\u8A2A",
  "\u8BC6": "\u8B58",
  "\u8BCD": "\u8A5E",
  "\u8BD5": "\u8A66",
  "\u8BD7": "\u8A69",
  "\u8BDA": "\u8AA0",
  "\u8BDD": "\u8A71",
  "\u8BDE": "\u8A95",
  "\u8BED": "\u8A9E",
  "\u8BF1": "\u8A98",
  "\u8BF4": "\u8AAA",
  "\u8BF5": "\u8AA6",
  "\u8BF7": "\u8ACB",
  "\u8BFB": "\u8B80",
  "\u8BFE": "\u8AB2",
  "\u8C03": "\u8ABF",
  "\u8C05": "\u8AD2",
  "\u8C22": "\u8B1D",
  "\u8C26": "\u8B19",
  "\u8C28": "\u8B39",
  "\u8D22": "\u8CA1",
  "\u8D23": "\u8CAC",
  "\u8D27": "\u8CA8",
  "\u8D28": "\u8CEA",
  "\u8D2D": "\u8CFC",
  "\u8D35": "\u8CB4",
  "\u8D38": "\u8CBF",
  "\u8D39": "\u8CBB",
  "\u8D44": "\u8CC7",
  "\u8D60": "\u8D08",
  "\u8DC3": "\u8E8D",
  "\u8DF5": "\u8E10",
  "\u8DF7": "\u8E7A",
  "\u8E2A": "\u8E64",
  "\u8F66": "\u8ECA",
  "\u8F68": "\u8ECC",
  "\u8F6C": "\u8F49",
  "\u8F6E": "\u8F2A",
  "\u8F6F": "\u8EDF",
  "\u8F74": "\u8EF8",
  "\u8F7B": "\u8F15",
  "\u8F7D": "\u8F09",
  "\u8F91": "\u8F2F",
  "\u8F93": "\u8F38",
  "\u8FB9": "\u908A",
  "\u8FC1": "\u9077",
  "\u8FC7": "\u904E",
  "\u8FD0": "\u904B",
  "\u8FD8": "\u9084",
  "\u8FDB": "\u9032",
  "\u8FDC": "\u9060",
  "\u8FDE": "\u9023",
  "\u8FF9": "\u8DE1",
  "\u9002": "\u9069",
  "\u9009": "\u9078",
  "\u900A": "\u905C",
  "\u9012": "\u905E",
  "\u903B": "\u908F",
  "\u9057": "\u907A",
  "\u90AE": "\u90F5",
  "\u90BB": "\u9130",
  "\u9171": "\u91AC",
  "\u91C7": "\u63A1",
  "\u91CA": "\u91CB",
  "\u91CC": "\u88E1",
  "\u9488": "\u91DD",
  "\u9493": "\u91E3",
  "\u949F": "\u937E",
  "\u94A2": "\u92FC",
  "\u94B1": "\u9322",
  "\u94C1": "\u9435",
  "\u94C5": "\u925B",
  "\u94F2": "\u93DF",
  "\u94FA": "\u92EA",
  "\u94FE": "\u93C8",
  "\u9500": "\u92B7",
  "\u9505": "\u934B",
  "\u9519": "\u932F",
  "\u9525": "\u9310",
  "\u953B": "\u935B",
  "\u955C": "\u93E1",
  "\u957F": "\u9577",
  "\u95E8": "\u9580",
  "\u95ED": "\u9589",
  "\u95EE": "\u554F",
  "\u95F4": "\u9593",
  "\u95F9": "\u9B27",
  "\u95FB": "\u805E",
  "\u9605": "\u95B1",
  "\u961F": "\u968A",
  "\u9633": "\u967D",
  "\u9636": "\u968E",
  "\u9645": "\u969B",
  "\u9646": "\u9678",
  "\u9669": "\u96AA",
  "\u9690": "\u96B1",
  "\u96BE": "\u96E3",
  "\u96FE": "\u9727",
  "\u9759": "\u975C",
  "\u9879": "\u9805",
  "\u9884": "\u9810",
  "\u9888": "\u9838",
  "\u9898": "\u984C",
  "\u989C": "\u984F",
  "\u98CE": "\u98A8",
  "\u98DE": "\u98DB",
  "\u9965": "\u98E2",
  "\u996A": "\u98EA",
  "\u996D": "\u98EF",
  "\u996E": "\u98F2",
  "\u9970": "\u98FE",
  "\u997C": "\u9905",
  "\u997F": "\u9913",
  "\u9986": "\u9928",
  "\u9988": "\u994B",
  "\u9A6C": "\u99AC",
  "\u9A8C": "\u9A57",
  "\u9AA4": "\u9A5F",
  "\u9C7C": "\u9B5A",
  "\u9CA8": "\u9BCA",
  "\u9CC4": "\u9C77",
  "\u9E1F": "\u9CE5",
  "\u9E21": "\u96DE",
  "\u9E2D": "\u9D28",
  "\u9E35": "\u9D15",
  "\u9E45": "\u9D5D",
  "\u9E49": "\u9D61",
  "\u9E66": "\u9E1A",
  "\u9E70": "\u9DF9",
  "\u9EC4": "\u9EC3",
  "\u9F99": "\u9F8D",
  "\u9F9F": "\u9F9C"
};
var PHRASE_MAP = {
  "\u4E73\u5236\u54C1": "\u4E73\u88FD\u54C1",
  "\u4F5C\u606F\u5468\u671F": "\u4F5C\u606F\u9031\u671F",
  "\u522E\u98CE\u7684": "\u98B3\u98A8\u7684",
  "\u5367\u5BA4\u5BB6\u5177": "\u81E5\u5BA4\u50A2\u4FF1",
  "\u5377\u5FC3\u83DC": "\u6372\u5FC3\u83DC",
  "\u5386\u53F2\u53E4\u8FF9": "\u6B77\u53F2\u53E4\u8E5F",
  "\u53D1\u5939": "\u9AEE\u593E",
  "\u53D1\u7B8D": "\u9AEE\u7B8D",
  "\u53F0\u706F": "\u6AAF\u71C8",
  "\u5468\u672B": "\u9031\u672B",
  "\u54C1\u5C1D": "\u54C1\u5690",
  "\u56FD\u9645\u5173\u7CFB": "\u570B\u969B\u95DC\u4FC2",
  "\u5730\u7406\u5750\u6807": "\u5730\u7406\u5EA7\u6A19",
  "\u5750\u6807\u539F\u70B9": "\u5EA7\u6A19\u539F\u9EDE",
  "\u5750\u6807\u70B9": "\u5EA7\u6A19\u9EDE",
  "\u5750\u6807\u8F74": "\u5EA7\u6A19\u8EF8",
  "\u590D\u4E60": "\u8907\u7FD2",
  "\u5934\u53D1": "\u982D\u9AEE",
  "\u5BB6\u5C45\u5BB6\u5177": "\u5BB6\u5C45\u50A2\u4FF1",
  "\u5E72\u6270\u5206\u5FC3\u4E8B\u7269": "\u5E72\u64FE\u5206\u5FC3\u4E8B\u7269",
  "\u6210\u679C\u5C55\u793A\u6C47\u62A5": "\u6210\u679C\u5C55\u793A\u5F59\u5831",
  "\u624B\u94FE": "\u624B\u934A",
  "\u653E\u677E\u8C03\u5242": "\u653E\u9B06\u8ABF\u5291",
  "\u6742\u5FD7": "\u96DC\u8A8C",
  "\u6760\u6746": "\u69D3\u687F",
  "\u6821\u56ED\u5BB6\u5177": "\u6821\u5712\u50A2\u4FF1",
  "\u6C47\u62A5": "\u5F59\u5831",
  "\u6E38\u6CF3": "\u6E38\u6CF3",
  "\u751F\u7269\u5173\u7CFB": "\u751F\u7269\u95DC\u4FC2",
  "\u79CB\u5343": "\u97A6\u97C6",
  "\u7B7E\u540D\u7559\u5FF5": "\u7C3D\u540D\u7559\u5FF5",
  "\u80E1\u841D\u535C": "\u80E1\u863F\u8514",
  "\u949F\u8868": "\u9418\u9336",
  "\u9762\u5305": "\u9EB5\u5305",
  "\u9762\u5305\u5E97": "\u9EB5\u5305\u5E97",
  "\u9879\u94FE": "\u9805\u934A",
  "\u997C\u5E72": "\u9905\u4E7E"
};
var PHRASE_KEYS = Object.keys(PHRASE_MAP).sort((a, b) => b.length - a.length);
function toTraditional(text) {
  if (!text) return text;
  let out = "";
  let i = 0;
  while (i < text.length) {
    let matched = false;
    for (const key of PHRASE_KEYS) {
      if (!text.startsWith(key, i)) continue;
      out += PHRASE_MAP[key];
      i += key.length;
      matched = true;
      break;
    }
    if (matched) continue;
    out += CHAR_MAP[text[i]] ?? text[i];
    i += 1;
  }
  return out;
}
function localizeChinese(text, locale) {
  return locale === "zh-TW" ? toTraditional(text) : text;
}

// plugins/english-vocabulary/src/groupNames.ts
var GROUP_EN = {
  "\u5BB6\u5EAD\u6210\u5458": "Family Members",
  "\u4EBA\u7269": "People",
  "\u8EAB\u4F53\u90E8\u4F4D": "Body Parts",
  "\u989C\u8272": "Colors",
  "\u6C34\u679C": "Fruits",
  "\u6570\u5B57": "Numbers",
  "\u793C\u8C8C\u7528\u8BED": "Polite Expressions",
  "\u5F62\u72B6": "Shapes",
  "\u996E\u54C1\u4E3B\u98DF": "Drinks & Staples",
  "\u519C\u573A\u52A8\u7269": "Farm Animals",
  "\u91CE\u751F\u52A8\u7269": "Wild Animals",
  "\u852C\u83DC": "Vegetables",
  "\u670D\u9970": "Clothing",
  "\u4EA4\u901A\u5DE5\u5177": "Vehicles",
  "\u5BB6\u5C45\u5BB6\u5177": "Home Furniture",
  "\u5929\u8C61\u5929\u6C14": "Weather & Phenomena",
  "\u65F6\u95F4\u65F6\u6BB5": "Time Periods",
  "\u73A9\u5177": "Toys",
  "\u6E38\u4E50\u8BBE\u65BD": "Playground Facilities",
  "\u5BB6\u5C45\u7528\u54C1": "Household Items",
  "\u6D17\u62A4\u7528\u54C1": "Toiletries",
  "\u6821\u56ED\u573A\u6240": "School Places",
  "\u6821\u56ED\u4EBA\u7269": "School People",
  "\u6587\u5177": "Stationery",
  "\u6821\u56ED\u5BB6\u5177": "School Furniture",
  "\u6559\u5177": "Teaching Aids",
  "\u81EA\u7136\u666F\u7269": "Natural Scenery",
  "\u56DB\u5B63": "Four Seasons",
  "\u6708\u4EFD": "Months",
  "\u661F\u671F": "Weekdays",
  "\u52A8\u4F5C\u52A8\u8BCD": "Action Verbs",
  "\u65B9\u4F4D\u4ECB\u8BCD": "Position Prepositions",
  "\u60C5\u7EEA\u5F62\u5BB9\u8BCD": "Emotion Adjectives",
  "\u804C\u4E1A": "Jobs",
  "\u8282\u65E5\u573A\u666F": "Festival Scenes",
  "\u751F\u6D3B\u573A\u6240": "Living Places",
  "\u573A\u6240": "Place",
  "\u6559\u5BA4\u7269\u54C1": "Classroom Items",
  "\u996E\u54C1": "Beverages",
  "\u98DF\u7269": "Food",
  "\u52A8\u7269": "Animals",
  "\u5BB6\u5C45\u7269\u54C1": "Home Items",
  "\u5F62\u5BB9\u8BCD": "Adjective",
  "\u4ECB\u8BCD": "Preposition",
  "\u5929\u8C61": "Heavenly Phenomena",
  "\u65F6\u95F4": "Time",
  "\u7269\u54C1": "Object",
  "\u5E94\u7B54\u8BCD": "Response Words",
  "\u7CFB\u52A8\u8BCD": "Linking Verb",
  "\u52A8\u8BCD": "Verb",
  "\u540D\u8BCD": "Noun",
  "\u96C6\u5408\u540D\u8BCD": "Collective Noun",
  "\u623F\u95F4\u90E8\u4EF6": "Room Parts",
  "\u7535\u5668": "Electrical Appliance",
  "\u65E5\u7528\u54C1": "Daily Necessities",
  "\u8FD0\u52A8\u5668\u6750": "Sports Equipment",
  "\u4E2A\u4EBA\u63CF\u8FF0": "Personal Description",
  "\u6536\u85CF\u54C1": "Collectible",
  "\u65E5\u5E38\u6D3B\u52A8": "Daily Activities",
  "\u690D\u7269\u90E8\u4F4D": "Plant Parts",
  "\u6606\u866B": "Insect",
  "\u9E1F\u7C7B": "Bird",
  "\u6C34\u751F\u52A8\u7269": "Aquatic Animal",
  "\u9646\u751F\u5C0F\u52A8\u7269": "Land Small Animal",
  "\u575A\u679C": "Nut",
  "\u679C\u852C": "Fruits & Vegetables",
  "\u8089\u7C7B": "Meat",
  "\u6C34\u4EA7\u98DF\u6750": "Seafood Ingredients",
  "\u4E73\u5236\u54C1": "Dairy Products",
  "\u751C\u5473\u8C03\u6599": "Sweet Seasonings",
  "\u8C03\u5473\u54C1": "Condiments",
  "\u53A8\u623F\u7528\u54C1": "Kitchen Utensils",
  "\u53A8\u623F\u7535\u5668": "Kitchen Appliances",
  "\u5367\u5BA4\u5BB6\u5177": "Bedroom Furniture",
  "\u5367\u5BA4\u7528\u54C1": "Bedroom Supplies",
  "\u5BB6\u5C45\u8F6F\u88C5": "Home Soft Decoration",
  "\u914D\u9970": "Accessories",
  "\u7BB1\u5305": "Bags & Luggage",
  "\u9053\u8DEF\u8BBE\u65BD": "Road Facilities",
  "\u516C\u5171\u573A\u6240": "Public Places",
  "\u5546\u94FA": "Shops & Stores",
  "\u7F8E\u672F\u5DE5\u5177": "Art Tools",
  "\u6570\u5B66\u5DE5\u5177": "Math Tools",
  "\u4E66\u672C": "Books",
  "\u8BFB\u7269": "Reading Materials",
  "\u6821\u56ED\u8BBE\u65BD": "School Facilities",
  "\u4F53\u80B2\u5668\u6750": "Sports Gear",
  "\u4F53\u80B2\u914D\u9970": "Sports Accessories",
  "\u73ED\u7EA7\u89D2\u8272": "Class Roles",
  "\u526F\u8BCD": "Adverb",
  "\u65B9\u4F4D\u526F\u8BCD": "Adverb of Place",
  "\u8FDE\u63A5\u526F\u8BCD": "Conjunctive Adverb",
  "\u81EA\u7136\u73AF\u4FDD": "Nature & Environment",
  "\u5B66\u79D1": "School Subjects",
  "\u5730\u7406\u540D\u8BCD": "Geography Terms",
  "\u4EBA\u6587\u5386\u53F2": "Humanities & History",
  "\u793E\u4F1A\u89D2\u8272": "Social Roles",
  "\u6570\u5B66\u672F\u8BED": "Math Terms",
  "\u4E92\u8054\u7F51\u64CD\u4F5C": "Internet Operations",
  "\u65E5\u5E38\u89C4\u5212": "Daily Planning",
  "\u751F\u6D3B\u7406\u5FF5": "Life Principles",
  "\u54C1\u8D28\u52A8\u8BCD": "Character Verbs",
  "\u54C1\u8D28\u5F62\u5BB9\u8BCD": "Character Adjectives",
  "\u5929\u6587": "Astronomy",
  "\u5929\u6587\u5DE5\u5177": "Astronomy Tools",
  "\u5929\u6587\u7269\u7406": "Astrophysics",
  "\u822A\u5929": "Spaceflight",
  "\u822A\u5929\u88C5\u5907": "Space Equipment",
  "\u822A\u5929\u52A8\u4F5C": "Space Actions",
  "\u901A\u7528\u79D1\u5B66": "General Science",
  "\u7269\u6001": "States of Matter",
  "\u7269\u6001\u53D8\u5316": "Changes of State",
  "\u7269\u7406\u53D8\u5316": "Physical Changes",
  "\u79D1\u5B66\u64CD\u4F5C": "Science Operations",
  "\u79D1\u5B66\u573A\u6240": "Science Places",
  "\u5B9E\u9A8C\u5668\u6750": "Lab Equipment",
  "\u5B9E\u9A8C\u64CD\u4F5C": "Lab Procedures",
  "\u79D1\u5B66\u540D\u8BCD": "Science Terms",
  "\u690D\u7269\u7EC6\u5206": "Plant Types",
  "\u751F\u7269\u7EC6\u5206": "Organism Types",
  "\u751F\u7269\u94FE": "Food Chain",
  "\u751F\u6001": "Ecology",
  "\u751F\u7269\u5206\u7C7B": "Biological Classification",
  "\u751F\u7269\u57FA\u7840": "Basics of Biology",
  "\u8282\u5E86\u793C\u4EEA": "Festival Etiquette",
  "\u4F20\u7EDF\u8282\u65E5": "Traditional Festivals",
  "\u519C\u4E8B\u5B63\u8282": "Farming Seasons",
  "\u519C\u4E8B\u52A8\u4F5C": "Farming Actions",
  "\u519C\u4E8B\u7269\u8D44": "Farming Supplies",
  "\u52A8\u7269\u5206\u7C7B": "Animal Classification",
  "\u52A8\u7269\u98DF\u6027": "Animal Diets",
  "\u52A8\u7269\u884C\u4E3A": "Animal Behavior",
  "\u751F\u7269\u4E60\u6027": "Living Habits",
  "\u7ECF\u6D4E\u5E38\u8BC6": "Economics Basics",
  "\u8D2D\u7269\u5E38\u8BC6": "Shopping Basics",
  "\u7406\u8D22\u52A8\u4F5C": "Money Actions",
  "\u5546\u8D38\u573A\u6240": "Trade Places",
  "\u5546\u8D38\u6A21\u5F0F": "Trade Models",
  "\u5546\u54C1\u5C5E\u6027": "Product Attributes",
  "\u7269\u6D41\u670D\u52A1": "Logistics Services",
  "\u7269\u6D41\u4EBA\u5458": "Logistics Workers",
  "\u7269\u6D41\u7269\u4EF6": "Logistics Items",
  "\u690D\u7269\u751F\u957F": "Plant Growth",
  "\u751F\u7269\u77E5\u8BC6": "Biology Knowledge",
  "\u6C14\u4F53\u7269\u8D28": "Gases",
  "\u5730\u7406\u5929\u6587": "Geography & Astronomy",
  "\u5929\u6587\u5730\u8C8C": "Astronomy & Landforms",
  "\u5929\u6587\u661F\u4F53": "Celestial Bodies",
  "\u5929\u6587\u73B0\u8C61": "Astronomical Phenomena",
  "\u5929\u6587\u5730\u7406\u73B0\u8C61": "Astro-Geographical Phenomena",
  "\u73AF\u4FDD\u5F62\u5BB9\u8BCD": "Environmental Adjectives",
  "\u6821\u56ED\u751F\u6D3B": "School Life",
  "\u5347\u5B66": "School Progression",
  "\u5B66\u4E60\u52A8\u4F5C": "Learning Actions",
  "\u601D\u7EF4\u52A8\u8BCD": "Thinking Verbs",
  "\u89C4\u5212\u52A8\u8BCD": "Planning Verbs",
  "\u903B\u8F91\u5F62\u5BB9\u8BCD": "Logic Adjectives",
  "\u601D\u7EF4\u5F62\u5BB9\u8BCD": "Thinking Adjectives",
  "\u5B66\u4E60\u5F62\u5BB9\u8BCD": "Learning Adjectives",
  "\u901A\u7528\u5F62\u5BB9\u8BCD": "General Adjectives",
  "\u6587\u79D1\u672F\u8BED": "Humanities Terms",
  "\u6587\u5B66\u4F53\u88C1": "Literary Genres",
  "\u6587\u5B66\u8981\u7D20": "Literary Elements",
  "\u5199\u4F5C\u672F\u8BED": "Writing Terms",
  "\u6570\u5B66\u5206\u652F": "Branches of Math",
  "\u7ACB\u4F53\u56FE\u5F62": "Solid Shapes",
  "\u5E73\u9762\u56FE\u5F62": "Plane Shapes",
  "\u51E0\u4F55\u672F\u8BED": "Geometry Terms",
  "\u7EDF\u8BA1\u56FE\u8868": "Statistical Charts",
  "\u7269\u7406\u91CF": "Physical Quantities",
  "\u529B\u5B66\u540D\u8BCD": "Mechanics Terms",
  "\u7B80\u5355\u673A\u68B0": "Simple Machines",
  "\u7535\u78C1\u5B66": "Electromagnetism",
  "\u7535\u5B66\u5143\u4EF6": "Electrical Components",
  "\u7535\u5B66\u5206\u7C7B": "Electrical Categories",
  "\u65B0\u80FD\u6E90\u8BBE\u5907": "New Energy Devices",
  "\u65B0\u80FD\u6E90": "New Energy",
  "\u80FD\u6E90\u5F62\u5BB9\u8BCD": "Energy Adjectives",
  "\u751F\u6001\u5C42\u7EA7": "Ecological Levels",
  "\u751F\u6001\u7ED3\u6784": "Ecological Structure",
  "\u751F\u6001\u89D2\u8272": "Ecological Roles",
  "\u751F\u7269\u5173\u7CFB": "Biological Relationships",
  "\u751F\u7269\u53D1\u80B2": "Biological Development",
  "\u751F\u7269\u53D1\u80B2\u9636\u6BB5": "Development Stages",
  "\u9057\u4F20\u5B66": "Genetics",
  "\u751F\u7269\u6F14\u5316": "Evolution",
  "\u53E4\u751F\u7269": "Prehistoric Life",
  "\u5730\u7406\u5730\u8D28": "Geology",
  "\u5730\u8D28\u707E\u5BB3": "Geological Disasters",
  "\u5730\u7406\u5206\u652F": "Geography Branches",
  "\u6C14\u8C61\u7CFB\u7EDF": "Weather Systems",
  "\u6C14\u8C61\u672F\u8BED": "Weather Terms",
  "\u4EBA\u6587\u5730\u7406": "Human Geography",
  "\u4EBA\u6587\u793E\u4F1A": "Human Society",
  "\u56FD\u9645\u5173\u7CFB": "International Relations",
  "\u804C\u4E1A\u89D2\u8272": "Job Roles",
  "\u5386\u53F2\u804C\u4E1A": "Historical Jobs",
  "\u5386\u53F2\u8003\u53E4": "History & Archaeology",
  "\u5386\u53F2\u53E4\u8FF9": "Historic Sites",
  "\u4F20\u7EDF\u6587\u5316": "Traditional Culture",
  "\u4F20\u7EDF\u624B\u5DE5\u827A": "Traditional Crafts",
  "\u4F20\u7EDF\u620F\u66F2": "Traditional Opera",
  "\u54C1\u5FB7\u4FEE\u517B": "Moral Character",
  "\u5FC3\u7406\u7D20\u8D28": "Psychological Qualities",
  "\u6210\u957F\u89C4\u5212": "Growth Planning",
  "\u793E\u4F1A\u5B9E\u8DF5": "Social Practice",
  "\u793E\u4F1A\u5B9E\u8DF5\u65B9\u6CD5": "Social Practice Methods",
  "\u8BFE\u5802\u5C55\u793A": "Class Presentations",
  "\u529E\u516C\u5DE5\u5177": "Office Tools",
  "\u529E\u516C\u8BBE\u8BA1": "Office Design",
  "\u7535\u8111\u64CD\u4F5C": "Computer Operations",
  "\u7F51\u7EDC\u5B89\u5168": "Cybersecurity",
  "\u7F51\u7EDC\u98CE\u9669": "Online Risks",
  "\u7F51\u7EDC\u7D20\u517B": "Digital Literacy",
  "\u6CD5\u5F8B\u5E38\u8BC6": "Legal Basics",
  "\u6CD5\u6CBB\u5E38\u8BC6": "Rule of Law Basics",
  "\u6821\u89C4\u6821\u7EAA": "School Rules",
  "\u793E\u4F1A\u516C\u5FB7": "Public Morality",
  "\u516C\u76CA\u884C\u52A8": "Charity Actions",
  "\u804C\u4E1A\u8BA4\u77E5": "Career Awareness",
  "\u804C\u4E1A\u4F53\u9A8C": "Career Experience",
  "\u804C\u573A\u8BA4\u77E5": "Workplace Awareness",
  "\u804C\u573A\u7D20\u517B": "Workplace Skills",
  "\u793E\u4EA4\u80FD\u529B": "Social Skills",
  "\u5B66\u4E60\u6C9F\u901A": "Learning Communication",
  "\u65F6\u95F4\u7BA1\u7406": "Time Management",
  "\u5B66\u4E60\u72B6\u6001": "Learning State",
  "\u5B66\u4E60\u6307\u6807": "Learning Metrics",
  "\u5B66\u4E60\u5DE5\u5177": "Learning Tools",
  "\u6821\u56ED\u65F6\u95F4": "School Time",
  "\u6821\u56ED\u6D3B\u52A8": "School Activities",
  "\u6BD5\u4E1A\u7EAA\u5FF5": "Graduation Memories",
  "\u6BD5\u4E1A\u60C5\u7EEA": "Graduation Feelings",
  "\u6210\u957F\u611F\u609F": "Growth Reflections",
  "\u793E\u4EA4\u65B9\u5F0F": "Social Interaction",
  "\u5347\u5B66\u51C6\u5907": "Transition Preparation",
  "\u5347\u5B66\u8BA4\u77E5": "Transition Awareness",
  "\u7D20\u517B\u80FD\u529B": "Core Competencies",
  "\u5FC3\u7406\u8C03\u8282": "Emotional Regulation",
  "\u8EAB\u5FC3\u6210\u957F": "Physical & Mental Growth",
  "\u8EAB\u5FC3\u5065\u5EB7": "Physical & Mental Health",
  "\u4F5C\u606F\u7BA1\u7406": "Routine Management",
  "\u72EC\u7ACB\u6210\u957F": "Independent Growth",
  "\u751F\u6D3B\u6280\u80FD": "Life Skills",
  "\u7406\u8D22\u80FD\u529B": "Money Skills",
  "\u5B66\u4E60\u65B9\u6CD5": "Study Methods",
  "\u5907\u8003\u6280\u5DE7": "Exam Prep Tips",
  "\u7B54\u9898\u89C4\u8303": "Answering Rules",
  "\u7D20\u517B\u63D0\u5347": "Competency Growth",
  "\u6210\u957F\u5FD7\u5411": "Growth Aspirations",
  "\u6BD5\u4E1A\u5BC4\u8BED": "Graduation Messages",
  "\u6821\u56ED\u901A\u7528": "General School Words",
  "\u5B66\u4E60\u7528\u54C1": "School Supplies",
  "\u6559\u5B66\u76F8\u5173": "Teaching Related",
  "\u5B9E\u9A8C\u7528\u54C1": "Lab Supplies",
  "\u5316\u5B66\u57FA\u7840": "Chemistry Basics",
  "\u7269\u6001\u5206\u7C7B": "Matter States",
  "\u7269\u7406\u73B0\u8C61": "Physical Phenomena",
  "\u7269\u6001\u53D8\u5316\u52A8\u8BCD": "State Change Verbs",
  "\u5FAE\u89C2\u7C92\u5B50": "Microscopic Particles",
  "\u7269\u8D28\u5206\u7C7B": "Matter Classification",
  "\u5316\u5B66\u540D\u8BCD": "Chemistry Terms",
  "\u6EB6\u6DB2\u7EC4\u6210": "Solution Composition",
  "\u5316\u5B66\u52A8\u4F5C": "Chemistry Actions",
  "\u5206\u79BB\u64CD\u4F5C": "Separation Techniques",
  "\u5B9E\u9A8C\u4EA7\u7269": "Experiment Products",
  "\u5B9E\u9A8C\u5668\u76BF": "Lab Glassware",
  "\u8BA1\u91CF\u5668\u76BF": "Measuring Vessels",
  "\u8BA1\u91CF\u5DE5\u5177": "Measuring Tools",
  "\u529B\u5B66\u57FA\u7840": "Mechanics Basics",
  "\u529B\u5B66\u5206\u7C7B": "Mechanics Branches",
  "\u8FD0\u52A8\u5B66": "Kinematics",
  "\u8FD0\u52A8\u72B6\u6001": "Motion States",
  "\u7EC6\u80DE\u7ED3\u6784": "Cell Structure",
  "\u7EC6\u80DE\u5668": "Organelles",
  "\u751F\u7406\u4F5C\u7528": "Physiological Functions",
  "\u751F\u7269\u5C42\u7EA7": "Biological Levels",
  "\u751F\u7406\u52A8\u8BCD": "Physiological Verbs",
  "\u5065\u5EB7\u5E38\u8BC6": "Health Basics",
  "\u5FAE\u751F\u7269": "Microorganisms",
  "\u751F\u6001\u77E5\u8BC6": "Ecology Knowledge",
  "\u5730\u7406\u5750\u6807": "Geographic Coordinates",
  "\u5730\u7406\u5206\u754C\u7EBF": "Geographic Boundaries",
  "\u5730\u7406\u5206\u533A": "Geographic Regions",
  "\u5730\u5F62\u7C7B\u578B": "Landform Types",
  "\u6C34\u6587\u5730\u7406": "Hydrography",
  "\u6C14\u8C61\u5730\u7406": "Climatology",
  "\u6C14\u8C61\u8981\u7D20": "Weather Elements",
  "\u5B66\u4E60\u6B65\u9AA4": "Learning Steps",
  "\u5B66\u4E60\u4E60\u60EF": "Study Habits",
  "\u8BED\u6587\u79EF\u7D2F": "Language Accumulation",
  "\u8BED\u6587\u6587\u4F53": "Chinese Writing Genres",
  "\u5199\u4F5C\u6280\u5DE7": "Writing Skills",
  "\u82F1\u8BED\u8BED\u6CD5": "English Grammar",
  "\u82F1\u8BED\u57FA\u7840": "English Basics",
  "\u9605\u8BFB\u6280\u5DE7": "Reading Skills",
  "\u6570\u5B66\u4EE3\u6570": "Algebra",
  "\u4EE3\u6570\u5F0F": "Algebraic Expressions",
  "\u4EE3\u6570\u5F0F\u8FD0\u7B97": "Expression Operations",
  "\u65B9\u7A0B": "Equations",
  "\u5E73\u9762\u51E0\u4F55": "Plane Geometry",
  "\u51E0\u4F55\u56FE\u5F62": "Geometric Figures",
  "\u51E0\u4F55\u4F5C\u56FE": "Geometric Construction",
  "\u51E0\u4F55\u4F4D\u7F6E": "Geometric Positions",
  "\u4E09\u89D2\u5F62": "Triangles",
  "\u4E09\u89D2\u5F62\u5206\u7C7B": "Triangle Types",
  "\u51E0\u4F55\u5224\u5B9A": "Geometric Criteria",
  "\u56FE\u5F62\u53D8\u6362": "Shape Transformations",
  "\u7EDF\u8BA1\u5E94\u7528": "Statistics Applications",
  "\u7EDF\u8BA1\u65B9\u6CD5": "Statistical Methods",
  "\u7EDF\u8BA1\u6982\u5FF5": "Statistics Concepts",
  "\u7EDF\u8BA1\u91CF": "Statistical Measures",
  "\u73ED\u7EA7\u7BA1\u7406": "Class Management",
  "\u5C0F\u7EC4\u5206\u5DE5": "Group Roles",
  "\u5B66\u4E60\u6A21\u5F0F": "Learning Modes",
  "\u4EBA\u9645\u4EA4\u5F80": "Interpersonal Relations",
  "\u4E2A\u4EBA\u6210\u957F": "Personal Growth",
  "\u5B66\u4E60\u80FD\u529B": "Learning Ability",
  "\u5B66\u4E60\u89C4\u5212": "Study Planning",
  "\u7EFC\u5408\u7D20\u517B": "Overall Competency",
  "\u4F53\u80B2\u5065\u5EB7": "Physical Education & Health",
  "\u996E\u98DF\u5065\u5EB7": "Healthy Eating",
  "\u5FC3\u7406\u758F\u5BFC": "Emotional Support",
  "\u54C1\u5FB7\u6CD5\u6CBB": "Ethics & Law",
  "\u793E\u4F1A\u8D23\u4EFB": "Social Responsibility",
  "\u73AF\u4FDD\u884C\u52A8": "Environmental Action",
  "\u73AF\u4FDD\u7406\u5FF5": "Environmental Ideas",
  "\u72EC\u7ACB\u80FD\u529B": "Independence",
  "\u7406\u8D22\u542F\u8499": "Money Basics",
  "\u5347\u5B66\u8FC7\u6E21": "School Transition"
};
function localizeGroup(group, locale) {
  if (!group) return "";
  if (locale === "en") return GROUP_EN[group] ?? group;
  return localizeChinese(group, locale);
}

// plugins/english-vocabulary/src/VocabularyPage.tsx
var COURSE2 = "EnglishWord";
var UNGROUPED = "__ungrouped__";
var CHAIN_GAP_MS = 160;
var CHAIN_WATCHDOG_MS = 6e3;
var chipBase = {
  padding: "6px 14px",
  borderRadius: 999,
  border: "1px solid #e0e0e0",
  background: "#fff",
  color: "#555",
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "inherit"
};
var buttonBase = {
  padding: "6px 12px",
  borderRadius: 8,
  border: "1px solid #d9d9d9",
  background: "#fff",
  color: "#333",
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "inherit"
};
var primaryButton = {
  ...buttonBase,
  background: "#ff4d4f",
  border: "1px solid #ff4d4f",
  color: "#fff"
};
var cardWordButton = {
  border: 0,
  background: "transparent",
  padding: 0,
  fontFamily: "inherit",
  textAlign: "left",
  cursor: "pointer"
};
function levelLabel(level, locale) {
  if (locale === "en") return level.en || level.name;
  return localizeChinese(level.name || level.en, locale);
}
function groupLabel(group, locale, t) {
  return localizeGroup(group || t("vocab.ungrouped"), locale);
}
function audioPart(word, lang) {
  return {
    text: lang === "en" ? word.en : word.zh,
    url: lang === "en" ? word.audioUrlEn : lang === "yue" ? word.audioUrlYue : word.audioUrlZh,
    lang: lang === "en" ? "en-US" : lang === "yue" ? "zh-HK" : "zh-CN"
  };
}
function normalizeAnswer(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}
function safeFileName(text) {
  return text.replace(/[\\/:*?"<>|\s]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
}
function handleThumbError(event, fallback) {
  const element = event.currentTarget;
  if (fallback && !element.dataset.fellBack) {
    element.dataset.fellBack = "1";
    element.src = fallback;
    return;
  }
  element.style.display = "none";
}
function openBingImages(query) {
  const text = query.trim();
  if (!text) return;
  const url = `https://www.bing.com/images/search?q=${encodeURIComponent(text)}&form=HDRSC2&first=1`;
  window.open(url, "_blank", "noopener,noreferrer");
}
function progressKey(word) {
  return `${word.group || UNGROUPED}|${word.en}`;
}
function VocabularyPage({ contentApi, t, locale }) {
  const [levels, setLevels] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [levelData, setLevelData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [blurred, setBlurred] = useState(false);
  const [zhMode, setZhMode] = useState("zh");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [playing, setPlaying] = useState(null);
  const [reading, setReading] = useState(false);
  const [learnStatus, setLearnStatus] = useState("idle");
  const [learnIndex, setLearnIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [completedWords, setCompletedWords] = useState([]);
  const [exportFailed, setExportFailed] = useState(false);
  const [learnWords, setLearnWords] = useState([]);
  const { getStatus, setStatus, setStatuses } = useCourseProgress(COURSE2);
  const handleRef = useRef(null);
  const gapRef = useRef(null);
  const watchdogRef = useRef(null);
  const seqRef = useRef(0);
  const inputRef = useRef(null);
  const highlightRef = useRef(null);
  const focusInput = useCallback(() => {
    const el = inputRef.current;
    if (!el || el.disabled || document.activeElement === el) return;
    el.focus({ preventScroll: true });
  }, []);
  const cancelPlayback = useCallback(() => {
    seqRef.current += 1;
    handleRef.current?.cancel();
    handleRef.current = null;
    if (gapRef.current !== null) {
      window.clearTimeout(gapRef.current);
      gapRef.current = null;
    }
    if (watchdogRef.current !== null) {
      window.clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }
    setPlaying(null);
    setReading(false);
  }, []);
  useEffect(() => {
    let cancelled = false;
    void loadLevels(contentApi).then((list) => {
      if (cancelled) return;
      setLevels(list);
      setActiveId(list[0]?.id ?? null);
      setLoadFailed(false);
      setLoading(false);
    }).catch(() => {
      if (cancelled) return;
      setLoadFailed(true);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi]);
  useEffect(() => {
    if (!activeId) {
      setLevelData(null);
      return;
    }
    const level = levels.find((item) => item.id === activeId);
    if (!level) return;
    let cancelled = false;
    cancelPlayback();
    setLearnStatus("idle");
    setLearnIndex(0);
    setAnswer("");
    setFeedback(null);
    setCompletedWords([]);
    setLearnWords([]);
    setSelectedGroup("");
    setLoading(true);
    setLevelData(null);
    void loadLevel(contentApi, level).then((data) => {
      if (cancelled) return;
      setLevelData(data);
      setLoadFailed(false);
      setLoading(false);
    }).catch(() => {
      if (cancelled) return;
      setLoadFailed(true);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [activeId, contentApi, levels, cancelPlayback]);
  useEffect(
    () => () => {
      cancelPlayback();
    },
    [cancelPlayback]
  );
  const play = useCallback(
    (word, lang) => {
      const part = audioPart(word, lang);
      if (!part.text) return;
      cancelPlayback();
      const seq2 = seqRef.current;
      const done = () => {
        if (seq2 === seqRef.current) setPlaying(null);
      };
      setPlaying(`${word.key}:${lang}`);
      handleRef.current = playMp3OrSpeak({
        url: part.url,
        text: part.text,
        lang: part.lang,
        onEnd: done,
        onError: done
      });
      focusInput();
    },
    [cancelPlayback, focusInput]
  );
  const speakWord = useCallback(
    (word) => {
      cancelPlayback();
      const seq2 = seqRef.current;
      setReading(true);
      const finish = () => {
        if (seq2 !== seqRef.current) return;
        if (watchdogRef.current !== null) {
          window.clearTimeout(watchdogRef.current);
          watchdogRef.current = null;
        }
        setReading(false);
      };
      watchdogRef.current = window.setTimeout(finish, CHAIN_WATCHDOG_MS);
      const playPart = (lang, after) => {
        if (seq2 !== seqRef.current) return;
        const part = audioPart(word, lang);
        if (!part.text) {
          after();
          return;
        }
        const done = () => {
          if (seq2 !== seqRef.current) return;
          setPlaying(null);
          after();
        };
        setPlaying(`${word.key}:${lang}`);
        handleRef.current = playMp3OrSpeak({
          url: part.url,
          text: part.text,
          lang: part.lang,
          onEnd: done,
          onError: done
        });
      };
      playPart("en", () => {
        if (zhMode === "mute") {
          finish();
          return;
        }
        gapRef.current = window.setTimeout(() => playPart(zhMode, finish), CHAIN_GAP_MS);
      });
    },
    [cancelPlayback, zhMode]
  );
  const shown = useMemo(() => {
    let words = levelData?.words ?? [];
    if (selectedGroup) words = words.filter((word) => word.group === selectedGroup);
    if (statusFilter === "learned") {
      words = words.filter((word) => getStatus(progressKey(word)) === "mastered");
    } else if (statusFilter === "unlearned") {
      words = words.filter((word) => getStatus(progressKey(word)) !== "mastered");
    }
    return words;
  }, [levelData, selectedGroup, statusFilter, getStatus]);
  const learning = learnStatus === "running" || learnStatus === "paused";
  const currentWord = learning ? learnWords[learnIndex] : void 0;
  const highlightIndex = currentWord ? shown.findIndex((word) => word.key === currentWord.key) : -1;
  useEffect(() => {
    if (learnStatus !== "running") return;
    const word = learnWords[learnIndex];
    if (!word) {
      cancelPlayback();
      setCompletedWords(learnWords);
      setLearnStatus("done");
      return;
    }
    speakWord(word);
  }, [learnStatus, learnIndex, learnWords, speakWord, cancelPlayback]);
  useLayoutEffect(() => {
    if (!learning) return;
    if (learnStatus === "running" && !reading) focusInput();
  }, [learning, learnStatus, learnIndex, reading, focusInput]);
  useEffect(() => {
    if (!learning) return;
    highlightRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [learning, learnIndex]);
  const learnedCount = useMemo(
    () => shown.filter((word) => getStatus(progressKey(word)) === "mastered").length,
    [shown, getStatus]
  );
  const allMarked = completedWords.length > 0 && completedWords.every((word) => getStatus(progressKey(word)) === "mastered");
  const metaFor = (word) => ({
    chapter: levelData?.level.name,
    zh: word.zh,
    en: word.en
  });
  const playChinese = (word) => {
    if (zhMode === "mute") return;
    play(word, zhMode);
  };
  const toggleLearned = (word) => {
    const learned = getStatus(progressKey(word)) === "mastered";
    setStatus(progressKey(word), learned ? "pending" : "mastered", metaFor(word));
    focusInput();
  };
  const markAllLearned = () => {
    setStatuses(
      completedWords.map((word) => ({
        key: progressKey(word),
        status: "mastered",
        meta: metaFor(word)
      }))
    );
  };
  const startLearning = () => {
    cancelPlayback();
    setAnswer("");
    setFeedback(null);
    setCompletedWords([]);
    setLearnWords(shown);
    setLearnIndex(0);
    setLearnStatus("running");
    focusInput();
  };
  const pauseLearning = () => {
    cancelPlayback();
    setLearnStatus("paused");
  };
  const resumeLearning = () => {
    cancelPlayback();
    setFeedback(null);
    setLearnStatus("running");
    focusInput();
  };
  const endLearning = () => {
    cancelPlayback();
    setLearnStatus("idle");
    setLearnIndex(0);
    setAnswer("");
    setFeedback(null);
    setCompletedWords([]);
    setLearnWords([]);
  };
  const checkAnswer = () => {
    if (learnStatus !== "running" || reading) return;
    const word = learnWords[learnIndex];
    if (!word || !normalizeAnswer(answer)) return;
    if (normalizeAnswer(answer) === normalizeAnswer(word.en)) {
      setFeedback("correct");
      setAnswer("");
      setLearnIndex((index) => index + 1);
    } else {
      setFeedback("wrong");
    }
    focusInput();
  };
  const downloadHtml = () => {
    const level = levelData?.level;
    const levelName = level ? levelLabel(level, locale) : t("vocab.menu.title");
    const groupName = selectedGroup ? groupLabel(selectedGroup, locale, t) : t("vocab.groupAll");
    const statusName = statusFilter === "all" ? t("vocab.statusAll") : t(statusFilter === "learned" ? "vocab.learned" : "vocab.unlearned");
    const scope = `${t("vocab.levelLabel")}${levelName} \xB7 ${t("vocab.groupLabel")}${groupName} \xB7 ${t("vocab.statusLabel")}${statusName}`;
    const words = shown.map((word) => ({
      ...word,
      zh: localizeChinese(word.zh, locale),
      group: word.group ? groupLabel(word.group, locale, t) : ""
    }));
    try {
      const html = buildVocabularyHtml({
        title: t("vocab.menu.title"),
        scope,
        locale,
        words,
        labels: collectExportLabels(t)
      });
      const parts = ["OpenEDU", "EnglishWord", level?.id || "words"];
      if (selectedGroup) parts.push(safeFileName(groupName) || "group");
      downloadVocabularyHtml(html, `${parts.join("-")}.html`);
      setExportFailed(false);
    } catch {
      setExportFailed(true);
    }
    focusInput();
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 1080, margin: "0 auto", padding: "16px 20px 32px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 } }, levels.map((level) => {
    const active2 = level.id === activeId;
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        key: level.id,
        type: "button",
        onClick: () => setActiveId(level.id),
        disabled: learning,
        style: active2 ? { ...chipBase, background: "#ff4d4f", border: "1px solid #ff4d4f", color: "#fff" } : chipBase
      },
      levelLabel(level, locale)
    );
  })), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
        padding: "10px 14px",
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: 10,
        marginBottom: 10
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { style: { fontSize: 13, color: "#666" }, htmlFor: "vocab-group" }, t("vocab.groupLabel")),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "select",
      {
        id: "vocab-group",
        value: selectedGroup,
        onChange: (event) => {
          setSelectedGroup(event.target.value);
          setCompletedWords([]);
          setLearnStatus("idle");
        },
        disabled: learning || !levelData?.groups.length,
        style: { ...buttonBase, minWidth: 120 }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "" }, t("vocab.groupAll")),
      (levelData?.groups ?? []).map((group) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: group, value: group }, groupLabel(group, locale, t)))
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { style: { fontSize: 13, color: "#666" }, htmlFor: "vocab-status" }, t("vocab.statusLabel")),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "select",
      {
        id: "vocab-status",
        value: statusFilter,
        onChange: (event) => {
          setStatusFilter(event.target.value);
          setCompletedWords([]);
          setLearnStatus("idle");
        },
        disabled: learning,
        style: { ...buttonBase, minWidth: 100 }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "all" }, t("vocab.statusAll")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "learned" }, t("vocab.learned")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "unlearned" }, t("vocab.unlearned"))
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          setBlurred((value) => !value);
          focusInput();
        },
        style: blurred ? { ...buttonBase, background: "#ff4d4f", border: "1px solid #ff4d4f", color: "#fff" } : buttonBase
      },
      blurred ? t("vocab.showChinese") : t("vocab.blurChinese")
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { style: { fontSize: 13, color: "#666" }, htmlFor: "vocab-zh-voice" }, t("vocab.zhVoiceLabel")),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "select",
      {
        id: "vocab-zh-voice",
        value: zhMode,
        onChange: (event) => setZhMode(event.target.value),
        disabled: learning,
        style: { ...buttonBase, minWidth: 100 }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "zh" }, t("vocab.zhVoiceMandarin")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "yue" }, t("vocab.zhVoiceCantonese")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "mute" }, t("vocab.zhVoiceMute"))
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: downloadHtml,
        disabled: loading || shown.length === 0,
        title: t("vocab.downloadHint"),
        style: buttonBase
      },
      t("vocab.downloadHtml")
    ),
    exportFailed ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#cf1322", fontSize: 12 } }, t("vocab.downloadFailed")) : null,
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { marginLeft: "auto", color: "#888", fontSize: 13 } }, t("vocab.wordCount"), " ", shown.length, " \xB7 ", t("vocab.learned"), " ", learnedCount, " \xB7", " ", t("vocab.unlearned"), " ", shown.length - learnedCount)
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        position: "sticky",
        top: 0,
        zIndex: 5,
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
        padding: "10px 14px",
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: 10,
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        marginBottom: 12
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#666" } }, t("vocab.learnScope"), selectedGroup ? groupLabel(selectedGroup, locale, t) : t("vocab.groupAll"), statusFilter !== "all" ? ` \xB7 ${t("vocab.statusLabel")}${t(statusFilter === "learned" ? "vocab.learned" : "vocab.unlearned")}` : ""),
    !learning ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: startLearning,
        disabled: loading || shown.length === 0,
        style: primaryButton
      },
      t("vocab.learnStart")
    ), learnStatus === "done" ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#389e0d", fontSize: 13 } }, t("vocab.learnDone")), allMarked ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#389e0d", fontSize: 13 } }, t("vocab.markedDone")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: markAllLearned, style: primaryButton }, t("vocab.markAllLearned"), " (", completedWords.length, ")")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#999", fontSize: 12 } }, t("vocab.learnHint"))) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "input",
      {
        ref: inputRef,
        value: answer,
        disabled: learnStatus !== "running" || reading,
        onChange: (event) => {
          setAnswer(event.target.value);
          setFeedback(null);
        },
        onKeyDown: (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            checkAnswer();
          }
        },
        placeholder: t("vocab.learnInput"),
        style: {
          ...buttonBase,
          minWidth: 180,
          flex: "0 1 220px",
          outline: "none",
          border: `1px solid ${feedback === "wrong" ? "#cf1322" : "#d9d9d9"}`
        }
      }
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: checkAnswer, disabled: learnStatus !== "running" || reading, style: primaryButton }, t("vocab.learnCheck")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => {
          const word = learnWords[learnIndex];
          if (word) speakWord(word);
        },
        disabled: learnStatus !== "running" || reading,
        style: buttonBase
      },
      t("vocab.learnReplay")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: learnStatus === "running" ? pauseLearning : resumeLearning,
        style: buttonBase
      },
      learnStatus === "running" ? t("vocab.learnPause") : t("vocab.learnResume")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: endLearning, style: buttonBase }, t("vocab.learnEnd")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#888" } }, t("vocab.learnCard"), " ", learnIndex + 1, " / ", learnWords.length), learnStatus === "paused" ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#888" } }, t("vocab.learnPaused")) : null, learnStatus === "running" && reading ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#888" } }, t("vocab.learnReading")) : null, feedback ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: feedback === "correct" ? "#389e0d" : "#cf1322" } }, t(feedback === "correct" ? "vocab.learnCorrect" : "vocab.learnWrong")) : null)
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 12, marginBottom: 14 } }, t("vocab.hint")), loadFailed ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#cf1322", fontSize: 14 } }, t("vocab.loadFailed")) : loading ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("vocab.loading")) : !levelData ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("vocab.empty")) : shown.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("vocab.noMatch")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 10
      }
    },
    shown.map((word, index) => {
      const enPlaying = playing === `${word.key}:en`;
      const zhPlaying = playing === `${word.key}:zh` || playing === `${word.key}:yue`;
      const zhText = localizeChinese(word.zh, locale);
      const highlighted = index === highlightIndex;
      const completed = learning && highlightIndex >= 0 && index < highlightIndex;
      const isLearned = getStatus(progressKey(word)) === "mastered";
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          key: word.key,
          ref: highlighted ? highlightRef : void 0,
          style: {
            display: "flex",
            flexDirection: "column",
            gap: 6,
            padding: "12px 14px",
            background: highlighted ? "#fff7f6" : "#fff",
            border: highlighted ? "2px solid #ff4d4f" : enPlaying || zhPlaying ? "1px solid #ff4d4f" : "1px solid #eee",
            borderRadius: 10,
            boxShadow: highlighted ? "0 0 0 3px rgba(255,77,79,0.15)" : "0 1px 3px rgba(0,0,0,0.05)",
            ...completed ? { opacity: 0.55 } : {}
          }
        },
        word.thumb ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "img",
          {
            src: word.thumb,
            alt: word.en || word.zh,
            loading: "lazy",
            decoding: "async",
            onError: (event) => handleThumbError(event, word.image),
            onClick: () => {
              openBingImages(word.zh || word.en);
              focusInput();
            },
            title: t("vocab.imageSearchHint"),
            style: {
              width: "100%",
              height: 108,
              objectFit: "cover",
              borderRadius: 8,
              background: "#f7f8fa",
              cursor: "pointer"
            }
          }
        ) : null,
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            onClick: () => play(word, "en"),
            title: t("vocab.hint"),
            style: { ...cardWordButton, fontSize: 18, fontWeight: 600, color: enPlaying ? "#ff4d4f" : "#222" }
          },
          word.en || zhText
        ),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            onClick: () => playChinese(word),
            title: t("vocab.hint"),
            style: {
              ...cardWordButton,
              fontSize: 14,
              color: zhPlaying ? "#ff4d4f" : "#666",
              userSelect: "none",
              transition: "filter 0.18s ease",
              ...blurred ? { filter: "blur(5px)" } : {}
            }
          },
          zhText || "\u2014"
        ),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6, marginTop: 2 } }, word.group ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 11, color: "#aaa", background: "#f7f8fa", borderRadius: 4, padding: "1px 6px" } }, groupLabel(word.group, locale, t)) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            onClick: () => toggleLearned(word),
            title: isLearned ? t("vocab.markUnlearned") : t("vocab.markLearned"),
            style: {
              padding: "2px 8px",
              borderRadius: 999,
              border: `1px solid ${isLearned ? "#b7eb8f" : "#e0e0e0"}`,
              background: isLearned ? "#f6ffed" : "#f7f8fa",
              color: isLearned ? "#389e0d" : "#aaa",
              fontSize: 11,
              fontFamily: "inherit",
              cursor: "pointer",
              flexShrink: 0
            }
          },
          isLearned ? `\u2713 ${t("vocab.learned")}` : `\u25CB ${t("vocab.unlearned")}`
        ))
      );
    })
  ));
}

// plugins/english-vocabulary/src/index.tsx
var ENTRY_ID = "english-vocabulary";
var ROUTE = "/english/vocabulary";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const englishApi = ctx.getApi("english-core");
    const contentApi = ctx.getApi("content-core");
    if (!englishApi) throw new Error("english-vocabulary requires the platform English API");
    if (!contentApi) throw new Error("english-vocabulary requires the platform content API");
    const t = createT(ctx);
    const title = t("vocab.menu.title");
    englishApi.registerEnglish({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: "\u{1F524}",
      description: t("vocab.menu.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        VocabularyPage,
        {
          contentApi,
          t: createT(routeCtx),
          locale: routeCtx.locale
        }
      )
    });
    cleanup = () => englishApi.unregisterEnglish(ENTRY_ID);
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
