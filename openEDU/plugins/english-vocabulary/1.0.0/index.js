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
    "vocab.ungrouped": "\u672A\u5206\u7EC4"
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
    "vocab.ungrouped": "\u672A\u5206\u7D44"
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
    "vocab.ungrouped": "Ungrouped"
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
    words.push({
      key: `${level.id}:${index}`,
      en,
      zh,
      group: isRecord(entry) ? asText(entry.group) : "",
      ...audioUrlEn ? { audioUrlEn } : {},
      ...audioUrlZh ? { audioUrlZh } : {}
    });
  });
  const groups = Array.from(new Set(words.map((word) => word.group).filter(Boolean)));
  return { level, words, groups };
}

// plugins/english-vocabulary/src/VocabularyPage.tsx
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
var cardWordButton = {
  border: 0,
  background: "transparent",
  padding: 0,
  fontFamily: "inherit",
  textAlign: "left",
  cursor: "pointer"
};
function levelLabel(level, locale) {
  return locale === "en" ? level.en || level.name : level.name || level.en;
}
function VocabularyPage({ contentApi, t, locale }) {
  const [levels, setLevels] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [levelData, setLevelData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [blurred, setBlurred] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [playing, setPlaying] = useState(null);
  const handleRef = useRef(null);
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
    handleRef.current?.cancel();
    handleRef.current = null;
    setPlaying(null);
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
  }, [activeId, contentApi, levels]);
  useEffect(
    () => () => {
      handleRef.current?.cancel();
      handleRef.current = null;
    },
    []
  );
  const play = useCallback(
    (word, lang) => {
      const text = lang === "en" ? word.en : word.zh;
      if (!text) return;
      handleRef.current?.cancel();
      setPlaying(`${word.key}:${lang}`);
      handleRef.current = playMp3OrSpeak({
        url: lang === "en" ? word.audioUrlEn : word.audioUrlZh,
        text,
        lang: lang === "en" ? "en-US" : "zh-CN",
        onEnd: () => setPlaying(null),
        onError: () => setPlaying(null)
      });
    },
    []
  );
  const shown = useMemo(() => {
    const words = levelData?.words ?? [];
    return selectedGroup ? words.filter((word) => word.group === selectedGroup) : words;
  }, [levelData, selectedGroup]);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 1080, margin: "0 auto", padding: "16px 20px 32px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 } }, levels.map((level) => {
    const active2 = level.id === activeId;
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        key: level.id,
        type: "button",
        onClick: () => setActiveId(level.id),
        style: active2 ? { ...chipBase, background: "#ff4d4f", borderColor: "#ff4d4f", color: "#fff" } : chipBase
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
        onChange: (event) => setSelectedGroup(event.target.value),
        disabled: !levelData?.groups.length,
        style: { ...buttonBase, minWidth: 120 }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "" }, t("vocab.groupAll")),
      (levelData?.groups ?? []).map((group) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: group, value: group }, group))
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => setBlurred((value) => !value),
        style: blurred ? { ...buttonBase, background: "#ff4d4f", borderColor: "#ff4d4f", color: "#fff" } : buttonBase
      },
      blurred ? t("vocab.showChinese") : t("vocab.blurChinese")
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { marginLeft: "auto", color: "#888", fontSize: 13 } }, t("vocab.wordCount"), " ", shown.length)
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 12, marginBottom: 14 } }, t("vocab.hint")), loadFailed ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#cf1322", fontSize: 14 } }, t("vocab.loadFailed")) : loading ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("vocab.loading")) : !levelData ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("vocab.empty")) : shown.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("vocab.noMatch")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 10
      }
    },
    shown.map((word) => {
      const enPlaying = playing === `${word.key}:en`;
      const zhPlaying = playing === `${word.key}:zh`;
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          key: word.key,
          style: {
            display: "flex",
            flexDirection: "column",
            gap: 6,
            padding: "12px 14px",
            background: "#fff",
            border: enPlaying || zhPlaying ? "1px solid #ff4d4f" : "1px solid #eee",
            borderRadius: 10,
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            onClick: () => play(word, "en"),
            title: t("vocab.hint"),
            style: { ...cardWordButton, fontSize: 18, fontWeight: 600, color: enPlaying ? "#ff4d4f" : "#222" }
          },
          word.en || word.zh
        ),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            onClick: () => play(word, "zh"),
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
          word.zh || "\u2014"
        ),
        word.group ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { alignSelf: "flex-start", fontSize: 11, color: "#aaa", background: "#f7f8fa", borderRadius: 4, padding: "1px 6px" } }, word.group) : null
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
