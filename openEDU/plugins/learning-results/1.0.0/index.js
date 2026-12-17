// plugins/learning-results/manifest.json
var manifest_default = {
  id: "learning-results",
  name: "Learning Results",
  nameI18n: {
    "zh-CN": "\u5B66\u4E60\u6210\u679C",
    "zh-TW": "\u5B78\u7FD2\u6210\u679C",
    en: "Learning Results"
  },
  version: "1.0.0",
  entitlement: "dashboard",
  publisher: "OpenEDU Labs",
  description: "\u6C47\u603B\u5404\u8BFE\u7A0B\u5DF2\u638C\u63E1\u7684\u8BCD\u53E5\uFF0C\u6309\u8BFE\u7A0B\u3001\u7AE0\u8282\u4E0E\u5206\u7EC4\u7B5B\u9009\u67E5\u770B\u3002",
  descriptionI18n: {
    "zh-CN": "\u6C47\u603B\u5404\u8BFE\u7A0B\u5DF2\u638C\u63E1\u7684\u8BCD\u53E5\uFF0C\u6309\u8BFE\u7A0B\u3001\u7AE0\u8282\u4E0E\u5206\u7EC4\u7B5B\u9009\u67E5\u770B\u3002",
    "zh-TW": "\u5F59\u7E3D\u5404\u8AB2\u7A0B\u5DF2\u638C\u63E1\u7684\u8A5E\u53E5\uFF0C\u6309\u8AB2\u7A0B\u3001\u7AE0\u7BC0\u8207\u5206\u7D44\u7BE9\u9078\u6AA2\u8996\u3002",
    en: "Review mastered words and phrases across courses, filtered by course, chapter and group."
  },
  icon: "\u{1F3C6}",
  downloads: 1800,
  rating: 4.7,
  ratingCount: 12,
  publishedAt: "2026-12-17",
  lastUpdated: "2026-12-17",
  categories: ["dashboard", "learning"],
  enabled: true,
  entry: "src/index.tsx"
};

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
function applyVoiceSettings(utterance, lang) {
  utterance.lang = lang;
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  const s = loadSpeechSettings();
  utterance.rate = clamp(s.rate, 0.5, 1.6);
  utterance.pitch = clamp(s.pitch, 0.5, 1.6);
}
var active = null;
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
function speakOnce(text, lang) {
  if (!speechSupported || !text) return;
  const finalText = lang === "zh-HK" ? toHkText(text) : text;
  stopAllSpeech();
  window.setTimeout(() => {
    const utterance = new SpeechSynthesisUtterance(finalText);
    applyVoiceSettings(utterance, lang);
    window.speechSynthesis.speak(utterance);
  }, 50);
}
if (speechSupported) {
  void loadVoices();
}

// plugins/learning-results/src/LearningResultsPage.tsx
var UNKNOWN_CHAPTER = "__unknown__";
var UNGROUPED = "__ungrouped__";
var DEFAULT_COURSE = "EnglishWord";
function FilterChip({
  active: active2,
  onClick,
  children
}) {
  const base = {
    padding: "5px 12px",
    borderRadius: 999,
    border: "1px solid #d0d0d0",
    background: "#fff",
    color: "#555",
    fontSize: 13,
    cursor: "pointer"
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      onClick,
      style: active2 ? { ...base, background: "#ff4d4f", borderColor: "#ff4d4f", color: "#fff" } : base
    },
    children
  );
}
async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
function toWords(map) {
  const result = [];
  Object.entries(map).forEach(([key, entry]) => {
    if (entry.status !== "mastered") return;
    const [group = "", fromKey = ""] = key.split("|");
    const en = entry.en || fromKey;
    if (!en) return;
    result.push({
      key,
      en,
      ...entry.zh ? { zh: entry.zh } : {},
      chapter: entry.chapter || "",
      group,
      course: entry.course || DEFAULT_COURSE
    });
  });
  return result;
}
function LearningResultsPage({ progressApi, contentApi, t }) {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [shortsGroups, setShortsGroups] = useState({});
  const lookupDone = useRef(false);
  useEffect(() => {
    let cancelled = false;
    void progressApi.readProgress().then((map) => {
      if (cancelled) return;
      setWords(toWords(map));
      setLoading(false);
    }).catch(() => {
      if (cancelled) return;
      setLoadFailed(true);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [progressApi]);
  useEffect(() => {
    if (loading || lookupDone.current) return;
    lookupDone.current = true;
    let cancelled = false;
    if (words.some((word) => !word.zh)) {
      void (async () => {
        try {
          const index = await fetchJson(contentApi.assetUrl("EnglishWord", "data.json"));
          const zhByEn = /* @__PURE__ */ new Map();
          await Promise.all(
            (index?.chapters ?? []).map(async (chapter) => {
              if (!chapter.contentLink) return;
              try {
                const items = await fetchJson(
                  contentApi.chapterUrl("EnglishWord", chapter.contentLink)
                );
                (Array.isArray(items) ? items : []).forEach((item) => {
                  if (item?.en && item?.name) zhByEn.set(item.en, item.name);
                });
              } catch {
              }
            })
          );
          if (!cancelled && zhByEn.size > 0) {
            setWords(
              (previous) => previous.map(
                (word) => word.zh ? word : { ...word, zh: zhByEn.get(word.en) ?? "" }
              )
            );
          }
        } catch {
        }
      })();
    }
    void (async () => {
      try {
        const data = await fetchJson(contentApi.assetUrl("EnglishShorts", "data.json"));
        const names = {};
        (Array.isArray(data?.groups) ? data.groups : []).forEach((group) => {
          if (group?.id && group?.name) names[group.id] = group.name;
        });
        if (!cancelled) setShortsGroups(names);
      } catch {
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [contentApi, loading, words]);
  const allCourses = useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    words.forEach((word) => set.add(word.course || DEFAULT_COURSE));
    return Array.from(set);
  }, [words]);
  const courseFilteredWords = useMemo(
    () => selectedCourse ? words.filter((w) => (w.course || DEFAULT_COURSE) === selectedCourse) : words,
    [selectedCourse, words]
  );
  const allChapters = useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    courseFilteredWords.forEach((word) => set.add(word.chapter || UNKNOWN_CHAPTER));
    return Array.from(set);
  }, [courseFilteredWords]);
  const chapterCounts = useMemo(() => {
    const counts = /* @__PURE__ */ new Map();
    courseFilteredWords.forEach((word) => {
      const chapter = word.chapter || UNKNOWN_CHAPTER;
      counts.set(chapter, (counts.get(chapter) || 0) + 1);
    });
    return counts;
  }, [courseFilteredWords]);
  useEffect(() => {
    setSelectedChapter(null);
    setSelectedGroup(null);
  }, [selectedCourse]);
  const chapterFilteredWords = useMemo(
    () => selectedChapter ? courseFilteredWords.filter((w) => (w.chapter || UNKNOWN_CHAPTER) === selectedChapter) : courseFilteredWords,
    [courseFilteredWords, selectedChapter]
  );
  const allGroups = useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    chapterFilteredWords.forEach((word) => set.add(word.group || UNGROUPED));
    return Array.from(set);
  }, [chapterFilteredWords]);
  const groupCounts = useMemo(() => {
    const counts = /* @__PURE__ */ new Map();
    chapterFilteredWords.forEach((word) => {
      const group = word.group || UNGROUPED;
      counts.set(group, (counts.get(group) || 0) + 1);
    });
    return counts;
  }, [chapterFilteredWords]);
  const filteredWords = useMemo(
    () => selectedGroup ? chapterFilteredWords.filter((w) => (w.group || UNGROUPED) === selectedGroup) : chapterFilteredWords,
    [chapterFilteredWords, selectedGroup]
  );
  const courseLabel = useCallback(
    (course) => {
      if (course === "EnglishWord") return t("learningresults.courseEnglishWord");
      if (course === "BasicEnglish300") return t("learningresults.courseBasicEnglish300");
      if (course === "EnglishShorts") return t("learningresults.courseEnglishShorts");
      return course;
    },
    [t]
  );
  const chapterLabel = useCallback(
    (chapter) => chapter === UNKNOWN_CHAPTER ? t("learningresults.unsyncedChapter") : chapter,
    [t]
  );
  const groupLabel = useCallback(
    (group) => {
      if (group === UNGROUPED) return t("learningresults.ungrouped");
      return shortsGroups[group] || group;
    },
    [shortsGroups, t]
  );
  const handleCardClick = useCallback((word) => {
    const query = word.en.trim();
    if (!query) return;
    window.open(
      `https://www.bing.com/images/search?q=${encodeURIComponent(query)}&form=HDRSC2&first=1`,
      "_blank",
      "noopener,noreferrer"
    );
    speakOnce(query, "en-US");
  }, []);
  const groupedWords = useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    filteredWords.forEach((word) => {
      const label = [word.chapter ? chapterLabel(word.chapter) : "", word.group ? groupLabel(word.group) : ""].filter(Boolean).join(" \xB7 ") || t("learningresults.ungrouped");
      const list = map.get(label);
      if (list) list.push(word);
      else map.set(label, [word]);
    });
    return [...map.entries()];
  }, [chapterLabel, filteredWords, groupLabel, t]);
  const renderGrid = (list) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
        gap: 10
      }
    },
    list.map((word) => {
      const context = [
        word.chapter ? chapterLabel(word.chapter) : "",
        word.group ? groupLabel(word.group) : ""
      ].filter(Boolean).join(" \xB7 ");
      const isSentence = (word.course || DEFAULT_COURSE) !== "EnglishWord";
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          key: word.key,
          onClick: () => handleCardClick(word),
          title: t("learningresults.cardClickHint"),
          style: {
            border: "1px solid #e8e8e8",
            borderRadius: 8,
            padding: "10px 8px",
            textAlign: "center",
            background: "#fafafa",
            cursor: "pointer"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            style: {
              fontSize: isSentence ? 14 : 16,
              fontWeight: 600,
              color: "#333",
              lineHeight: 1.3
            }
          },
          word.en
        ),
        word.zh ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 11, color: "#999", marginTop: 2 } }, word.zh) : null,
        context ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 10, color: "#bbb", marginTop: 2 } }, context) : null
      );
    })
  );
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 960, margin: "0 auto", padding: "8px 0 32px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", marginBottom: 24 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", { style: { marginBottom: 4, color: "#333" } }, t("learningresults.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#888", fontSize: 14, margin: 0 } }, t("learningresults.description"))), loadFailed && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        marginBottom: 16,
        padding: "8px 12px",
        border: "1px solid #ffe58f",
        background: "#fffbe6",
        color: "#8c6d1f",
        fontSize: 13,
        borderRadius: 6
      }
    },
    t("learningresults.loadFailed")
  ), loading ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 60, color: "#999" } }, t("learningresults.loading")) : words.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 48, color: "#999" } }, t("learningresults.empty")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 16, color: "#555", fontSize: 15 } }, t("learningresults.masteredLabel"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { style: { color: "#ff4d4f", fontSize: 20, margin: "0 4px" } }, words.length)), allCourses.length > 1 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(FilterChip, { active: selectedCourse === null, onClick: () => setSelectedCourse(null) }, t("learningresults.filterAll"), " ", /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.7 } }, "(", words.length, ")")), allCourses.map((course) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    FilterChip,
    {
      key: course,
      active: selectedCourse === course,
      onClick: () => setSelectedCourse((prev) => prev === course ? null : course)
    },
    courseLabel(course),
    " ",
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.7 } }, "(", words.filter((w) => (w.course || DEFAULT_COURSE) === course).length, ")")
  ))), !(allChapters.length === 1 && allChapters[0] === UNKNOWN_CHAPTER) && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(FilterChip, { active: selectedChapter === null, onClick: () => setSelectedChapter(null) }, t("learningresults.filterAll"), " ", /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.7 } }, "(", courseFilteredWords.length, ")")), allChapters.map((chapter) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    FilterChip,
    {
      key: chapter,
      active: selectedChapter === chapter,
      onClick: () => setSelectedChapter((prev) => prev === chapter ? null : chapter)
    },
    chapterLabel(chapter),
    " ",
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.7 } }, "(", chapterCounts.get(chapter) || 0, ")")
  ))), allGroups.length > 1 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(FilterChip, { active: selectedGroup === null, onClick: () => setSelectedGroup(null) }, t("learningresults.filterAll"), " ", /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.7 } }, "(", chapterFilteredWords.length, ")")), allGroups.map((group) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    FilterChip,
    {
      key: group,
      active: selectedGroup === group,
      onClick: () => setSelectedGroup((prev) => prev === group ? null : group)
    },
    groupLabel(group),
    " ",
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.7 } }, "(", groupCounts.get(group) || 0, ")")
  ))), filteredWords.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 40, color: "#999" } }, t("learningresults.noMatch")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gap: 12 } }, groupedWords.map(([label, list]) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: label }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 14, fontWeight: 500, color: "#555", marginBottom: 8 } }, label, " ", /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.6 } }, "(", list.length, ")")), renderGrid(list))))));
}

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

// plugins/learning-results/src/i18n.ts
var messages = {
  "zh-CN": {
    "learningresults.title": "\u5B66\u4E60\u6210\u679C",
    "learningresults.description": "\u67E5\u770B\u5DF2\u638C\u63E1\u7684\u8BCD\u53E5\u4E0E\u5404\u6A21\u5757\u7684\u5B66\u4E60\u8FDB\u5EA6",
    "learningresults.loading": "\u6B63\u5728\u8BFB\u53D6\u5B66\u4E60\u8FDB\u5EA6\u2026",
    "learningresults.empty": "\u8FD8\u6CA1\u6709\u5DF2\u638C\u63E1\u7684\u8BCD\u53E5",
    "learningresults.noMatch": "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u8BCD\u53E5",
    "learningresults.masteredLabel": "\u5DF2\u638C\u63E1",
    "learningresults.filterAll": "\u5168\u90E8",
    "learningresults.ungrouped": "\u672A\u5206\u7EC4",
    "learningresults.unsyncedChapter": "\u672A\u540C\u6B65\u7AE0\u8282",
    "learningresults.loadFailed": "\u90E8\u5206\u8FDB\u5EA6\u8BFB\u53D6\u5931\u8D25\uFF0C\u4EC5\u663E\u793A\u672C\u673A\u5DF2\u7F13\u5B58\u7684\u5185\u5BB9",
    "learningresults.cardClickHint": "\u70B9\u51FB\u6717\u8BFB\u5E76\u67E5\u770B\u56FE\u7247",
    "learningresults.loginRequired": "\u767B\u5F55\u540E\u67E5\u770B\u4E2A\u4EBA\u5B66\u4E60\u6210\u679C",
    "learningresults.courseEnglishWord": "\u82F1\u6587\u5355\u8BCD",
    "learningresults.courseBasicEnglish300": "\u57FA\u7840300\u53E5",
    "learningresults.courseEnglishShorts": "\u82F1\u6587\u77ED\u53E5",
    "dashboard.menu.results.title": "\u5B66\u4E60\u6210\u679C",
    "dashboard.menu.results.desc": "\u67E5\u770B\u5DF2\u638C\u63E1\u7684\u8BCD\u53E5\u4E0E\u5B66\u4E60\u8FDB\u5EA6"
  },
  "zh-TW": {
    "learningresults.title": "\u5B78\u7FD2\u6210\u679C",
    "learningresults.description": "\u67E5\u770B\u5DF2\u638C\u63E1\u7684\u8A5E\u53E5\u8207\u5404\u6A21\u7D44\u7684\u5B78\u7FD2\u9032\u5EA6",
    "learningresults.loading": "\u6B63\u5728\u8B80\u53D6\u5B78\u7FD2\u9032\u5EA6\u2026",
    "learningresults.empty": "\u9084\u6C92\u6709\u5DF2\u638C\u63E1\u7684\u8A5E\u53E5",
    "learningresults.noMatch": "\u6C92\u6709\u7B26\u5408\u689D\u4EF6\u7684\u8A5E\u53E5",
    "learningresults.masteredLabel": "\u5DF2\u638C\u63E1",
    "learningresults.filterAll": "\u5168\u90E8",
    "learningresults.ungrouped": "\u672A\u5206\u7D44",
    "learningresults.unsyncedChapter": "\u672A\u540C\u6B65\u7AE0\u7BC0",
    "learningresults.loadFailed": "\u90E8\u5206\u9032\u5EA6\u8B80\u53D6\u5931\u6557\uFF0C\u50C5\u986F\u793A\u672C\u6A5F\u5DF2\u5FEB\u53D6\u7684\u5167\u5BB9",
    "learningresults.cardClickHint": "\u9EDE\u64CA\u6717\u8B80\u4E26\u67E5\u770B\u5716\u7247",
    "learningresults.loginRequired": "\u767B\u5165\u5F8C\u67E5\u770B\u500B\u4EBA\u5B78\u7FD2\u6210\u679C",
    "learningresults.courseEnglishWord": "\u82F1\u6587\u55AE\u5B57",
    "learningresults.courseBasicEnglish300": "\u57FA\u790E300\u53E5",
    "learningresults.courseEnglishShorts": "\u82F1\u6587\u77ED\u53E5",
    "dashboard.menu.results.title": "\u5B78\u7FD2\u6210\u679C",
    "dashboard.menu.results.desc": "\u67E5\u770B\u5DF2\u638C\u63E1\u7684\u8A5E\u53E5\u8207\u5B78\u7FD2\u9032\u5EA6"
  },
  en: {
    "learningresults.title": "Learning Results",
    "learningresults.description": "Review mastered words and your learning progress",
    "learningresults.loading": "Loading learning progress\u2026",
    "learningresults.empty": "No mastered words or phrases yet",
    "learningresults.noMatch": "No matching words or phrases",
    "learningresults.masteredLabel": "Mastered",
    "learningresults.filterAll": "All",
    "learningresults.ungrouped": "Ungrouped",
    "learningresults.unsyncedChapter": "Unsynced chapter",
    "learningresults.loadFailed": "Some progress could not be loaded; showing locally cached items only",
    "learningresults.cardClickHint": "Click to pronounce and view images",
    "learningresults.loginRequired": "Sign in to see your learning results",
    "learningresults.courseEnglishWord": "Word Bank",
    "learningresults.courseBasicEnglish300": "300 Basic Sentences",
    "learningresults.courseEnglishShorts": "Short Phrases",
    "dashboard.menu.results.title": "Learning Results",
    "dashboard.menu.results.desc": "Review mastered words and learning progress"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/learning-results/src/index.tsx
var ENTRY_ID = "learning-results";
var ROUTE = "/dashboard/learning-results";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dashboardApi = ctx.getApi("dashboard-core");
    const progressApi = ctx.getApi("progress-core");
    const contentApi = ctx.getApi("content-core");
    if (!dashboardApi) throw new Error("learning-results requires the platform dashboard API");
    if (!progressApi) throw new Error("learning-results requires the platform progress API");
    if (!contentApi) throw new Error("learning-results requires the platform content API");
    const t = createT(ctx);
    const title = t("dashboard.menu.results.title");
    dashboardApi.registerDashboard({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: "\u{1F3C6}",
      description: t("dashboard.menu.results.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        LearningResultsPage,
        {
          progressApi,
          contentApi,
          t: createT(routeCtx)
        }
      )
    });
    cleanup = () => dashboardApi.unregisterDashboard(ENTRY_ID);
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
