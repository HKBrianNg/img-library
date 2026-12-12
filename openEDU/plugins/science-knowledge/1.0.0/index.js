// plugins/science-knowledge/manifest.json
var manifest_default = {
  id: "science-knowledge",
  name: "Science Knowledge Base",
  nameI18n: {
    "zh-CN": "\u79D1\u5B66\u77E5\u8BC6\u5E93",
    "zh-TW": "\u79D1\u5B78\u77E5\u8B58\u5EAB",
    en: "Science Knowledge Base"
  },
  version: "1.0.0",
  entitlement: "science",
  publisher: "OpenEDU Labs",
  description: "\u79D1\u5B66\u77E5\u8BC6\u5E93\uFF1A\u6309\u4E3B\u9898\u6D4F\u89C8\u56FE\u6587\u77E5\u8BC6\uFF0C\u652F\u6301\u70B9\u8BFB\u6717\u8BFB\u4E0E\u7CA4\u8BED\u5207\u6362\u3002",
  descriptionI18n: {
    "zh-CN": "\u79D1\u5B66\u77E5\u8BC6\u5E93\uFF1A\u6309\u4E3B\u9898\u6D4F\u89C8\u56FE\u6587\u77E5\u8BC6\uFF0C\u652F\u6301\u70B9\u8BFB\u6717\u8BFB\u4E0E\u7CA4\u8BED\u5207\u6362\u3002",
    "zh-TW": "\u79D1\u5B78\u77E5\u8B58\u5EAB\uFF1A\u6309\u4E3B\u984C\u700F\u89BD\u5716\u6587\u77E5\u8B58\uFF0C\u652F\u63F4\u9EDE\u8B80\u6717\u8B80\u8207\u7CB5\u8A9E\u5207\u63DB\u3002",
    en: "Browse illustrated knowledge by topic with tap-to-read audio and Cantonese switching."
  },
  icon: "\u{1F4DA}",
  downloads: 5800,
  rating: 4.8,
  ratingCount: 38,
  publishedAt: "2026-12-09",
  lastUpdated: "2026-12-10",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/KnowledgeBase/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/KnowledgeBase/content",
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
var KNOWLEDGE_COURSE_ID = "KnowledgeBase";
var THEME_BY_SLUG = {
  math: { icon: "\u{1F522}", color: "#4c6ef5", soft: "#e7ecff" },
  physics: { icon: "\u{1F9F2}", color: "#3a86ff", soft: "#dceaff" },
  chemistry: { icon: "\u2697\uFE0F", color: "#7048e8", soft: "#ece7ff" },
  astronomy: { icon: "\u{1F52D}", color: "#7b6cf6", soft: "#e9e6ff" },
  earth: { icon: "\u{1F30D}", color: "#2a9d8f", soft: "#ddf3ef" },
  life: { icon: "\u{1F9EC}", color: "#0ca678", soft: "#dcf5ec" },
  animals: { icon: "\u{1F43E}", color: "#f4a261", soft: "#fff0dc" },
  plants: { icon: "\u{1F331}", color: "#43aa8b", soft: "#dff5ec" },
  "prehistoric-life": { icon: "\u{1F995}", color: "#8d6748", soft: "#f0e4d4" },
  medicine: { icon: "\u{1FA7A}", color: "#e63946", soft: "#ffe0e3" },
  ocean: { icon: "\u{1F30A}", color: "#1098ad", soft: "#d9f2f7" },
  "brain-and-mind": { icon: "\u{1F9E0}", color: "#ef5da8", soft: "#ffe3f1" },
  "energy-and-environment": { icon: "\u267B\uFE0F", color: "#2f9e44", soft: "#dff5e3" },
  "architecture-and-transport": { icon: "\u{1F3D7}\uFE0F", color: "#f76707", soft: "#ffe8d6" },
  "aviation-and-spaceflight": { icon: "\u{1F680}", color: "#5c7cfa", soft: "#dbe4ff" },
  culture: { icon: "\u{1F3EE}", color: "#ff9f1c", soft: "#fff2d9" }
};
var FALLBACK_THEMES = [
  { icon: "\u{1F4D8}", color: "#4c6ef5", soft: "#e7ecff" },
  { icon: "\u{1F52D}", color: "#7048e8", soft: "#ece7ff" },
  { icon: "\u{1F388}", color: "#f06595", soft: "#ffe5ee" },
  { icon: "\u{1F9E9}", color: "#0ca678", soft: "#dcf5ec" },
  { icon: "\u{1F3A8}", color: "#f76707", soft: "#ffe8d6" },
  { icon: "\u{1FA81}", color: "#1098ad", soft: "#d9f2f7" }
];
function chapterTheme(contentLink, index) {
  const slug = contentLink.replace(/\.json$/i, "");
  return THEME_BY_SLUG[slug] ?? FALLBACK_THEMES[index % FALLBACK_THEMES.length];
}

// plugins/science-knowledge/src/itemIcons.ts
var ICON_BY_TITLE = {
  // ── 数学 ──────────────────────────────────────────────
  \u8F66\u8F6E\u4E3A\u4EC0\u4E48\u662F\u5706\u7684: "\u{1F6B2}",
  \u8702\u5DE2\u4E3A\u4EC0\u4E48\u662F\u516D\u8FB9\u5F62\u7684: "\u{1F41D}",
  \u4E95\u76D6\u4E3A\u4EC0\u4E48\u662F\u5706\u7684: "\u{1F6A7}",
  "\u6570\u5B57 0 \u662F\u600E\u4E48\u6765\u7684": "0\uFE0F\u20E3",
  \u6211\u4EEC\u4E3A\u4EC0\u4E48\u7528\u5341\u6839\u624B\u6307\u5934\u6570\u6570: "\u270B",
  "\u65F6\u949F\u4E0A\u4E3A\u4EC0\u4E48\u662F 12 \u4E2A\u6570": "\u{1F550}",
  \u91D1\u5B57\u5854\u4E3A\u4EC0\u4E48\u662F\u4E09\u89D2\u5F62\u7684: "\u{1F53A}",
  \u6865\u4E0A\u4E3A\u4EC0\u4E48\u6709\u90A3\u4E48\u591A\u4E09\u89D2\u5F62: "\u{1F309}",
  "\u4E00\u5E74\u4E3A\u4EC0\u4E48\u6709 12 \u4E2A\u6708": "\u{1F5D3}\uFE0F",
  \u5207\u86CB\u7CD5\u4E3A\u4EC0\u4E48\u8981\u5148\u5206\u6210\u51E0\u7B49\u4EFD: "\u{1F370}",
  \u4E03\u5DE7\u677F\u4E3A\u4EC0\u4E48\u80FD\u62FC\u51FA\u90A3\u4E48\u591A\u5F62\u72B6: "\u{1F537}",
  \u91CF\u4E1C\u897F\u4E3A\u4EC0\u4E48\u8981\u7528\u5C3A\u5B50: "\u{1F4CF}",
  // ── 物理 ──────────────────────────────────────────────
  \u5F71\u5B50\u662F\u600E\u4E48\u6765\u7684: "\u{1F311}",
  \u955C\u5B50\u91CC\u7684\u6211\u4E3A\u4EC0\u4E48\u662F\u53CD\u7684: "\u{1FA9E}",
  \u8239\u4E3A\u4EC0\u4E48\u80FD\u6D6E\u5728\u6C34\u9762\u4E0A: "\u{1F6A2}",
  \u70ED\u6C14\u7403\u4E3A\u4EC0\u4E48\u4F1A\u98DE\u4E0A\u5929: "\u{1F388}",
  \u51AC\u5929\u7A97\u6237\u4E0A\u4E3A\u4EC0\u4E48\u4F1A\u7ED3\u51B0\u82B1: "\u2744\uFE0F",
  \u7B77\u5B50\u653E\u8FDB\u6C34\u91CC\u4E3A\u4EC0\u4E48\u50CF\u6298\u65AD\u4E86: "\u{1F962}",
  \u6C34\u70E7\u5F00\u65F6\u4E3A\u4EC0\u4E48\u4F1A\u5192\u6C14\u6CE1: "\u2668\uFE0F",
  \u6C14\u7403\u4E3A\u4EC0\u4E48\u80FD\u98D8\u5728\u5929\u82B1\u677F\u4E0A: "\u{1FA81}",
  \u58F0\u97F3\u662F\u600E\u4E48\u4F20\u5230\u8033\u6735\u91CC\u7684: "\u{1F50A}",
  \u78C1\u94C1\u4E3A\u4EC0\u4E48\u80FD\u5438\u4F4F\u94C1: "\u{1F9F2}",
  \u51AC\u5929\u8131\u6BDB\u8863\u4E3A\u4EC0\u4E48\u4F1A\u6709\u706B\u82B1: "\u26A1",
  \u4E0B\u96EA\u540E\u4E3A\u4EC0\u4E48\u7279\u522B\u5B89\u9759: "\u{1F92B}",
  // ── 化学 ──────────────────────────────────────────────
  \u82F9\u679C\u5207\u5F00\u540E\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u8272: "\u{1F34E}",
  \u94C1\u4E3A\u4EC0\u4E48\u4F1A\u751F\u9508: "\u{1F529}",
  \u9762\u5305\u4E3A\u4EC0\u4E48\u4F1A\u6709\u5C0F\u5B54: "\u{1F35E}",
  \u725B\u5976\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u6210\u9178\u5976: "\u{1F95B}",
  \u80A5\u7682\u4E3A\u4EC0\u4E48\u80FD\u6D17\u6389\u6CB9: "\u{1F9FC}",
  \u8721\u70DB\u70E7\u7740\u70E7\u7740\u53BB\u54EA\u4E86: "\u{1F56F}\uFE0F",
  \u6C7D\u6C34\u91CC\u7684\u6C14\u6CE1\u662F\u4EC0\u4E48: "\u{1F964}",
  \u7CD6\u653E\u8FDB\u6C34\u91CC\u4E3A\u4EC0\u4E48\u4E0D\u89C1\u4E86: "\u{1F36C}",
  \u7C73\u996D\u4E3A\u4EC0\u4E48\u8981\u52A0\u6C34\u716E: "\u{1F35A}",
  \u9E21\u86CB\u716E\u719F\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u786C: "\u{1F95A}",
  \u8584\u8377\u7CD6\u653E\u8FDB\u53EF\u4E50\u4E3A\u4EC0\u4E48\u4F1A\u55B7\u51FA\u6765: "\u{1F9EA}",
  \u5207\u6D0B\u8471\u4E3A\u4EC0\u4E48\u4F1A\u6D41\u6CEA: "\u{1F9C5}",
  // ── 天文 ──────────────────────────────────────────────
  \u661F\u661F\u4E3A\u4EC0\u4E48\u4F1A\u4E00\u95EA\u4E00\u95EA: "\u2B50",
  \u592A\u9633\u4E3A\u4EC0\u4E48\u603B\u4E5F\u70E7\u4E0D\u5B8C: "\u2600\uFE0F",
  \u6D41\u661F\u662F\u600E\u4E48\u56DE\u4E8B: "\u{1F320}",
  \u9ED1\u6D1E\u5230\u5E95\u662F\u4EC0\u4E48: "\u{1F573}\uFE0F",
  \u5730\u7403\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u6389\u4E0B\u53BB: "\u{1F30D}",
  \u6211\u4EEC\u4E3A\u4EC0\u4E48\u53EA\u770B\u5230\u6708\u4EAE\u7684\u4E00\u9762: "\u{1F319}",
  \u571F\u661F\u4E3A\u4EC0\u4E48\u6709\u4E00\u5708\u5149\u73AF: "\u{1FA90}",
  \u5F57\u661F\u4E3A\u4EC0\u4E48\u62D6\u7740\u957F\u5C3E\u5DF4: "\u2604\uFE0F",
  \u706B\u661F\u4E3A\u4EC0\u4E48\u662F\u7EA2\u8272\u7684: "\u{1F534}",
  \u94F6\u6CB3\u662F\u4E00\u6761\u6CB3\u5417: "\u{1F30A}",
  \u767D\u5929\u661F\u661F\u5230\u54EA\u91CC\u53BB\u4E86: "\u{1F31E}",
  \u4E3A\u4EC0\u4E48\u4F1A\u6709\u6625\u590F\u79CB\u51AC: "\u{1F342}",
  // ── 地球 ──────────────────────────────────────────────
  \u5929\u7A7A\u4E3A\u4EC0\u4E48\u662F\u84DD\u8272\u7684: "\u{1F324}\uFE0F",
  \u4E91\u662F\u600E\u4E48\u5F62\u6210\u7684: "\u2601\uFE0F",
  \u4E3A\u4EC0\u4E48\u4F1A\u6253\u96F7\u548C\u95EA\u7535: "\u26C8\uFE0F",
  \u96EA\u662F\u4ECE\u54EA\u91CC\u6765\u7684: "\u{1F328}\uFE0F",
  \u98CE\u662F\u600E\u4E48\u6765\u7684: "\u{1F4A8}",
  \u5730\u9707\u662F\u600E\u4E48\u53D1\u751F\u7684: "\u{1F3DA}\uFE0F",
  \u706B\u5C71\u4E3A\u4EC0\u4E48\u4F1A\u55B7\u53D1: "\u{1F30B}",
  \u6CB3\u6D41\u662F\u4ECE\u54EA\u91CC\u5F00\u59CB\u7684: "\u{1F3DE}\uFE0F",
  \u5C71\u662F\u600E\u4E48\u957F\u51FA\u6765\u7684: "\u26F0\uFE0F",
  \u5F69\u8679\u662F\u600E\u4E48\u51FA\u73B0\u7684: "\u{1F308}",
  \u5CA9\u77F3\u4E3A\u4EC0\u4E48\u4F1A\u6162\u6162\u53D8\u5C0F: "\u{1FAA8}",
  \u6C99\u6F20\u91CC\u4E3A\u4EC0\u4E48\u767D\u5929\u70ED\u665A\u4E0A\u51B7: "\u{1F3DC}\uFE0F",
  // ── 生命 ──────────────────────────────────────────────
  \u6211\u4EEC\u4E3A\u4EC0\u4E48\u8981\u547C\u5438: "\u{1F32C}\uFE0F",
  \u4EBA\u4E3A\u4EC0\u4E48\u8981\u7761\u89C9: "\u{1F634}",
  \u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u957F\u5927: "\u{1F9D2}",
  \u4E3A\u4EC0\u4E48\u6BCF\u4E2A\u4EBA\u7684\u6307\u7EB9\u90FD\u4E0D\u4E00\u6837: "\u{1F446}",
  \u5934\u53D1\u4E3A\u4EC0\u4E48\u4F1A\u4E00\u76F4\u957F: "\u{1F487}",
  \u6211\u4EEC\u4E3A\u4EC0\u4E48\u4F1A\u89C9\u5F97\u997F: "\u{1F37D}\uFE0F",
  \u8840\u6DB2\u4E3A\u4EC0\u4E48\u662F\u7EA2\u8272\u7684: "\u{1FA78}",
  \u6211\u4EEC\u7684\u8EAB\u4F53\u662F\u7531\u4EC0\u4E48\u7EC4\u6210\u7684: "\u{1F52C}",
  \u4E3A\u4EC0\u4E48\u540C\u5375\u53CC\u80DE\u80CE\u90A3\u4E48\u50CF: "\u{1F46F}",
  \u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u6709\u809A\u8110: "\u{1F476}",
  \u6211\u4EEC\u4E3A\u4EC0\u4E48\u8981\u559D\u6C34: "\u{1F4A7}",
  \u4E3A\u4EC0\u4E48\u4F1A\u6253\u55DD: "\u{1F974}",
  // ── 动物 ──────────────────────────────────────────────
  \u5C0F\u767D\u5154\u7684\u773C\u775B\u4E3A\u4EC0\u4E48\u662F\u7EA2\u7684: "\u{1F430}",
  \u5317\u6781\u718A\u4E3A\u4EC0\u4E48\u4E0D\u6015\u51B7: "\u{1F43B}\u200D\u2744\uFE0F",
  \u732B\u4E3A\u4EC0\u4E48\u7231\u5403\u9C7C\u548C\u8001\u9F20: "\u{1F431}",
  \u725B\u4E3A\u4EC0\u4E48\u603B\u5728\u56BC\u4E1C\u897F: "\u{1F42E}",
  \u9A6C\u4E3A\u4EC0\u4E48\u7AD9\u7740\u7761\u89C9: "\u{1F434}",
  \u8783\u87F9\u4E3A\u4EC0\u4E48\u6A2A\u7740\u8D70: "\u{1F980}",
  \u5B54\u96C0\u4E3A\u4EC0\u4E48\u8981\u5F00\u5C4F: "\u{1F99A}",
  \u5927\u96C1\u4E3A\u4EC0\u4E48\u8981\u6392\u961F\u98DE: "\u{1F9A2}",
  \u8424\u706B\u866B\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u5149: "\u2728",
  \u873B\u8713\u4E3A\u4EC0\u4E48\u8981\u70B9\u6C34: "\u{1F4A7}",
  \u9A86\u9A7C\u7684\u9A7C\u5CF0\u91CC\u88C5\u7684\u662F\u4EC0\u4E48: "\u{1F42B}",
  \u53D8\u8272\u9F99\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u8272: "\u{1F98E}",
  // ── 植物 ──────────────────────────────────────────────
  \u542B\u7F9E\u8349\u4E3A\u4EC0\u4E48\u4F1A\u5BB3\u7F9E: "\u{1F33F}",
  \u722C\u5C71\u864E\u4E3A\u4EC0\u4E48\u80FD\u722C\u5899: "\u{1F9D7}",
  \u67AB\u53F6\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u7EA2: "\u{1F341}",
  \u82B1\u513F\u7684\u9999\u5473\u662F\u4ECE\u54EA\u91CC\u6765\u7684: "\u{1F338}",
  \u591C\u6765\u9999\u4E3A\u4EC0\u4E48\u665A\u4E0A\u624D\u9999: "\u{1F31C}",
  \u6930\u6811\u4E3A\u4EC0\u4E48\u591A\u957F\u5728\u6D77\u8FB9: "\u{1F965}",
  \u6811\u7684\u5E74\u8F6E\u662F\u4EC0\u4E48: "\u{1F333}",
  \u8377\u53F6\u4E3A\u4EC0\u4E48\u4E0D\u6CBE\u6C34: "\u{1F343}",
  \u8611\u83C7\u662F\u690D\u7269\u5417: "\u{1F344}",
  \u4ED9\u4EBA\u638C\u4E3A\u4EC0\u4E48\u80FD\u5728\u6C99\u6F20\u91CC\u6D3B: "\u{1F335}",
  \u84B2\u516C\u82F1\u7684\u79CD\u5B50\u4E3A\u4EC0\u4E48\u4F1A\u98DE: "\u{1F33E}",
  \u5411\u65E5\u8475\u4E3A\u4EC0\u4E48\u8DDF\u7740\u592A\u9633\u8F6C: "\u{1F33B}",
  // ── 古生物 ────────────────────────────────────────────
  \u6050\u9F99\u662F\u600E\u4E48\u88AB\u53D1\u73B0\u7684: "\u{1F995}",
  \u6050\u9F99\u4E3A\u4EC0\u4E48\u706D\u7EDD\u4E86: "\u{1F4A5}",
  \u9738\u738B\u9F99\u7684\u7259\u9F7F\u6709\u591A\u5389\u5BB3: "\u{1F996}",
  \u6050\u9F99\u662F\u51B7\u8840\u8FD8\u662F\u6E29\u8840: "\u{1F321}\uFE0F",
  \u5316\u77F3\u662F\u600E\u4E48\u5F62\u6210\u7684: "\u{1F9B4}",
  \u6700\u5927\u7684\u6050\u9F99\u6709\u591A\u5927: "\u{1F3D4}\uFE0F",
  \u7FFC\u9F99\u662F\u6050\u9F99\u5417: "\u{1F985}",
  \u6050\u9F99\u5B9D\u5B9D\u662F\u4ECE\u86CB\u91CC\u5B75\u51FA\u6765\u7684\u5417: "\u{1F423}",
  \u731B\u72B8\u8C61\u4E3A\u4EC0\u4E48\u706D\u7EDD\u4E86: "\u{1F9A3}",
  \u4E09\u53F6\u866B\u662F\u4EC0\u4E48: "\u{1F41B}",
  \u6050\u9F99\u6709\u7FBD\u6BDB\u5417: "\u{1FAB6}",
  \u9E66\u9E49\u87BA\u4E3A\u4EC0\u4E48\u53EB\u6D3B\u5316\u77F3: "\u{1F41A}",
  // ── 医学 ──────────────────────────────────────────────
  \u809A\u5B50\u4E3A\u4EC0\u4E48\u4F1A\u5495\u5495\u53EB: "\u{1F616}",
  \u4F24\u53E3\u4E3A\u4EC0\u4E48\u4F1A\u7ED3\u75C2: "\u{1FA79}",
  \u4EBA\u7684\u9AA8\u5934\u662F\u7A7A\u5FC3\u7684\u5417: "\u{1F9B4}",
  \u4E3A\u4EC0\u4E48\u8981\u5237\u7259: "\u{1FAA5}",
  \u4E3A\u4EC0\u4E48\u8981\u6253\u9884\u9632\u9488: "\u{1F489}",
  \u611F\u5192\u65F6\u4E3A\u4EC0\u4E48\u4F1A\u6D41\u9F3B\u6D95: "\u{1F927}",
  \u4E3A\u4EC0\u4E48\u4F1A\u6253\u55B7\u568F: "\u{1F637}",
  \u8033\u6735\u91CC\u4E3A\u4EC0\u4E48\u4F1A\u6709\u8033\u5C4E: "\u{1F442}",
  \u4E3A\u4EC0\u4E48\u6709\u7684\u4EBA\u4F1A\u6655\u8F66: "\u{1F68C}",
  \u4E3A\u4EC0\u4E48\u8981\u6D17\u624B: "\u{1F9FC}",
  \u4E3A\u4EC0\u4E48\u4F1A\u53D1\u70E7: "\u{1F912}",
  \u4E3A\u4EC0\u4E48\u8981\u591A\u5403\u852C\u83DC: "\u{1F966}",
  // ── 海洋 ──────────────────────────────────────────────
  \u6D77\u6C34\u4E3A\u4EC0\u4E48\u662F\u54B8\u7684: "\u{1F9C2}",
  \u6F6E\u6C34\u4E3A\u4EC0\u4E48\u4F1A\u6DA8\u843D: "\u{1F317}",
  \u6D77\u6D6A\u662F\u600E\u4E48\u6765\u7684: "\u{1F30A}",
  \u73CA\u745A\u662F\u690D\u7269\u5417: "\u{1F420}",
  \u6DF1\u6D77\u91CC\u4E3A\u4EC0\u4E48\u662F\u9ED1\u7684: "\u{1F31A}",
  \u9CB8\u9C7C\u4E3A\u4EC0\u4E48\u4F1A\u55B7\u6C34: "\u{1F433}",
  \u6D77\u8C5A\u4E3A\u4EC0\u4E48\u90A3\u4E48\u806A\u660E: "\u{1F42C}",
  \u9C7C\u4E3A\u4EC0\u4E48\u80FD\u5728\u6C34\u91CC\u547C\u5438: "\u{1F41F}",
  \u6D77\u5E95\u6709\u6CA1\u6709\u5C71: "\u{1F5FB}",
  \u6D77\u6C34\u4E3A\u4EC0\u4E48\u770B\u8D77\u6765\u662F\u84DD\u7684: "\u{1F499}",
  \u6D77\u661F\u65AD\u4E86\u624B\u81C2\u8FD8\u80FD\u957F\u51FA\u6765\u5417: "\u2B50",
  \u6700\u6DF1\u7684\u6D77\u6709\u591A\u6DF1: "\u{1F93F}",
  // ── 大脑与认知 ────────────────────────────────────────
  \u4E3A\u4EC0\u4E48\u4F1A\u505A\u68A6: "\u{1F4AD}",
  \u4E3A\u4EC0\u4E48\u6211\u4EEC\u4F1A\u5FD8\u8BB0\u4E8B\u60C5: "\u{1F937}",
  \u4E3A\u4EC0\u4E48\u8981\u590D\u4E60\u624D\u8BB0\u5F97\u4F4F: "\u{1F501}",
  \u4E3A\u4EC0\u4E48\u4F1A\u6253\u54C8\u6B20: "\u{1F971}",
  \u4E3A\u4EC0\u4E48\u4E00\u542C\u97F3\u4E50\u5C31\u60F3\u52A8: "\u{1F3B5}",
  \u5927\u8111\u662F\u600E\u4E48\u8BB0\u4F4F\u4E8B\u60C5\u7684: "\u{1F9E9}",
  \u4E3A\u4EC0\u4E48\u6709\u4EBA\u662F\u5DE6\u6487\u5B50: "\u270D\uFE0F",
  \u4E3A\u4EC0\u4E48\u4F1A\u5BB3\u7F9E: "\u{1F633}",
  \u4E3A\u4EC0\u4E48\u770B\u5230\u597D\u5403\u7684\u4F1A\u6D41\u53E3\u6C34: "\u{1F924}",
  \u4E3A\u4EC0\u4E48\u6253\u54C8\u6B20\u4F1A\u4F20\u67D3: "\u{1F9A0}",
  \u4E3A\u4EC0\u4E48\u5C0F\u5B69\u5B66\u8BED\u8A00\u66F4\u5FEB: "\u{1F5E3}\uFE0F",
  \u4E3A\u4EC0\u4E48\u5BB3\u6015\u65F6\u5FC3\u8DF3\u4F1A\u52A0\u5FEB: "\u{1F628}",
  // ── 能源与环境 ────────────────────────────────────────
  \u7535\u662F\u4ECE\u54EA\u91CC\u6765\u7684: "\u{1F50C}",
  \u4E3A\u4EC0\u4E48\u8981\u8282\u7EA6\u7528\u7535: "\u{1F4A1}",
  \u592A\u9633\u80FD\u662F\u600E\u4E48\u53D1\u7535\u7684: "\u2600\uFE0F",
  \u98CE\u8F66\u4E3A\u4EC0\u4E48\u80FD\u53D1\u7535: "\u{1F300}",
  \u4E3A\u4EC0\u4E48\u8981\u5783\u573E\u5206\u7C7B: "\u267B\uFE0F",
  \u5851\u6599\u888B\u4E3A\u4EC0\u4E48\u4E0D\u597D: "\u{1F6CD}\uFE0F",
  \u4E3A\u4EC0\u4E48\u5357\u6781\u7684\u51B0\u5728\u878D\u5316: "\u{1F9CA}",
  \u4E3A\u4EC0\u4E48\u8981\u79CD\u6811: "\u{1F332}",
  \u6C7D\u8F66\u5C3E\u6C14\u4E3A\u4EC0\u4E48\u6709\u5BB3: "\u{1F697}",
  \u6C34\u575D\u662F\u600E\u4E48\u53D1\u7535\u7684: "\u{1F6B0}",
  \u4E3A\u4EC0\u4E48\u5730\u7403\u4F1A\u53D8\u6696: "\u{1F975}",
  \u7535\u6C60\u4E3A\u4EC0\u4E48\u8981\u56DE\u6536: "\u{1F50B}",
  // ── 建筑与交通 ────────────────────────────────────────
  \u623F\u5B50\u4E3A\u4EC0\u4E48\u80FD\u7ACB\u4F4F\u4E0D\u5012: "\u{1F3E0}",
  \u6865\u4E3A\u4EC0\u4E48\u80FD\u8DE8\u8FC7\u6CB3: "\u{1F309}",
  \u4E3A\u4EC0\u4E48\u9AD8\u697C\u8981\u6253\u5730\u57FA: "\u{1F3E2}",
  \u96A7\u9053\u662F\u600E\u4E48\u6316\u51FA\u6765\u7684: "\u26CF\uFE0F",
  \u98DE\u673A\u4E3A\u4EC0\u4E48\u80FD\u98DE\u4E0A\u5929: "\u2708\uFE0F",
  \u9AD8\u94C1\u4E3A\u4EC0\u4E48\u8DD1\u5F97\u90A3\u4E48\u5FEB: "\u{1F684}",
  \u5730\u94C1\u4E3A\u4EC0\u4E48\u5728\u5730\u4E0B\u8DD1: "\u{1F687}",
  \u81EA\u884C\u8F66\u9A91\u8D77\u6765\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u5012: "\u{1F6B2}",
  \u7535\u68AF\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u6389\u4E0B\u6765: "\u{1F6D7}",
  \u91D1\u5B57\u5854\u662F\u600E\u4E48\u5EFA\u8D77\u6765\u7684: "\u{1F9F1}",
  \u4E3A\u4EC0\u4E48\u9A6C\u8DEF\u8981\u6709\u7EA2\u7EFF\u706F: "\u{1F6A6}",
  \u6C7D\u8F66\u8F6E\u80CE\u4E0A\u4E3A\u4EC0\u4E48\u6709\u82B1\u7EB9: "\u2B55",
  // ── 航空与航天 ────────────────────────────────────────
  \u706B\u7BAD\u662F\u600E\u4E48\u98DE\u4E0A\u5929\u7684: "\u{1F680}",
  \u5B87\u822A\u5458\u5728\u592A\u7A7A\u600E\u4E48\u7761\u89C9: "\u{1F6CF}\uFE0F",
  \u5B87\u822A\u5458\u5728\u592A\u7A7A\u600E\u4E48\u559D\u6C34: "\u{1F9C3}",
  \u592A\u7A7A\u91CC\u80FD\u542C\u5230\u58F0\u97F3\u5417: "\u{1F507}",
  \u4E3A\u4EC0\u4E48\u5B87\u822A\u5458\u8981\u7A7F\u5B87\u822A\u670D: "\u{1F468}\u200D\u{1F680}",
  \u7A7A\u95F4\u7AD9\u662F\u4EC0\u4E48: "\u{1F6F0}\uFE0F",
  \u4E3A\u4EC0\u4E48\u5728\u592A\u7A7A\u4F1A\u98D8\u8D77\u6765: "\u{1F388}",
  \u4EBA\u7C7B\u7B2C\u4E00\u6B21\u767B\u4E0A\u6708\u7403\u662F\u4EC0\u4E48\u65F6\u5019: "\u{1F315}",
  \u536B\u661F\u662F\u5E72\u4EC0\u4E48\u7684: "\u{1F4E1}",
  \u706B\u7BAD\u548C\u822A\u5929\u98DE\u673A\u6709\u4EC0\u4E48\u4E0D\u540C: "\u{1F6F8}",
  \u706B\u7BAD\u4E3A\u4EC0\u4E48\u4E00\u8282\u4E00\u8282\u6389\u4E0B\u6765: "\u{1FA9C}",
  \u4E2D\u56FD\u6709\u81EA\u5DF1\u7684\u7A7A\u95F4\u7AD9\u5417: "\u{1F1E8}\u{1F1F3}",
  // ── 文化 ──────────────────────────────────────────────
  \u6625\u8282\u4E3A\u4EC0\u4E48\u8981\u8D34\u6625\u8054: "\u{1F9E7}",
  \u7AEF\u5348\u8282\u4E3A\u4EC0\u4E48\u8981\u5403\u7CBD\u5B50: "\u{1F359}",
  \u4E2D\u79CB\u8282\u4E3A\u4EC0\u4E48\u8981\u5403\u6708\u997C: "\u{1F96E}",
  \u7B77\u5B50\u4E3A\u4EC0\u4E48\u4E00\u5934\u65B9\u4E00\u5934\u5706: "\u{1F962}",
  \u957F\u57CE\u662F\u600E\u4E48\u5EFA\u8D77\u6765\u7684: "\u{1F3EF}",
  \u4EAC\u5267\u8138\u8C31\u7684\u989C\u8272\u6709\u4EC0\u4E48\u8BB2\u7A76: "\u{1F3AD}",
  \u4E3A\u4EC0\u4E48\u8BF4\u6211\u4EEC\u662F\u708E\u9EC4\u5B50\u5B59: "\u{1F409}",
  \u6545\u5BAB\u91CC\u6709\u591A\u5C11\u95F4\u623F: "\u{1F3DB}\uFE0F",
  \u51AC\u81F3\u4E3A\u4EC0\u4E48\u8981\u5403\u997A\u5B50: "\u{1F95F}",
  \u526A\u7EB8\u4E3A\u4EC0\u4E48\u591A\u662F\u7EA2\u8272\u7684: "\u2702\uFE0F",
  \u59D3\u6C0F\u662F\u600E\u4E48\u6765\u7684: "\u{1F4DC}",
  \u5341\u4E8C\u751F\u8096\u662F\u600E\u4E48\u6392\u7684: "\u{1F42D}",
  // ── 以下为扩容新增（16 章 × 12 条 = 192 条）─────────────
  // ── 数学 ──────────────────────────────────────────────
  "\u949F\u8868\u6307\u9488\u4E3A\u4EC0\u4E48\u987A\u65F6\u9488\u8F6C": "\u{1F570}\uFE0F",
  "\u8D85\u5E02\u4EF7\u683C\u4E3A\u4EC0\u4E48\u5E38\u4EE5 9 \u7ED3\u5C3E": "\u{1F3F7}\uFE0F",
  "\u9AB0\u5B50\u76F8\u5BF9\u7684\u4E24\u9762\u52A0\u8D77\u6765\u4E3A\u4EC0\u4E48\u90FD\u662F 7": "\u{1F3B2}",
  "\u6251\u514B\u724C\u4E3A\u4EC0\u4E48\u6709 54 \u5F20": "\u{1F0CF}",
  "\u68CB\u76D8\u4E3A\u4EC0\u4E48\u662F 64 \u4E2A\u683C": "\u265F\uFE0F",
  "\u91CF\u89D2\u5668\u4E3A\u4EC0\u4E48\u662F\u534A\u5706\u7684": "\u{1F4D0}",
  "\u5706\u5468\u7387\u4E3A\u4EC0\u4E48\u7EA6\u7B49\u4E8E 3.14": "\u{1F967}",
  "\u8DB3\u7403\u4E3A\u4EC0\u4E48\u7528\u4E94\u8FB9\u5F62\u548C\u516D\u8FB9\u5F62\u62FC\u6210": "\u26BD",
  "\u4E3A\u4EC0\u4E48\u4E24\u70B9\u4E4B\u95F4\u76F4\u7EBF\u6700\u77ED": "\u{1F3AF}",
  "\u4E3A\u4EC0\u4E48\u8981\u80CC\u4E58\u6CD5\u8868": "\u2716\uFE0F",
  "\u949F\u8868\u4E3A\u4EC0\u4E48\u6709\u4E09\u6839\u6307\u9488": "\u23F1\uFE0F",
  "\u4E3A\u4EC0\u4E48\u4E00\u6253\u662F 12 \u4E2A": "\u{1F95A}",
  // ── 物理 ──────────────────────────────────────────────
  "\u98DE\u673A\u5728\u5929\u4E0A\u4E3A\u4EC0\u4E48\u770B\u8D77\u6765\u98DE\u5F97\u5F88\u6162": "\u2708\uFE0F",
  "\u51AC\u5929\u4E3A\u4EC0\u4E48\u80FD\u770B\u5230\u547C\u51FA\u7684\u767D\u6C14": "\u{1F4A8}",
  "\u51B0\u4E3A\u4EC0\u4E48\u80FD\u6D6E\u5728\u6C34\u9762\u4E0A": "\u{1F9CA}",
  "\u7B77\u5B50\u4E3A\u4EC0\u4E48\u80FD\u5939\u8D77\u4E1C\u897F": "\u{1F35C}",
  "\u79CB\u5343\u4E3A\u4EC0\u4E48\u80FD\u8D8A\u8361\u8D8A\u9AD8": "\u{1F3A0}",
  "\u4E0D\u5012\u7FC1\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u5012": "\u{1FA86}",
  "\u6ED1\u96EA\u677F\u4E3A\u4EC0\u4E48\u53C8\u5BBD\u53C8\u957F": "\u26F7\uFE0F",
  "\u4FDD\u6E29\u74F6\u4E3A\u4EC0\u4E48\u80FD\u4FDD\u6E29": "\u{1F375}",
  "\u706F\u6CE1\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u5149": "\u{1F4A1}",
  "\u76AE\u7403\u62CD\u4E0B\u53BB\u4E3A\u4EC0\u4E48\u4F1A\u5F39\u8D77\u6765": "\u{1F3C0}",
  "\u9640\u87BA\u8F6C\u8D77\u6765\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u5012": "\u{1F300}",
  "\u5FAE\u6CE2\u7089\u4E3A\u4EC0\u4E48\u80FD\u52A0\u70ED\u98DF\u7269": "\u{1F372}",
  // ── 化学 ──────────────────────────────────────────────
  "\u6C14\u7403\u653E\u4E45\u4E86\u4E3A\u4EC0\u4E48\u4F1A\u762A": "\u{1F388}",
  "\u5E72\u51B0\u4E3A\u4EC0\u4E48\u4F1A\u5192\u767D\u70DF": "\u{1F32B}\uFE0F",
  "\u6D3B\u6027\u70AD\u4E3A\u4EC0\u4E48\u80FD\u9664\u6389\u5F02\u5473": "\u{1F9FD}",
  "\u94DC\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u7EFF": "\u{1FA99}",
  "\u7130\u706B\u4E3A\u4EC0\u4E48\u6709\u90A3\u4E48\u591A\u989C\u8272": "\u{1F386}",
  "\u9762\u5305\u653E\u4E45\u4E86\u4E3A\u4EC0\u4E48\u4F1A\u957F\u9709": "\u{1F9A0}",
  "\u4E3A\u4EC0\u4E48\u6D88\u6BD2\u8981\u7528 75% \u7684\u9152\u7CBE": "\u{1F9F4}",
  "\u7EB8\u5DFE\u4E3A\u4EC0\u4E48\u80FD\u5438\u6C34": "\u{1F9FB}",
  "\u4E0D\u9508\u94A2\u4E3A\u4EC0\u4E48\u4E0D\u751F\u9508": "\u2699\uFE0F",
  "\u6C34\u58F6\u91CC\u4E3A\u4EC0\u4E48\u4F1A\u6709\u6C34\u57A2": "\u{1FAD6}",
  "\u80F6\u6C34\u4E3A\u4EC0\u4E48\u80FD\u7C98\u4F4F\u4E1C\u897F": "\u{1F9F7}",
  "\u94C5\u7B14\u4E3A\u4EC0\u4E48\u80FD\u5199\u51FA\u5B57": "\u270F\uFE0F",
  // ── 天文 ──────────────────────────────────────────────
  "\u6708\u4EAE\u4E3A\u4EC0\u4E48\u4F1A\u6709\u9634\u6674\u5706\u7F3A": "\u{1F31C}",
  "\u65E5\u98DF\u548C\u6708\u98DF\u662F\u600E\u4E48\u6765\u7684": "\u{1F318}",
  "\u592A\u9633\u5230\u5E95\u6709\u591A\u5927": "\u{1F506}",
  "\u592A\u9633\u4E3A\u4EC0\u4E48\u4ECE\u4E1C\u8FB9\u5347\u8D77": "\u{1F305}",
  "\u6708\u4EAE\u4E0A\u80FD\u4F4F\u4EBA\u5417": "\u{1F31D}",
  "\u661F\u5EA7\u662F\u600E\u4E48\u5212\u5206\u7684": "\u2728",
  "\u51A5\u738B\u661F\u4E3A\u4EC0\u4E48\u88AB\u201C\u5F00\u9664\u201D\u4E86": "\u{1F311}",
  "\u6728\u661F\u7684\u5927\u7EA2\u6591\u662F\u4EC0\u4E48": "\u{1F7E5}",
  "\u5149\u5E74\u5230\u5E95\u662F\u65F6\u95F4\u8FD8\u662F\u8DDD\u79BB": "\u{1F4AB}",
  "\u6708\u4EAE\u4E3A\u4EC0\u4E48\u8DDF\u7740\u4EBA\u8D70": "\u{1F31B}",
  "\u592A\u9633\u7CFB\u6709\u51E0\u9897\u884C\u661F": "\u{1F310}",
  "\u571F\u661F\u4E3A\u4EC0\u4E48\u80FD\u6D6E\u5728\u6C34\u9762\u4E0A": "\u{1F6C1}",
  // ── 地球 ──────────────────────────────────────────────
  "\u65E9\u6668\u8349\u53F6\u4E0A\u4E3A\u4EC0\u4E48\u6709\u9732\u73E0": "\u{1F4A7}",
  "\u96FE\u548C\u4E91\u662F\u4E00\u56DE\u4E8B\u5417": "\u{1F301}",
  "\u51B0\u96F9\u662F\u600E\u4E48\u6765\u7684": "\u26C4",
  "\u6CE5\u571F\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F7EB}",
  "\u77F3\u6CB9\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F6E2}\uFE0F",
  "\u6E29\u6CC9\u7684\u6C34\u4E3A\u4EC0\u4E48\u662F\u70ED\u7684": "\u2668\uFE0F",
  "\u5C71\u9876\u4E3A\u4EC0\u4E48\u6BD4\u5C71\u4E0B\u51B7": "\u{1F5FB}",
  "\u767D\u5929\u548C\u9ED1\u591C\u662F\u600E\u4E48\u6765\u7684": "\u{1F317}",
  "\u6307\u5357\u9488\u4E3A\u4EC0\u4E48\u603B\u6307\u7740\u5357\u5317": "\u{1F9ED}",
  "\u5730\u4E0B\u6C34\u662F\u4ECE\u54EA\u91CC\u6765\u7684": "\u{1F6B0}",
  "\u7011\u5E03\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F4A6}",
  "\u6CE5\u77F3\u6D41\u662F\u600E\u4E48\u53D1\u751F\u7684": "\u{1F7E4}",
  // ── 生命 ──────────────────────────────────────────────
  "\u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u51FA\u6C57": "\u{1F4A6}",
  "\u53D7\u4F24\u4E3A\u4EC0\u4E48\u4F1A\u75BC": "\u{1FA79}",
  "\u4EBA\u4E3A\u4EC0\u4E48\u8981\u7728\u773C\u775B": "\u{1F441}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u4F1A\u8D77\u9E21\u76AE\u7599\u7629": "\u{1F976}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u6253\u547C\u565C": "\u{1F6CC}",
  "\u6307\u7532\u4E3A\u4EC0\u4E48\u4F1A\u957F\u957F": "\u{1F485}",
  "\u76AE\u80A4\u6652\u592A\u9633\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u9ED1": "\u{1F3D6}\uFE0F",
  "\u4EBA\u4E3A\u4EC0\u4E48\u8981\u6392\u5C3F": "\u{1F6BB}",
  "\u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u7B11": "\u{1F604}",
  "\u5934\u53D1\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u767D": "\u{1F474}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u89C9\u5F97\u75D2": "\u{1F932}",
  "\u5C0F\u5B69\u5B50\u4E3A\u4EC0\u4E48\u4F1A\u6362\u7259": "\u{1F9B7}",
  // ── 动物 ──────────────────────────────────────────────
  "\u8759\u8760\u4E3A\u4EC0\u4E48\u5012\u6302\u7740\u7761\u89C9": "\u{1F987}",
  "\u5927\u8C61\u7684\u957F\u9F3B\u5B50\u6709\u4EC0\u4E48\u7528": "\u{1F418}",
  "\u957F\u9888\u9E7F\u7684\u8116\u5B50\u4E3A\u4EC0\u4E48\u90A3\u4E48\u957F": "\u{1F992}",
  "\u888B\u9F20\u4E3A\u4EC0\u4E48\u6709\u4E2A\u53E3\u888B": "\u{1F998}",
  "\u4F01\u9E45\u4E3A\u4EC0\u4E48\u4E0D\u6015\u51B7": "\u{1F427}",
  "\u72D7\u6447\u5C3E\u5DF4\u662F\u4EC0\u4E48\u610F\u601D": "\u{1F415}",
  "\u871C\u8702\u8DF3\u821E\u662F\u5728\u8BF4\u4EC0\u4E48": "\u{1F41D}",
  "\u8682\u8681\u4E3A\u4EC0\u4E48\u4F1A\u6392\u7740\u961F\u8D70": "\u{1F41C}",
  "\u8718\u86DB\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u88AB\u81EA\u5DF1\u7684\u7F51\u7C98\u4F4F": "\u{1F577}\uFE0F",
  "\u86C7\u4E3A\u4EC0\u4E48\u8981\u8715\u76AE": "\u{1F40D}",
  "\u4E4C\u8D3C\u4E3A\u4EC0\u4E48\u8981\u55B7\u58A8\u6C41": "\u{1F991}",
  "\u9C7C\u7761\u89C9\u4E3A\u4EC0\u4E48\u4E0D\u95ED\u773C": "\u{1F41F}",
  // ── 植物 ──────────────────────────────────────────────
  "\u6811\u53F6\u4E3A\u4EC0\u4E48\u662F\u7EFF\u8272\u7684": "\u{1F340}",
  "\u79CB\u5929\u6811\u4E3A\u4EC0\u4E48\u8981\u843D\u53F6": "\u{1F342}",
  "\u5927\u6811\u5E95\u4E0B\u4E3A\u4EC0\u4E48\u7279\u522B\u51C9\u5FEB": "\u{1F334}",
  "\u79CD\u5B50\u662F\u600E\u4E48\u53D1\u82BD\u7684": "\u{1F331}",
  "\u9999\u8549\u4E3A\u4EC0\u4E48\u957F\u6210\u5F2F\u7684": "\u{1F34C}",
  "\u51AC\u5929\u6811\u5E72\u4E3A\u4EC0\u4E48\u8981\u5237\u6210\u767D\u8272": "\u{1F3A8}",
  "\u85D5\u4E3A\u4EC0\u4E48\u6709\u90A3\u4E48\u591A\u5B54": "\u{1F365}",
  "\u6811\u6797\u91CC\u4E3A\u4EC0\u4E48\u7A7A\u6C14\u7279\u522B\u597D": "\u{1F332}",
  "\u677E\u6811\u4E3A\u4EC0\u4E48\u51AC\u5929\u4E0D\u843D\u53F6": "\u{1F384}",
  "\u6C34\u679C\u6210\u719F\u540E\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u751C": "\u{1F34E}",
  "\u571F\u8C46\u662F\u6839\u8FD8\u662F\u830E": "\u{1F954}",
  "\u73AB\u7470\u4E3A\u4EC0\u4E48\u957F\u523A": "\u{1F339}",
  // ── 古生物 ────────────────────────────────────────────
  "\u6050\u9F99\u5728\u5730\u7403\u4E0A\u751F\u6D3B\u4E86\u591A\u4E45": "\u{1F570}\uFE0F",
  "\u6700\u5C0F\u7684\u6050\u9F99\u6709\u591A\u5C0F": "\u{1F426}",
  "\u6050\u9F99\u4F1A\u4E0D\u4F1A\u6E38\u6CF3": "\u{1F3CA}",
  "\u6050\u9F99\u7684\u540D\u5B57\u662F\u8C01\u8D77\u7684": "\u270D\uFE0F",
  "\u59CB\u7956\u9E1F\u662F\u9E1F\u8FD8\u662F\u6050\u9F99": "\u{1F424}",
  "\u5730\u7403\u4E0A\u6700\u65E9\u7684\u751F\u547D\u662F\u4EC0\u4E48\u6837\u7684": "\u{1F9A0}",
  "\u6050\u9F99\u5403\u4EC0\u4E48": "\u{1F356}",
  "\u79D1\u5B66\u5BB6\u600E\u4E48\u77E5\u9053\u6050\u9F99\u7684\u989C\u8272": "\u{1F52C}",
  "\u5251\u9F99\u80CC\u4E0A\u7684\u677F\u6709\u4EC0\u4E48\u7528": "\u{1F6E1}\uFE0F",
  "\u4E09\u89D2\u9F99\u5934\u4E0A\u7684\u89D2\u6709\u4EC0\u4E48\u7528": "\u{1F98F}",
  "\u7425\u73C0\u91CC\u7684\u866B\u5B50\u662F\u600E\u4E48\u8FDB\u53BB\u7684": "\u{1FAB2}",
  "\u5251\u9F7F\u864E\u7684\u7259\u9F7F\u4E3A\u4EC0\u4E48\u90A3\u4E48\u957F": "\u{1F42F}",
  // ── 医学 ──────────────────────────────────────────────
  "\u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u8FD1\u89C6": "\u{1F453}",
  "\u8F93\u8840\u4E3A\u4EC0\u4E48\u8981\u5BF9\u8840\u578B": "\u{1FA78}",
  "\u611F\u5192\u65F6\u5589\u5499\u4E3A\u4EC0\u4E48\u4F1A\u75DB": "\u{1F915}",
  "\u53D7\u4F24\u540E\u4E3A\u4EC0\u4E48\u8981\u6D88\u6BD2": "\u{1F9EA}",
  "\u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u8FC7\u654F": "\u{1F33A}",
  "\u62CD X \u5149\u4E3A\u4EC0\u4E48\u80FD\u770B\u5230\u9AA8\u5934": "\u{1F4F7}",
  "\u4EBA\u4E3A\u4EC0\u4E48\u8981\u4F53\u68C0": "\u{1FA7A}",
  "\u71AC\u591C\u4E3A\u4EC0\u4E48\u4F24\u8EAB\u4F53": "\u{1F303}",
  "\u6253\u9884\u9632\u9488\u4E3A\u4EC0\u4E48\u8981\u6253\u597D\u51E0\u6B21": "\u{1F48A}",
  "\u8FD0\u52A8\u4E3A\u4EC0\u4E48\u8BA9\u4EBA\u5065\u5EB7": "\u{1F3C3}",
  "\u7259\u9F7F\u4E3A\u4EC0\u4E48\u4F1A\u88AB\u866B\u86C0": "\u{1F36C}",
  "\u533B\u751F\u4E3A\u4EC0\u4E48\u8981\u7528\u542C\u8BCA\u5668": "\u{1F3A7}",
  // ── 海洋 ──────────────────────────────────────────────
  "\u73CA\u745A\u7901\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F3DD}\uFE0F",
  "\u6D0B\u6D41\u662F\u600E\u4E48\u6765\u7684": "\u{1F300}",
  "\u6DF1\u6D77\u91CC\u7684\u9C7C\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u5149": "\u{1F421}",
  "\u7AE0\u9C7C\u4E3A\u4EC0\u4E48\u6709\u4E09\u9897\u5FC3\u810F": "\u{1F419}",
  "\u9CA8\u9C7C\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u505C\u4E0B\u6765": "\u{1F988}",
  "\u9CB8\u9C7C\u4E3A\u4EC0\u4E48\u4F1A\u8DF3\u51FA\u6C34\u9762": "\u{1F40B}",
  "\u6D77\u5E26\u662F\u600E\u4E48\u957F\u51FA\u6765\u7684": "\u{1F33F}",
  "\u6D77\u6C34\u4E3A\u4EC0\u4E48\u4E0D\u5BB9\u6613\u7ED3\u51B0": "\u2744\uFE0F",
  "\u6B7B\u6D77\u4E3A\u4EC0\u4E48\u80FD\u8BA9\u4EBA\u6D6E\u8D77\u6765": "\u{1F6C0}",
  "\u73CD\u73E0\u662F\u600E\u4E48\u6765\u7684": "\u{1F9AA}",
  "\u6C34\u6BCD\u4E3A\u4EC0\u4E48\u4F1A\u8707\u4EBA": "\u{1FABC}",
  "\u6D77\u5E95\u6709\u706B\u5C71\u5417": "\u{1F30B}",
  // ── 大脑与认知 ────────────────────────────────────────
  "\u4E3A\u4EC0\u4E48\u4F1A\u6709\u201C\u4F3C\u66FE\u76F8\u8BC6\u201D\u7684\u611F\u89C9": "\u{1F504}",
  "\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u540C\u65F6\u505A\u597D\u4E24\u4EF6\u4E8B": "\u{1F939}",
  "\u8BFB\u51FA\u58F0\u4E3A\u4EC0\u4E48\u8BB0\u5F97\u66F4\u7262": "\u{1F4D6}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u505A\u5669\u68A6": "\u{1F47B}",
  "\u7761\u7720\u4E0D\u591F\u4E3A\u4EC0\u4E48\u8BB0\u4E0D\u4F4F\u4E1C\u897F": "\u{1F62A}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u4EBA\u4F1A\u6015\u9ED1": "\u{1F56F}\uFE0F",
  "\u8FD0\u52A8\u5B8C\u4E3A\u4EC0\u4E48\u5FC3\u60C5\u4F1A\u53D8\u597D": "\u{1F603}",
  "\u4E3A\u4EC0\u4E48\u5F55\u97F3\u91CC\u7684\u58F0\u97F3\u4E0D\u50CF\u81EA\u5DF1": "\u{1F399}\uFE0F",
  "\u4E13\u5FC3\u7684\u65F6\u5019\u4E3A\u4EC0\u4E48\u542C\u4E0D\u89C1\u522B\u4EBA\u8BF4\u8BDD": "\u{1F3AF}",
  "\u5C0F\u5B69\u5B50\u4E3A\u4EC0\u4E48\u603B\u7231\u95EE\u4E3A\u4EC0\u4E48": "\u2753",
  "\u989C\u8272\u4E3A\u4EC0\u4E48\u4F1A\u5F71\u54CD\u5FC3\u60C5": "\u{1F308}",
  "\u7761\u4E0D\u7740\u65F6\u6570\u7F8A\u6709\u7528\u5417": "\u{1F411}",
  // ── 能源与环境 ────────────────────────────────────────
  "\u7535\u5668\u4E0D\u62D4\u63D2\u5934\u4E3A\u4EC0\u4E48\u4E5F\u8D39\u7535": "\u{1F4FA}",
  "\u7A7A\u8C03\u4E3A\u4EC0\u4E48\u5EFA\u8BAE\u5F00 26 \u5EA6": "\u{1F321}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u8981\u8282\u7EA6\u7528\u7EB8": "\u{1F4C4}",
  "\u73BB\u7483\u74F6\u4E3A\u4EC0\u4E48\u8981\u56DE\u6536": "\u{1F37E}",
  "\u57CE\u5E02\u91CC\u4E3A\u4EC0\u4E48\u6BD4\u90CA\u533A\u70ED": "\u{1F3D9}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u8981\u5EFA\u81EA\u7136\u4FDD\u62A4\u533A": "\u{1F98C}",
  "\u5730\u7403\u4E0A\u7684\u6C34\u5F88\u591A\uFF0C\u4E3A\u4EC0\u4E48\u8FD8\u8981\u8282\u7EA6\u7528\u6C34": "\u{1F6B1}",
  "\u6F6E\u6C50\u4E5F\u80FD\u53D1\u7535\u5417": "\u26A1",
  "\u5730\u4E0B\u7684\u70ED\u4E5F\u80FD\u7528\u6765\u53D1\u7535\u5417": "\u{1F525}",
  "\u6838\u7535\u7AD9\u662F\u600E\u4E48\u53D1\u7535\u7684": "\u2622\uFE0F",
  "\u7535\u52A8\u6C7D\u8F66\u4E3A\u4EC0\u4E48\u66F4\u73AF\u4FDD": "\u{1F699}",
  "\u9632\u62A4\u6797\u6709\u4EC0\u4E48\u7528": "\u{1FAB5}",
  // ── 建筑与交通 ────────────────────────────────────────
  "\u57CE\u5E02\u91CC\u4E3A\u4EC0\u4E48\u8981\u4FEE\u7ACB\u4EA4\u6865": "\u{1F6E3}\uFE0F",
  "\u94C1\u8F68\u4E0B\u9762\u4E3A\u4EC0\u4E48\u8981\u94FA\u77F3\u5B50": "\u{1F6E4}\uFE0F",
  "\u706B\u8F66\u4E3A\u4EC0\u4E48\u8981\u5728\u94C1\u8F68\u4E0A\u8DD1": "\u{1F682}",
  "\u8239\u5934\u4E3A\u4EC0\u4E48\u505A\u6210\u5C16\u7684": "\u{1F6A2}",
  "\u5C4B\u9876\u4E3A\u4EC0\u4E48\u8981\u505A\u6210\u659C\u7684": "\u{1F3E1}",
  "\u5317\u65B9\u7684\u623F\u5B50\u5899\u4E3A\u4EC0\u4E48\u7279\u522B\u539A": "\u{1F3F0}",
  "\u9A6C\u8DEF\u4E0A\u4E3A\u4EC0\u4E48\u6709\u4E00\u6761\u51F9\u51F8\u7684\u8DEF": "\u{1F9AF}",
  "\u9AD8\u697C\u4E3A\u4EC0\u4E48\u7528\u73BB\u7483\u505A\u5916\u5899": "\u{1F306}",
  "\u6709\u4E9B\u5927\u6865\u4E3A\u4EC0\u4E48\u62C9\u7740\u8BB8\u591A\u94A2\u7D22": "\u{1F301}",
  "\u5750\u8F66\u4E3A\u4EC0\u4E48\u8981\u7CFB\u5B89\u5168\u5E26": "\u{1F697}",
  "\u673A\u573A\u4E3A\u4EC0\u4E48\u5EFA\u5728\u57CE\u5916": "\u{1F6EB}",
  "\u62F1\u5F62\u95E8\u4E3A\u4EC0\u4E48\u7279\u522B\u7ED3\u5B9E": "\u26E9\uFE0F",
  // ── 航空与航天 ────────────────────────────────────────
  "\u98DE\u673A\u5C3E\u5DF4\u4E0A\u7684\u7AD6\u677F\u6709\u4EC0\u4E48\u7528": "\u{1F6E9}\uFE0F",
  "\u98DE\u673A\u4E3A\u4EC0\u4E48\u9876\u7740\u98CE\u8D77\u98DE": "\u{1F32C}\uFE0F",
  "\u98DE\u673A\u7684\u201C\u9ED1\u5323\u5B50\u201D\u662F\u4EC0\u4E48": "\u{1F4E6}",
  "\u4E3A\u4EC0\u4E48\u98DE\u9E1F\u4F1A\u649E\u574F\u98DE\u673A": "\u{1F426}",
  "\u592A\u7A7A\u91CC\u7684\u6C34\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u6210\u5706\u7403": "\u{1F535}",
  "\u5B87\u822A\u5458\u5728\u592A\u7A7A\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u9AD8": "\u{1F938}",
  "\u7A7A\u95F4\u7AD9\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u6389\u5230\u5730\u4E0A": "\u{1F30D}",
  "\u706B\u7BAD\u4E3A\u4EC0\u4E48\u7AD6\u7740\u8D77\u98DE": "\u2B06\uFE0F",
  "\u6708\u7403\u8F66\u6709\u4EC0\u4E48\u7528": "\u{1F699}",
  "\u4ECE\u592A\u7A7A\u770B\u5730\u7403\u4E3A\u4EC0\u4E48\u662F\u84DD\u8272\u7684": "\u{1F30F}",
  "\u4EBA\u7C7B\u4E3A\u4EC0\u4E48\u8981\u53BB\u706B\u661F": "\u{1F47D}",
  "\u592A\u7A7A\u91CC\u4E5F\u6709\u5783\u573E\u5417": "\u{1F5D1}\uFE0F",
  // ── 文化 ──────────────────────────────────────────────
  "\u8FC7\u5E74\u4E3A\u4EC0\u4E48\u8981\u653E\u97AD\u70AE": "\u{1F9E8}",
  "\u8FC7\u5E74\u4E3A\u4EC0\u4E48\u8981\u53D1\u7EA2\u5305": "\u{1F4B0}",
  "\u5143\u5BB5\u8282\u4E3A\u4EC0\u4E48\u8981\u5403\u6C64\u5706": "\u{1F3EE}",
  "\u6E05\u660E\u8282\u4E3A\u4EC0\u4E48\u8981\u626B\u5893": "\u{1FAA6}",
  "\u91CD\u9633\u8282\u4E3A\u4EC0\u4E48\u8981\u767B\u9AD8": "\u{1F9D7}",
  "\u4E2D\u56FD\u4EBA\u4E3A\u4EC0\u4E48\u559C\u6B22\u559D\u8336": "\u{1F375}",
  "\u6C49\u5B57\u4E66\u6CD5\u4E3A\u4EC0\u4E48\u80FD\u6210\u4E3A\u827A\u672F": "\u{1F58C}\uFE0F",
  "\u8FC7\u8282\u4E3A\u4EC0\u4E48\u8981\u821E\u9F99\u821E\u72EE": "\u{1F981}",
  "\u95E8\u53E3\u4E3A\u4EC0\u4E48\u8981\u6446\u77F3\u72EE\u5B50": "\u{1F6AA}",
  "\u4E8C\u5341\u56DB\u8282\u6C14\u662F\u600E\u4E48\u6765\u7684": "\u{1F4C5}",
  "\u4E2D\u56FD\u4EBA\u5403\u996D\u4E3A\u4EC0\u4E48\u7231\u7528\u5706\u684C": "\u{1F37D}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u4E2D\u56FD\u4EBA\u90FD\u8BF4\u81EA\u5DF1\u662F\u9F99\u7684\u4F20\u4EBA": "\u{1F432}",
  // ── 数学 ────────────────────────────────────────
  "\u4E3A\u4EC0\u4E48\u4E00\u5C0F\u65F6\u662F 60 \u5206\u949F": "\u{1F551}",
  "\u4E3A\u4EC0\u4E48\u6BCF\u56DB\u5E74\u8981\u591A\u51FA\u4E00\u5929": "\u{1F4C6}",
  "\u4E3A\u4EC0\u4E48\u4E00\u4E2A\u6708\u6709\u65F6 30 \u5929\u6709\u65F6 31 \u5929": "\u{1F4C5}",
  "\u4E3A\u4EC0\u4E48\u5927\u6570\u8981\u6BCF\u9694\u4E09\u4F4D\u52A0\u4E2A\u9017\u53F7": "\u{1F522}",
  "\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u9664\u4EE5 0": "\u{1F6AB}",
  "\u4E3A\u4EC0\u4E48\u8981\u5148\u7B97\u4E58\u9664\u540E\u7B97\u52A0\u51CF": "\u2797",
  "\u4E3A\u4EC0\u4E48\u8981\u5B66\u8D1F\u6570": "\u2796",
  "\u4E3A\u4EC0\u4E48\u8981\u5148\u4F30\u4E00\u4F30": "\u{1F914}",
  "\u5E73\u5747\u6570\u6709\u4EC0\u4E48\u7528": "\u{1F4CA}",
  "\u4E3A\u4EC0\u4E48\u8981\u753B\u7EDF\u8BA1\u56FE": "\u{1F4C8}",
  "\u767E\u5206\u6570\u662F\u4EC0\u4E48\u610F\u601D": "\u{1F4AF}",
  "\u4E3A\u4EC0\u4E48\u4E09\u89D2\u5F62\u4E09\u4E2A\u89D2\u52A0\u8D77\u6765\u662F 180 \u5EA6": "\u{1F53B}",
  "\u4E3A\u4EC0\u4E48\u5E73\u884C\u7EBF\u6C38\u8FDC\u4E0D\u4F1A\u76F8\u4EA4": "\u{1F689}",
  "\u4E3A\u4EC0\u4E48\u5468\u957F\u4E00\u6837\u9762\u79EF\u53EF\u4EE5\u4E0D\u4E00\u6837": "\u{1F532}",
  "\u4F53\u79EF\u548C\u5BB9\u79EF\u6709\u4EC0\u4E48\u4E0D\u4E00\u6837": "\u{1F964}",
  "\u4EC0\u4E48\u662F\u5BF9\u79F0": "\u{1F98B}",
  "\u4E3A\u4EC0\u4E48\u4E00\u5F20\u7EB8\u5BF9\u6298\u51E0\u6B21\u5C31\u6298\u4E0D\u52A8\u4E86": "\u{1F5D2}\uFE0F",
  "\u4EC0\u4E48\u662F\u9EC4\u91D1\u6BD4\u4F8B": "\u{1F33B}",
  "\u83AB\u6BD4\u4E4C\u65AF\u5E26\u662F\u4EC0\u4E48": "\u27B0",
  "\u4E5D\u5BAB\u683C\u91CC\u7684\u6570\u5B57\u6709\u4EC0\u4E48\u79D8\u5BC6": "\u{1F51F}",
  "\u4E09\u4EF6\u8863\u670D\u80FD\u642D\u914D\u51FA\u51E0\u79CD\u7A7F\u6CD5": "\u{1F455}",
  "\u629B\u786C\u5E01\u771F\u662F\u6B63\u53CD\u5404\u4E00\u534A\u5417": "\u{1FA99}",
  "\u4E3A\u4EC0\u4E48\u6392\u961F\u65F6\u603B\u89C9\u5F97\u81EA\u5DF1\u90A3\u961F\u6700\u6162": "\u{1F6B6}",
  "\u4E3A\u4EC0\u4E48\u7B97\u76D8\u80FD\u7B97\u5F97\u90A3\u4E48\u5FEB": "\u{1F9EE}",
  "\u963F\u62C9\u4F2F\u6570\u5B57\u662F\u600E\u4E48\u4F20\u5230\u5168\u4E16\u754C\u7684": "\u{1F310}",
  "\u4E00\u7C73\u5230\u5E95\u6709\u591A\u957F": "\u{1F9F5}",
  "\u79E4\u662F\u600E\u4E48\u79F0\u51FA\u91CD\u91CF\u7684": "\u2696\uFE0F",
  "\u4E3A\u4EC0\u4E48\u5C3A\u5B50\u4E0A\u8981\u5206\u5398\u7C73\u548C\u6BEB\u7C73": "\u{1F6E0}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u8981\u8FDB\u4F4D": "\u{1F51D}",
  "\u6761\u5F62\u7801\u662F\u600E\u4E48\u8BFB\u51FA\u5546\u54C1\u7684": "\u{1F9FE}",
  "\u5F71\u5B50\u600E\u4E48\u80FD\u91CF\u51FA\u91D1\u5B57\u5854\u7684\u9AD8\u5EA6": "\u{1F5FF}",
  "\u8D70\u8FF7\u5BAB\u6709\u4EC0\u4E48\u7A8D\u95E8": "\u{1F9E9}",
  "\u6570\u72EC\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u91CD\u590D": "9\uFE0F\u20E3",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u9664\u6CD5\u6C38\u8FDC\u9664\u4E0D\u5B8C": "\u267E\uFE0F",
  "\u5730\u56FE\u4E0A\u7684\u6BD4\u4F8B\u5C3A\u6709\u4EC0\u4E48\u7528": "\u{1F5FA}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u5927\u5305\u88C5\u4E0D\u4E00\u5B9A\u66F4\u4FBF\u5B9C": "\u{1F6D2}",
  // ── 物理 ────────────────────────────────────────
  "\u56DE\u58F0\u662F\u600E\u4E48\u6765\u7684": "\u{1F4E3}",
  "\u58F0\u97F3\u4E3A\u4EC0\u4E48\u6709\u9AD8\u6709\u4F4E": "\u{1F3B5}",
  "\u4E3A\u4EC0\u4E48\u58F0\u97F3\u5728\u56FA\u4F53\u91CC\u4F20\u5F97\u66F4\u5FEB": "\u{1F514}",
  "\u5C0F\u63D0\u7434\u548C\u7B1B\u5B50\u7684\u58F0\u97F3\u4E3A\u4EC0\u4E48\u4E0D\u4E00\u6837": "\u{1F3BB}",
  "\u6211\u4EEC\u4E3A\u4EC0\u4E48\u80FD\u542C\u51FA\u58F0\u97F3\u4ECE\u54EA\u6765": "\u{1F442}",
  "\u653E\u5927\u955C\u4E3A\u4EC0\u4E48\u80FD\u628A\u5B57\u653E\u5927": "\u{1F50D}",
  "\u671B\u8FDC\u955C\u4E3A\u4EC0\u4E48\u80FD\u770B\u90A3\u4E48\u8FDC": "\u{1F52D}",
  "\u663E\u5FAE\u955C\u4E3A\u4EC0\u4E48\u80FD\u770B\u5230\u5F88\u5C0F\u7684\u4E1C\u897F": "\u{1F52C}",
  "\u5F71\u5B50\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u957F\u53D8\u77ED": "\u231B",
  "\u6C34\u4E3A\u4EC0\u4E48\u603B\u662F\u5F80\u4F4E\u5904\u6D41": "\u26F2",
  "\u82F9\u679C\u4E3A\u4EC0\u4E48\u4F1A\u6389\u4E0B\u6765": "\u{1F34F}",
  "\u5728\u6708\u7403\u4E0A\u4E3A\u4EC0\u4E48\u80FD\u8DF3\u5F97\u5F88\u9AD8": "\u{1F93E}",
  "\u51B0\u9762\u4E3A\u4EC0\u4E48\u90A3\u4E48\u6ED1": "\u26F8\uFE0F",
  "\u6413\u624B\u4E3A\u4EC0\u4E48\u4F1A\u6696\u548C": "\u{1F64C}",
  "\u8F6E\u5B50\u4E3A\u4EC0\u4E48\u8BA9\u4EBA\u7701\u529B": "\u{1F6FC}",
  "\u6ED1\u8F6E\u4E3A\u4EC0\u4E48\u80FD\u540A\u8D77\u91CD\u7269": "\u{1F3D7}\uFE0F",
  "\u8DF7\u8DF7\u677F\u600E\u6837\u624D\u80FD\u5E73\u8861": "\u{1F3A2}",
  "\u4E3A\u4EC0\u4E48\u5200\u78E8\u8584\u4E86\u624D\u950B\u5229": "\u{1F52A}",
  "\u4E66\u5305\u5E26\u4E3A\u4EC0\u4E48\u505A\u5F97\u5BBD\u5BBD\u7684": "\u{1F392}",
  "\u590F\u5929\u9A6C\u8DEF\u8FDC\u5904\u4E3A\u4EC0\u4E48\u50CF\u6709\u6C34": "\u{1F3DC}\uFE0F",
  "\u6E38\u6CF3\u6C60\u770B\u8D77\u6765\u4E3A\u4EC0\u4E48\u6BD4\u5B9E\u9645\u6D45": "\u{1FA71}",
  "\u7535\u4E3A\u4EC0\u4E48\u4F1A\u7535\u5230\u4EBA": "\u26A0\uFE0F",
  "\u68F1\u955C\u4E3A\u4EC0\u4E48\u80FD\u5206\u51FA\u4E03\u8272\u5149": "\u{1F48E}",
  "\u8F66\u8F6E\u4E3A\u4EC0\u4E48\u8981\u6253\u6C14": "\u{1F9F0}",
  "\u964D\u843D\u4F1E\u4E3A\u4EC0\u4E48\u80FD\u8BA9\u4EBA\u6162\u6162\u4E0B\u964D": "\u{1FA82}",
  "\u98DE\u673A\u673A\u7FFC\u4E3A\u4EC0\u4E48\u505A\u6210\u90A3\u79CD\u5F62\u72B6": "\u{1FAB6}",
  "\u8239\u951A\u4E3A\u4EC0\u4E48\u80FD\u505C\u4F4F\u5927\u8239": "\u2693",
  "\u6F5C\u6C34\u8247\u4E3A\u4EC0\u4E48\u80FD\u4E0A\u6D6E\u4E0B\u6F5C": "\u{1F6A4}",
  "\u949F\u6446\u4E3A\u4EC0\u4E48\u603B\u662F\u8D70\u5F97\u90A3\u4E48\u51C6": "\u23F3",
  "\u8D70\u94A2\u4E1D\u4E3A\u4EC0\u4E48\u8981\u62FF\u4E00\u6839\u957F\u6746": "\u{1FA84}",
  "\u80A5\u7682\u6CE1\u4E3A\u4EC0\u4E48\u90FD\u662F\u5706\u7684": "\u{1FAE7}",
  "\u955C\u5B50\u662F\u600E\u4E48\u505A\u51FA\u6765\u7684": "\u{1F5BC}\uFE0F",
  "\u6C14\u7403\u5728\u5934\u4E0A\u6469\u64E6\u4E3A\u4EC0\u4E48\u80FD\u5438\u4F4F\u5934\u53D1": "\u{1F487}",
  "\u96F7\u58F0\u4E3A\u4EC0\u4E48\u54CD\u90A3\u4E48\u4E45": "\u26C8\uFE0F",
  "\u7535\u5F71\u9662\u5899\u58C1\u4E3A\u4EC0\u4E48\u662F\u8F6F\u7684": "\u{1F3AC}",
  "\u56DE\u65CB\u9556\u4E3A\u4EC0\u4E48\u4F1A\u98DE\u56DE\u6765": "\u{1FA83}",
  // ── 化学 ────────────────────────────────────────
  "\u6C34\u4E3A\u4EC0\u4E48\u80FD\u706D\u706B": "\u{1F692}",
  "\u6CB9\u9505\u8D77\u706B\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u7528\u6C34\u6D47": "\u{1F373}",
  "\u706B\u4E3A\u4EC0\u4E48\u70E7\u5F97\u8D77\u6765": "\u{1F525}",
  "\u4E3A\u4EC0\u4E48\u6478\u94C1\u6BD4\u6478\u6728\u5934\u51C9": "\u{1F590}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u7528\u70ED\u6C34\u6CE1\u8336\u66F4\u5FEB": "\u2615",
  "\u4E3A\u4EC0\u4E48\u8981\u5728\u96EA\u4E0A\u6492\u76D0": "\u{1F9C2}",
  "\u51B7\u996E\u676F\u5916\u9762\u4E3A\u4EC0\u4E48\u6709\u6C34\u73E0": "\u{1F9CB}",
  "\u6D17\u8863\u7C89\u4E3A\u4EC0\u4E48\u80FD\u6D17\u5E72\u51C0\u8863\u670D": "\u{1F9FA}",
  "\u918B\u4E3A\u4EC0\u4E48\u80FD\u9664\u6389\u6C34\u57A2": "\u{1F376}",
  "\u5C0F\u82CF\u6253\u4E3A\u4EC0\u4E48\u80FD\u8BA9\u9992\u5934\u53D8\u5927": "\u{1F9C1}",
  "\u51B0\u7BB1\u4E3A\u4EC0\u4E48\u80FD\u4FDD\u9C9C": "\u{1F9CA}",
  "\u7F50\u5934\u4E3A\u4EC0\u4E48\u4E0D\u5BB9\u6613\u574F": "\u{1F96B}",
  "\u70ED\u725B\u5976\u4E3A\u4EC0\u4E48\u4F1A\u7ED3\u4E00\u5C42\u76AE": "\u{1F36E}",
  "\u6253\u86CB\u6E05\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u6210\u6CE1\u6CAB": "\u{1F963}",
  "\u5DE7\u514B\u529B\u4E3A\u4EC0\u4E48\u5728\u624B\u91CC\u4F1A\u5316": "\u{1F36B}",
  "\u767D\u7CD6\u52A0\u70ED\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u6210\u7126\u7CD6": "\u{1F36F}",
  "\u9762\u5305\u70E4\u8FC7\u4E3A\u4EC0\u4E48\u90A3\u4E48\u9999": "\u{1F950}",
  "\u91D1\u5C5E\u4E3A\u4EC0\u4E48\u80FD\u5BFC\u7535": "\u{1F517}",
  "\u5851\u6599\u4E3A\u4EC0\u4E48\u4E0D\u5BFC\u7535": "\u{1FAA3}",
  "\u94BB\u77F3\u548C\u94C5\u7B14\u82AF\u4E3A\u4EC0\u4E48\u662F\u540C\u4E00\u79CD\u4E1C\u897F": "\u{1F4A0}",
  "\u7A7A\u6C14\u662F\u7531\u4EC0\u4E48\u7EC4\u6210\u7684": "\u{1F32C}\uFE0F",
  "\u6C27\u6C14\u4E3A\u4EC0\u4E48\u80FD\u8BA9\u706B\u70E7\u5F97\u66F4\u65FA": "\u{1FAC1}",
  "\u4E8C\u6C27\u5316\u78B3\u4E3A\u4EC0\u4E48\u80FD\u706D\u706B": "\u{1F9EF}",
  "\u6F02\u767D\u6C34\u4E3A\u4EC0\u4E48\u80FD\u628A\u8863\u670D\u6F02\u767D": "\u26AA",
  "\u9632\u6652\u971C\u4E3A\u4EC0\u4E48\u80FD\u6321\u4F4F\u592A\u9633": "\u{1F576}\uFE0F",
  "\u9999\u6C34\u4E3A\u4EC0\u4E48\u8D8A\u653E\u8D8A\u5C11": "\u{1F490}",
  "\u751F\u77F3\u7070\u9047\u6C34\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u70EB": "\u2697\uFE0F",
  "\u7535\u6C60\u4E3A\u4EC0\u4E48\u80FD\u4F9B\u7535": "\u{1FAAB}",
  "\u8721\u70DB\u7684\u706B\u82D7\u4E3A\u4EC0\u4E48\u662F\u9EC4\u8272\u7684": "\u{1F7E1}",
  "\u786C\u6C34\u548C\u8F6F\u6C34\u6709\u4EC0\u4E48\u4E0D\u4E00\u6837": "\u{1F6BF}",
  "\u67E0\u6AAC\u6C41\u4E3A\u4EC0\u4E48\u80FD\u53BB\u6389\u9C7C\u8165\u5473": "\u{1F34B}",
  "\u996D\u83DC\u4E3A\u4EC0\u4E48\u4F1A\u998A": "\u{1F922}",
  "\u6A61\u80F6\u4E3A\u4EC0\u4E48\u6709\u5F39\u6027": "\u{1FA80}",
  "\u73BB\u7483\u4E3A\u4EC0\u4E48\u662F\u900F\u660E\u7684": "\u{1FA9F}",
  "\u91D1\u5C5E\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u4EAE": "\u{1F31F}",
  "\u5851\u6599\u4E3A\u4EC0\u4E48\u51E0\u767E\u5E74\u90FD\u4E0D\u70C2": "\u267B\uFE0F",
  // ── 天文 ────────────────────────────────────────
  "\u661F\u661F\u4E3A\u4EC0\u4E48\u6709\u4E0D\u540C\u7684\u989C\u8272": "\u{1F52E}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u661F\u661F\u7279\u522B\u4EAE": "\u{1F4A1}",
  "\u5317\u6781\u661F\u4E3A\u4EC0\u4E48\u603B\u5728\u5317\u8FB9": "\u{1F9ED}",
  "\u5317\u6597\u4E03\u661F\u600E\u4E48\u5E2E\u4EBA\u627E\u65B9\u5411": "\u{1F944}",
  "\u94F6\u6CB3\u7CFB\u6709\u591A\u5927": "\u{1F30C}",
  "\u5B87\u5B99\u6709\u591A\u5927": "\u{1F52D}",
  "\u5B87\u5B99\u662F\u600E\u4E48\u6765\u7684": "\u{1F4A5}",
  "\u6708\u4EAE\u4E0A\u4E3A\u4EC0\u4E48\u6709\u90A3\u4E48\u591A\u5751": "\u{1F7E4}",
  "\u6708\u4EAE\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F312}",
  "\u592A\u9633\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u5149\u53D1\u70ED": "\u{1F525}",
  "\u592A\u9633\u8FD8\u80FD\u70E7\u591A\u5C11\u5E74": "\u{1F570}\uFE0F",
  "\u592A\u9633\u9ED1\u5B50\u662F\u4EC0\u4E48": "\u26AB",
  "\u6781\u5149\u662F\u600E\u4E48\u6765\u7684": "\u{1F308}",
  "\u9668\u77F3\u662F\u4ECE\u54EA\u91CC\u6765\u7684": "\u{1FAA8}",
  "\u5F57\u661F\u4E3A\u4EC0\u4E48\u8FD8\u4F1A\u56DE\u6765": "\u{1F501}",
  "\u5C0F\u884C\u661F\u5E26\u662F\u4EC0\u4E48": "\u{1F48D}",
  "\u91D1\u661F\u4E3A\u4EC0\u4E48\u6700\u70ED": "\u{1F975}",
  "\u6C34\u661F\u4E0A\u7684\u4E00\u5E74\u6709\u591A\u957F": "\u{1F4C5}",
  "\u5929\u738B\u661F\u4E3A\u4EC0\u4E48\u8EBA\u7740\u8F6C": "\u{1F504}",
  "\u6D77\u738B\u661F\u4E3A\u4EC0\u4E48\u662F\u84DD\u8272\u7684": "\u{1F499}",
  "\u6728\u536B\u4E8C\u4E0A\u6709\u6D77\u5417": "\u{1F4A7}",
  "\u5B87\u5B99\u91CC\u6709\u522B\u7684\u751F\u547D\u5417": "\u{1F6F8}",
  "\u4E3A\u4EC0\u4E48\u8981\u628A\u671B\u8FDC\u955C\u9001\u4E0A\u5929": "\u{1F6F0}\uFE0F",
  "\u661F\u661F\u4E3A\u4EC0\u4E48\u4F1A\u5728\u5929\u4E0A\u79FB\u52A8": "\u{1F303}",
  "\u6052\u661F\u8001\u4E86\u4F1A\u53D8\u6210\u4EC0\u4E48": "\u{1F31F}",
  "\u8D85\u65B0\u661F\u662F\u4EC0\u4E48": "\u{1F387}",
  "\u661F\u5149\u8D70\u4E86\u591A\u4E45\u624D\u5230\u6211\u4EEC\u773C\u91CC": "\u23F3",
  "\u592A\u9633\u7CFB\u5728\u94F6\u6CB3\u7CFB\u7684\u4EC0\u4E48\u5730\u65B9": "\u{1F5FA}\uFE0F",
  "\u6708\u4EAE\u6B63\u5728\u79BB\u6211\u4EEC\u8FDC\u53BB\u5417": "\u2194\uFE0F",
  "\u884C\u661F\u4E3A\u4EC0\u4E48\u81EA\u5DF1\u4E0D\u53D1\u5149": "\u{1F526}",
  "\u767D\u5929\u4E3A\u4EC0\u4E48\u6709\u65F6\u80FD\u770B\u5230\u6708\u4EAE": "\u{1F324}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u6708\u4EAE\u548C\u592A\u9633\u770B\u8D77\u6765\u4E00\u6837\u5927": "\u{1F535}",
  "\u6708\u4EAE\u6709\u591A\u5927": "\u{1F316}",
  "\u706B\u661F\u4E0A\u4E5F\u6709\u56DB\u5B63\u5417": "\u{1F341}",
  "\u571F\u661F\u7684\u5149\u73AF\u4F1A\u6D88\u5931\u5417": "\u{1F32C}\uFE0F",
  "\u5F57\u661F\u4E3A\u4EC0\u4E48\u50CF\u810F\u96EA\u7403": "\u{1F366}",
  // ── 地球 ────────────────────────────────────────
  "\u6211\u4EEC\u600E\u4E48\u77E5\u9053\u5730\u7403\u662F\u5706\u7684": "\u{1F30D}",
  "\u5730\u7403\u91CC\u9762\u662F\u4EC0\u4E48": "\u{1F9F1}",
  "\u5730\u7403\u4E3A\u4EC0\u4E48\u4F1A\u81EA\u8F6C": "\u{1F504}",
  "\u4E3A\u4EC0\u4E48\u6211\u4EEC\u611F\u89C9\u4E0D\u5230\u5730\u7403\u5728\u8F6C": "\u{1F68C}",
  "\u5927\u9646\u4F1A\u4E0D\u4F1A\u79FB\u52A8": "\u{1F9E9}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u5730\u65B9\u8001\u5730\u9707": "\u{1F4CD}",
  "\u7164\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u2B1B",
  "\u6C34\u6676\u662F\u600E\u4E48\u957F\u51FA\u6765\u7684": "\u{1F48E}",
  "\u77F3\u5934\u4E3A\u4EC0\u4E48\u6709\u5404\u79CD\u989C\u8272": "\u{1F3A8}",
  "\u6C99\u5B50\u662F\u4ECE\u54EA\u91CC\u6765\u7684": "\u{1F3D6}\uFE0F",
  "\u6EB6\u6D1E\u91CC\u7684\u77F3\u7B0B\u662F\u600E\u4E48\u957F\u51FA\u6765\u7684": "\u26CF\uFE0F",
  "\u6CB3\u6D41\u4E3A\u4EC0\u4E48\u5F2F\u5F2F\u66F2\u66F2": "\u3030\uFE0F",
  "\u6CB3\u6D41\u5165\u6D77\u53E3\u4E3A\u4EC0\u4E48\u6709\u4E09\u89D2\u6D32": "\u{1F3D4}\uFE0F",
  "\u6E56\u6CCA\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F30A}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u6E56\u662F\u54B8\u7684": "\u{1F9C2}",
  "\u51B0\u5DDD\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F9CA}",
  "\u6C99\u6F20\u662F\u600E\u4E48\u6765\u7684": "\u{1F335}",
  "\u6C99\u6F20\u91CC\u7684\u7EFF\u6D32\u662F\u600E\u4E48\u6765\u7684": "\u{1F334}",
  "\u6C99\u4E18\u4E3A\u4EC0\u4E48\u4F1A\u79FB\u52A8": "\u{1F42A}",
  "\u6C99\u5C18\u66B4\u662F\u600E\u4E48\u6765\u7684": "\u{1F32A}\uFE0F",
  "\u53F0\u98CE\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F300}",
  "\u9F99\u5377\u98CE\u662F\u600E\u4E48\u6765\u7684": "\u{1F329}\uFE0F",
  "\u5929\u6C14\u9884\u62A5\u662F\u600E\u4E48\u505A\u51FA\u6765\u7684": "\u{1F5A5}\uFE0F",
  "\u96E8\u6EF4\u662F\u4EC0\u4E48\u5F62\u72B6\u7684": "\u2614",
  "\u4E0B\u96E8\u5929\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u7AD9\u5728\u5927\u6811\u4E0B": "\u{1F333}",
  "\u65E5\u51FA\u65E5\u843D\u4E3A\u4EC0\u4E48\u662F\u7EA2\u8272\u7684": "\u{1F307}",
  "\u5357\u6781\u548C\u5317\u6781\u6709\u4EC0\u4E48\u4E0D\u4E00\u6837": "\u{1F30F}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u6709\u6781\u663C\u548C\u6781\u591C": "\u{1F313}",
  "\u9178\u96E8\u662F\u600E\u4E48\u6765\u7684": "\u{1F327}\uFE0F",
  "\u6E7F\u5730\u4E3A\u4EC0\u4E48\u90A3\u4E48\u91CD\u8981": "\u{1F986}",
  "\u5730\u9707\u80FD\u63D0\u524D\u9884\u62A5\u5417": "\u{1F4E2}",
  "\u95F4\u6B47\u6CC9\u4E3A\u4EC0\u4E48\u4F1A\u5B9A\u65F6\u55B7\u6C34": "\u26F2",
  "\u5CA9\u77F3\u5206\u54EA\u51E0\u7C7B": "\u{1F5FF}",
  "\u5C71\u4E0A\u4E3A\u4EC0\u4E48\u80FD\u627E\u5230\u8D1D\u58F3\u5316\u77F3": "\u{1F41A}",
  "\u6D77\u5E73\u9762\u4E0A\u5347\u4F1A\u5E26\u6765\u4EC0\u4E48\u95EE\u9898": "\u{1F3DD}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u5404\u5730\u6C14\u5019\u4E0D\u4E00\u6837": "\u{1F30E}",
  // ── 生命 ────────────────────────────────────────
  "\u51B7\u7684\u65F6\u5019\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u6296": "\u2744\uFE0F",
  "\u4E3A\u4EC0\u4E48\u80FD\u6478\u5230\u8109\u640F": "\u{1F493}",
  "\u5FC3\u810F\u4E3A\u4EC0\u4E48\u4F1A\u4E00\u76F4\u8DF3": "\u{1FAC0}",
  "\u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u8001": "\u{1F9D3}",
  "\u4E3A\u4EC0\u4E48\u8981\u5403\u4E0D\u540C\u79CD\u7C7B\u7684\u98DF\u7269": "\u{1F371}",
  "\u8FD0\u52A8\u540E\u808C\u8089\u4E3A\u4EC0\u4E48\u4F1A\u9178\u75DB": "\u{1F4AA}",
  "\u9AA8\u5934\u662F\u600E\u4E48\u957F\u51FA\u6765\u7684": "\u{1F9B4}",
  "\u4E3A\u4EC0\u4E48\u4EBA\u7684\u8840\u578B\u4E0D\u4E00\u6837": "\u{1F18E}",
  "\u4EBA\u7684\u76AE\u80A4\u4E3A\u4EC0\u4E48\u989C\u8272\u4E0D\u540C": "\u{1F58D}\uFE0F",
  "\u5934\u53D1\u4E3A\u4EC0\u4E48\u6709\u7684\u76F4\u6709\u7684\u5377": "\u{1F481}",
  "\u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u6D41\u773C\u6CEA": "\u{1F622}",
  "\u80CE\u8BB0\u662F\u600E\u4E48\u6765\u7684": "\u{1F516}",
  "\u4F24\u53E3\u5FEB\u597D\u65F6\u4E3A\u4EC0\u4E48\u4F1A\u75D2": "\u{1F3E5}",
  "\u649E\u4E00\u4E0B\u4E3A\u4EC0\u4E48\u4F1A\u9752\u4E00\u5757": "\u{1F7E3}",
  "\u8EAB\u4E0A\u4E3A\u4EC0\u4E48\u4F1A\u957F\u75E3": "\u26AB",
  "\u4E3A\u4EC0\u4E48\u6709\u4EBA\u559D\u725B\u5976\u4F1A\u62C9\u809A\u5B50": "\u{1F95B}",
  "\u4EBA\u6700\u957F\u80FD\u6D3B\u591A\u4E45": "\u{1F382}",
  "\u4E3A\u4EC0\u4E48\u5C0F\u5B69\u5B50\u957F\u5F97\u7279\u522B\u5FEB": "\u{1F4CF}",
  "\u957F\u5927\u540E\u8EAB\u4F53\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u5316": "\u{1F9D1}",
  "\u4EBA\u7684\u4F53\u6E29\u4E3A\u4EC0\u4E48\u662F 37 \u5EA6": "\u{1F321}\uFE0F",
  "\u808C\u8089\u4E3A\u4EC0\u4E48\u4F1A\u6709\u529B\u6C14": "\u{1F3CB}\uFE0F",
  "\u9AA8\u5934\u65AD\u4E86\u4E3A\u4EC0\u4E48\u80FD\u957F\u56DE\u53BB": "\u{1FA9B}",
  "\u4EC0\u4E48\u662F\u514D\u75AB\u529B": "\u{1F6E1}\uFE0F",
  "\u7EC6\u80DE\u662F\u4EC0\u4E48": "\u{1F9EB}",
  "\u57FA\u56E0\u662F\u5E72\u4EC0\u4E48\u7528\u7684": "\u{1F9EC}",
  "\u4E3A\u4EC0\u4E48\u5C0F\u5B69\u957F\u5F97\u50CF\u7238\u7238\u5988\u5988": "\u{1F468}\u200D\u{1F469}\u200D\u{1F467}",
  "\u76AE\u80A4\u4E3A\u4EC0\u4E48\u80FD\u611F\u89C9\u5230\u51B7\u70ED": "\u{1F590}\uFE0F",
  "\u820C\u5934\u662F\u600E\u4E48\u5C1D\u51FA\u5473\u9053\u7684": "\u{1F445}",
  "\u9F3B\u5B50\u662F\u600E\u4E48\u95FB\u5473\u9053\u7684": "\u{1F443}",
  "\u773C\u775B\u662F\u600E\u4E48\u770B\u89C1\u4E1C\u897F\u7684": "\u{1F440}",
  "\u8033\u6735\u662F\u600E\u4E48\u542C\u89C1\u58F0\u97F3\u7684": "\u{1F442}",
  "\u8033\u6735\u4E3A\u4EC0\u4E48\u8FD8\u7BA1\u5E73\u8861": "\u{1F9D8}",
  "\u553E\u6DB2\u6709\u4EC0\u4E48\u7528": "\u{1F924}",
  "\u809D\u810F\u662F\u5E72\u4EC0\u4E48\u7528\u7684": "\u{1FAC1}",
  "\u80BA\u662F\u600E\u4E48\u5DE5\u4F5C\u7684": "\u{1F4A8}",
  "\u80BE\u810F\u662F\u5E72\u4EC0\u4E48\u7528\u7684": "\u{1FAD8}",
  // ── 动物 ────────────────────────────────────────
  "\u732B\u5934\u9E70\u4E3A\u4EC0\u4E48\u665A\u4E0A\u624D\u51FA\u6765": "\u{1F989}",
  "\u5544\u6728\u9E1F\u4E3A\u4EC0\u4E48\u4E0D\u505C\u5730\u5544\u6811": "\u{1F426}",
  "\u9E66\u9E49\u4E3A\u4EC0\u4E48\u4F1A\u8BF4\u8BDD": "\u{1F99C}",
  "\u71D5\u5B50\u4E3A\u4EC0\u4E48\u8981\u98DE\u5230\u5357\u65B9": "\u{1F54A}\uFE0F",
  "\u9E64\u4E3A\u4EC0\u4E48\u4E00\u53EA\u811A\u7AD9\u7740": "\u{1F9A9}",
  "\u9E35\u9E1F\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u98DE": "\u{1F9A4}",
  "\u9E2D\u5B50\u4E3A\u4EC0\u4E48\u4F1A\u6E38\u6CF3": "\u{1F986}",
  "\u9752\u86D9\u4E3A\u4EC0\u4E48\u8981\u51AC\u7720": "\u{1F438}",
  "\u6BDB\u6BDB\u866B\u662F\u600E\u4E48\u53D8\u6210\u8774\u8776\u7684": "\u{1F98B}",
  "\u8749\u4E3A\u4EC0\u4E48\u8981\u8131\u58F3": "\u{1F997}",
  "\u74E2\u866B\u7684\u6591\u70B9\u6709\u4EC0\u4E48\u7528": "\u{1F41E}",
  "\u8708\u86A3\u5230\u5E95\u6709\u591A\u5C11\u6761\u817F": "\u{1F41B}",
  "\u8717\u725B\u4E3A\u4EC0\u4E48\u8981\u80CC\u7740\u58F3": "\u{1F40C}",
  "\u86AF\u8693\u4E3A\u4EC0\u4E48\u5728\u571F\u91CC\u94BB": "\u{1FAB1}",
  "\u8682\u8681\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u8FF7\u8DEF": "\u{1F9ED}",
  "\u72EE\u5B50\u4E3A\u4EC0\u4E48\u7231\u543C\u53EB": "\u{1F981}",
  "\u8001\u864E\u8EAB\u4E0A\u7684\u6761\u7EB9\u6709\u4EC0\u4E48\u7528": "\u{1F42F}",
  "\u6591\u9A6C\u4E3A\u4EC0\u4E48\u6709\u6761\u7EB9": "\u{1F993}",
  "\u7280\u725B\u7684\u89D2\u662F\u5E72\u4EC0\u4E48\u7528\u7684": "\u{1F98F}",
  "\u6CB3\u9A6C\u4E3A\u4EC0\u4E48\u8001\u5F85\u5728\u6C34\u91CC": "\u{1F99B}",
  "\u7334\u5B50\u4E3A\u4EC0\u4E48\u4E92\u76F8\u6574\u7406\u6BDB": "\u{1F412}",
  "\u718A\u51AC\u5929\u4E3A\u4EC0\u4E48\u8981\u7761\u89C9": "\u{1F43B}",
  "\u677E\u9F20\u4E3A\u4EC0\u4E48\u628A\u679C\u5B50\u57CB\u8D77\u6765": "\u{1F43F}\uFE0F",
  "\u523A\u732C\u4E3A\u4EC0\u4E48\u6D51\u8EAB\u662F\u523A": "\u{1F994}",
  "\u732B\u4E3A\u4EC0\u4E48\u559C\u6B22\u6293\u4E1C\u897F": "\u{1F9F6}",
  "\u72D7\u4E3A\u4EC0\u4E48\u5230\u5904\u95FB": "\u{1F443}",
  "\u5154\u5B50\u7684\u8033\u6735\u4E3A\u4EC0\u4E48\u90A3\u4E48\u957F": "\u{1F407}",
  "\u8001\u9F20\u4E3A\u4EC0\u4E48\u603B\u5543\u4E1C\u897F": "\u{1F401}",
  "\u9E1F\u4E3A\u4EC0\u4E48\u80FD\u98DE\u8D77\u6765": "\u{1F985}",
  "\u5C0F\u9E1F\u7AD9\u5728\u7535\u7EBF\u4E0A\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u89E6\u7535": "\u{1F424}",
  "\u9E21\u4E3A\u4EC0\u4E48\u98DE\u4E0D\u9AD8": "\u{1F414}",
  "\u4F01\u9E45\u8D70\u8DEF\u4E3A\u4EC0\u4E48\u6447\u6447\u6446\u6446": "\u{1F6B6}",
  "\u52A8\u7269\u7684\u5C3E\u5DF4\u6709\u4EC0\u4E48\u7528": "\u{1F99D}",
  "\u52A8\u7269\u4E3A\u4EC0\u4E48\u8981\u6210\u7FA4\u751F\u6D3B": "\u{1F9AC}",
  "\u52A8\u7269\u662F\u600E\u4E48\u8FC7\u51AC\u7684": "\u{1F9E3}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u52A8\u7269\u4F1A\u88C5\u6B7B": "\u{1F635}",
  // ── 植物 ────────────────────────────────────────
  "\u690D\u7269\u4E3A\u4EC0\u4E48\u79BB\u4E0D\u5F00\u9633\u5149": "\u2600\uFE0F",
  "\u690D\u7269\u662F\u600E\u4E48\u559D\u6C34\u7684": "\u{1F4A7}",
  "\u53F6\u5B50\u4E0A\u7684\u7EB9\u8DEF\u6709\u4EC0\u4E48\u7528": "\u{1F38B}",
  "\u53F6\u5B50\u4E3A\u4EC0\u4E48\u53C8\u8584\u53C8\u5BBD": "\u{1FAB4}",
  "\u82B1\u4E3A\u4EC0\u4E48\u957F\u5F97\u4E0D\u4E00\u6837": "\u{1F337}",
  "\u82B1\u4E3A\u4EC0\u4E48\u8981\u7ED3\u679C\u5B9E": "\u{1F352}",
  "\u79CD\u5B50\u662F\u600E\u4E48\u65C5\u884C\u7684": "\u{1F9F3}",
  "\u79CD\u5B50\u4E3A\u4EC0\u4E48\u80FD\u7761\u5F88\u591A\u5E74": "\u23F0",
  "\u82D4\u85D3\u4E3A\u4EC0\u4E48\u957F\u5728\u9634\u6E7F\u7684\u5730\u65B9": "\u{1F7E9}",
  "\u4E3A\u4EC0\u4E48\u96E8\u540E\u8611\u83C7\u7279\u522B\u591A": "\u{1F327}\uFE0F",
  "\u7AF9\u5B50\u4E3A\u4EC0\u4E48\u957F\u5F97\u7279\u522B\u5FEB": "\u{1F38D}",
  "\u85E4\u8513\u690D\u7269\u4E3A\u4EC0\u4E48\u8981\u7F20\u7740\u4E1C\u897F": "\u{1FAA2}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u690D\u7269\u4F1A\u5403\u866B\u5B50": "\u{1F578}\uFE0F",
  "\u4ED9\u4EBA\u638C\u7684\u523A\u662F\u53F6\u5B50\u5417": "\u{1F3DC}\uFE0F",
  "\u591A\u8089\u690D\u7269\u4E3A\u4EC0\u4E48\u539A\u539A\u7684": "\u{1F96C}",
  "\u6C34\u91CC\u7684\u690D\u7269\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u70C2": "\u{1F30A}",
  "\u7EA2\u6811\u6797\u4E3A\u4EC0\u4E48\u80FD\u957F\u5728\u6D77\u8FB9": "\u{1F3DD}\uFE0F",
  "\u4E16\u754C\u4E0A\u6700\u9AD8\u7684\u6811\u6709\u591A\u9AD8": "\u{1FA9C}",
  "\u679C\u5B9E\u4E3A\u4EC0\u4E48\u4E94\u989C\u516D\u8272": "\u{1F347}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u690D\u7269\u6709\u6BD2": "\u2620\uFE0F",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u82B1\u5F88\u81ED": "\u{1F922}",
  "\u843D\u53F6\u90FD\u53BB\u54EA\u513F\u4E86": "\u{1F9F9}",
  "\u4E3A\u4EC0\u4E48\u8981\u7ED9\u679C\u6811\u5AC1\u63A5": "\u{1F9EC}",
  "\u690D\u7269\u4E3A\u4EC0\u4E48\u9700\u8981\u80A5\u6599": "\u{1FAA3}",
  "\u4E3A\u4EC0\u4E48\u8981\u7ED9\u6811\u526A\u679D": "\u2702\uFE0F",
  "\u5927\u68DA\u4E3A\u4EC0\u4E48\u80FD\u957F\u51FA\u53CD\u5B63\u8282\u7684\u83DC": "\u26FA",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u6811\u80FD\u6D3B\u51E0\u5343\u5E74": "\u{1F570}\uFE0F",
  "\u6700\u5927\u7684\u82B1\u6709\u591A\u5927": "\u{1F33A}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u6811\u5148\u5F00\u82B1\u540E\u957F\u53F6": "\u{1F33C}",
  "\u4E3A\u4EC0\u4E48\u5272\u8FC7\u7684\u8349\u8FD8\u4F1A\u957F": "\u{1F69C}",
  "\u690D\u7269\u4E3A\u4EC0\u4E48\u671D\u7740\u5149\u957F": "\u{1F526}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u679C\u5B50\u4F1A\u70B8\u5F00": "\u{1F4A3}",
  "\u690D\u7269\u665A\u4E0A\u5728\u505A\u4EC0\u4E48": "\u{1F319}",
  "\u51AC\u5929\u690D\u7269\u53BB\u54EA\u513F\u4E86": "\u2744\uFE0F",
  "\u6811\u76AE\u6709\u4EC0\u4E48\u7528": "\u{1FAB5}",
  "\u4E3A\u4EC0\u4E48\u6709\u4E9B\u690D\u7269\u53EF\u4EE5\u5165\u836F": "\u{1F375}",
  // ── 古生物 ────────────────────────────────────────
  "\u6050\u9F99\u811A\u5370\u80FD\u544A\u8BC9\u6211\u4EEC\u4EC0\u4E48": "\u{1F463}",
  "\u6050\u9F99\u4F1A\u7167\u987E\u5C0F\u6050\u9F99\u5417": "\u{1F9F8}",
  "\u6050\u9F99\u662F\u72EC\u5C45\u8FD8\u662F\u6210\u7FA4\u7684": "\u{1F465}",
  "\u6050\u9F99\u806A\u660E\u5417": "\u{1F9E0}",
  "\u6050\u9F99\u8DD1\u5F97\u6709\u591A\u5FEB": "\u{1F3C3}",
  "\u6050\u9F99\u65F6\u4EE3\u7684\u5929\u6C14\u600E\u4E48\u6837": "\u{1F324}\uFE0F",
  "\u6050\u9F99\u65F6\u4EE3\u6709\u82B1\u8349\u5417": "\u{1F338}",
  "\u6050\u9F99\u4E5F\u4F1A\u751F\u75C5\u5417": "\u{1FA7A}",
  "\u6700\u5927\u7684\u98DF\u8089\u6050\u9F99\u662F\u4EC0\u4E48": "\u{1F40A}",
  "\u6050\u9F99\u7684\u5C3E\u5DF4\u6709\u4EC0\u4E48\u7528": "\u{1F98E}",
  "\u6050\u9F99\u80FD\u542C\u89C1\u58F0\u97F3\u5417": "\u{1F442}",
  "\u6050\u9F99\u7684\u76AE\u80A4\u957F\u4EC0\u4E48\u6837": "\u{1FAA8}",
  "\u6050\u9F99\u86CB\u6709\u591A\u5927": "\u{1F95A}",
  "\u54EA\u91CC\u6700\u5BB9\u6613\u6316\u5230\u6050\u9F99\u5316\u77F3": "\u26CF\uFE0F",
  "\u9664\u4E86\u9AA8\u5934\u8FD8\u80FD\u53D8\u6210\u5316\u77F3\u5417": "\u{1F342}",
  "\u6050\u9F99\u65F6\u4EE3\u7684\u6D77\u91CC\u6709\u4EC0\u4E48": "\u{1F419}",
  "\u7FFC\u9F99\u6709\u591A\u5927": "\u{1F6E9}\uFE0F",
  "\u9C7C\u9F99\u662F\u4EC0\u4E48\u52A8\u7269": "\u{1F42C}",
  "\u86C7\u9888\u9F99\u7684\u8116\u5B50\u4E3A\u4EC0\u4E48\u90A3\u4E48\u957F": "\u{1F40D}",
  "\u731B\u72B8\u8C61\u957F\u4EC0\u4E48\u6837": "\u{1F418}",
  "\u5927\u5730\u61D2\u6709\u591A\u5927": "\u{1F9A5}",
  "\u6E21\u6E21\u9E1F\u662F\u600E\u4E48\u706D\u7EDD\u7684": "\u{1F9A4}",
  "\u6050\u9F99\u65F6\u4EE3\u6709\u54FA\u4E73\u52A8\u7269\u5417": "\u{1F42D}",
  "\u4EBA\u7C7B\u662F\u4EC0\u4E48\u65F6\u5019\u51FA\u73B0\u7684": "\u{1F9D1}",
  "\u6211\u4EEC\u7684\u7956\u5148\u662F\u4EC0\u4E48\u6837\u5B50\u7684": "\u{1F464}",
  "\u4E09\u53F6\u866B\u4E3A\u4EC0\u4E48\u6D88\u5931\u4E86": "\u{1F990}",
  "\u83CA\u77F3\u548C\u9E66\u9E49\u87BA\u662F\u4E00\u5BB6\u5417": "\u{1F300}",
  "\u8154\u68D8\u9C7C\u4E3A\u4EC0\u4E48\u53EB\u6D3B\u5316\u77F3": "\u{1F41F}",
  "\u6050\u9F99\u706D\u7EDD\u540E\u53D1\u751F\u4E86\u4EC0\u4E48": "\u{1F30D}",
  "\u4E3A\u4EC0\u4E48\u54FA\u4E73\u52A8\u7269\u80FD\u6D3B\u4E0B\u6765": "\u{1F439}",
  "\u9E1F\u7C7B\u662F\u6050\u9F99\u7684\u540E\u4EE3\u5417": "\u{1F54A}\uFE0F",
  "\u5316\u77F3\u80FD\u544A\u8BC9\u6211\u4EEC\u4EC0\u4E48": "\u{1F50D}",
  "\u51B0\u91CC\u6316\u51FA\u7684\u731B\u72B8\u8C61\u4E3A\u4EC0\u4E48\u8FD8\u5B8C\u597D": "\u{1F9CA}",
  "\u79D1\u5B66\u5BB6\u662F\u600E\u4E48\u6316\u5316\u77F3\u7684": "\u{1F528}",
  "\u600E\u4E48\u77E5\u9053\u5316\u77F3\u6709\u591A\u5C11\u5C81": "\u{1F4C6}",
  "\u4E3A\u4EC0\u4E48\u5316\u77F3\u5E38\u5E38\u4E0D\u5B8C\u6574": "\u{1F9E9}",
  // ── 医学 ────────────────────────────────────────
  "\u4E3A\u4EC0\u4E48\u8981\u5B9A\u671F\u770B\u7259\u533B": "\u{1F9B7}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u6D41\u9F3B\u8840": "\u{1F443}",
  "\u649E\u5230\u5934\u4E3A\u4EC0\u4E48\u4F1A\u9F13\u5305": "\u{1F9E0}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u4E2D\u6691": "\u{1F975}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u751F\u51BB\u75AE": "\u{1F9CA}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u62BD\u7B4B": "\u{1F9B5}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u8D2B\u8840": "\u{1FAC0}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u4EBA\u4F1A\u54EE\u5598": "\u{1F4A8}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u54B3\u55FD": "\u{1FAC1}",
  "\u611F\u5192\u65F6\u4E3A\u4EC0\u4E48\u8981\u591A\u559D\u6C34": "\u{1F4A7}",
  "\u53D1\u70E7\u65F6\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u6296": "\u{1F321}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u8981\u5403\u65E9\u996D": "\u{1F96A}",
  "\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u6311\u98DF": "\u{1F957}",
  "\u4E3A\u4EC0\u4E48\u7CD6\u5403\u591A\u4E86\u4E0D\u597D": "\u{1F36D}",
  "\u6652\u592A\u9633\u5BF9\u8EAB\u4F53\u6709\u4EC0\u4E48\u597D\u5904": "\u2600\uFE0F",
  "\u4E3A\u4EC0\u4E48\u8981\u65E9\u7761\u65E9\u8D77": "\u{1F305}",
  "\u4E3A\u4EC0\u4E48\u8981\u5750\u7AEF\u6B63": "\u{1FA91}",
  "\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u5728\u6697\u5904\u770B\u4E66": "\u{1F311}",
  "\u770B\u5C4F\u5E55\u4E3A\u4EC0\u4E48\u8981\u4FDD\u6301\u8DDD\u79BB": "\u{1F4BB}",
  "\u624B\u6307\u4E3A\u4EC0\u4E48\u4F1A\u957F\u5012\u523A": "\u270B",
  "\u51AC\u5929\u76AE\u80A4\u4E3A\u4EC0\u4E48\u4F1A\u5E72\u88C2": "\u{1F9F4}",
  "\u868A\u5B50\u54AC\u4E86\u4E3A\u4EC0\u4E48\u4F1A\u75D2": "\u{1F99F}",
  "\u88AB\u871C\u8702\u8707\u4E86\u4E3A\u4EC0\u4E48\u4F1A\u80BF": "\u{1F41D}",
  "\u4E3A\u4EC0\u4E48\u75AB\u82D7\u8981\u653E\u5728\u51B0\u7BB1\u91CC": "\u2744\uFE0F",
  "\u4E3A\u4EC0\u4E48\u533B\u751F\u8981\u6234\u53E3\u7F69": "\u{1F468}\u200D\u2695\uFE0F",
  "\u751F\u75C5\u4E3A\u4EC0\u4E48\u8981\u5F85\u5728\u5BB6\u91CC": "\u{1F3E0}",
  "\u7EC6\u83CC\u548C\u75C5\u6BD2\u6709\u4EC0\u4E48\u4E0D\u540C": "\u{1F9A0}",
  "\u6297\u751F\u7D20\u662F\u5E72\u4EC0\u4E48\u7528\u7684": "\u{1F9EB}",
  "\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u968F\u4FBF\u5403\u836F": "\u26A0\uFE0F",
  "\u5403\u836F\u4E3A\u4EC0\u4E48\u8981\u6309\u65F6\u6309\u91CF": "\u23F0",
  "\u4F20\u67D3\u75C5\u662F\u600E\u4E48\u4F20\u5F00\u7684": "\u{1F310}",
  "\u624B\u672F\u524D\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u5403\u4E1C\u897F": "\u{1F37D}\uFE0F",
  "\u505A\u624B\u672F\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u75BC": "\u{1F4A4}",
  "\u533B\u751F\u4E3A\u4EC0\u4E48\u8981\u91CF\u8840\u538B": "\u{1F493}",
  "\u4E3A\u4EC0\u4E48\u8981\u52E4\u526A\u6307\u7532": "\u2702\uFE0F",
  "\u53D7\u4F24\u4E3A\u4EC0\u4E48\u4F1A\u7559\u75A4": "\u{1F9F5}",
  // ── 海洋 ────────────────────────────────────────
  "\u6D77\u5E95\u4E5F\u6709\u68EE\u6797\u5417": "\u{1F333}",
  "\u6DF1\u6D77\u52A8\u7269\u4E3A\u4EC0\u4E48\u957F\u5F97\u5F88\u5947\u602A": "\u{1F47E}",
  "\u6DF1\u6D77\u7684\u538B\u529B\u6709\u591A\u5927": "\u{1F5DC}\uFE0F",
  "\u6F5C\u6C34\u5458\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u4E00\u4E0B\u5B50\u6D6E\u4E0A\u6765": "\u2B06\uFE0F",
  "\u6D77\u5E95\u7684\u70ED\u6CC9\u662F\u4EC0\u4E48": "\u26F2",
  "\u6D77\u6C9F\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u{1F3D4}\uFE0F",
  "\u6D77\u6D0B\u4E3A\u4EC0\u4E48\u5BF9\u6211\u4EEC\u5F88\u91CD\u8981": "\u{1F310}",
  "\u6D77\u9F9F\u4E3A\u4EC0\u4E48\u8981\u56DE\u5230\u51FA\u751F\u7684\u6C99\u6EE9": "\u{1F422}",
  "\u6D77\u9F9F\u80FD\u6D3B\u591A\u4E45": "\u23F3",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u9C7C\u4F1A\u653E\u7535": "\u26A1",
  "\u6BD4\u76EE\u9C7C\u7684\u773C\u775B\u4E3A\u4EC0\u4E48\u957F\u5728\u4E00\u8FB9": "\u{1F440}",
  "\u9C7C\u4E3A\u4EC0\u4E48\u8981\u957F\u9014\u6D04\u6E38": "\u{1F504}",
  "\u9C91\u9C7C\u4E3A\u4EC0\u4E48\u8981\u6E38\u56DE\u4E0A\u6E38": "\u{1F3CA}",
  "\u6D77\u9A6C\u662F\u9C7C\u5417": "\u{1F434}",
  "\u6D77\u9A6C\u5B9D\u5B9D\u4E3A\u4EC0\u4E48\u662F\u7238\u7238\u751F\u7684": "\u{1F476}",
  "\u51B0\u5C71\u662F\u600E\u4E48\u6765\u7684": "\u{1F9CA}",
  "\u6D77\u8C61\u7684\u957F\u7259\u6709\u4EC0\u4E48\u7528": "\u{1F9AD}",
  "\u6D77\u736D\u4E3A\u4EC0\u4E48\u7528\u77F3\u5934\u7838\u8D1D\u58F3": "\u{1F9A6}",
  "\u9CB8\u9C7C\u4E3A\u4EC0\u4E48\u8981\u957F\u9014\u8FC1\u5F99": "\u{1F5FA}\uFE0F",
  "\u9CB8\u9C7C\u662F\u600E\u4E48\u7761\u89C9\u7684": "\u{1F6CF}\uFE0F",
  "\u9CB8\u9C7C\u4E3A\u4EC0\u4E48\u4F1A\u5531\u6B4C": "\u{1F3B6}",
  "\u6D77\u8C5A\u4E3A\u4EC0\u4E48\u559C\u6B22\u8DDF\u7740\u8239\u6E38": "\u{1F6E5}\uFE0F",
  "\u73CA\u745A\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u767D": "\u2B1C",
  "\u5C0F\u4E11\u9C7C\u4E3A\u4EC0\u4E48\u4F4F\u5728\u6D77\u8475\u91CC": "\u{1F33A}",
  "\u6D77\u53C2\u4E3A\u4EC0\u4E48\u4F1A\u4E22\u6389\u5185\u810F": "\u{1F952}",
  "\u8D1D\u58F3\u4E3A\u4EC0\u4E48\u4E00\u5708\u4E00\u5708\u957F\u5927": "\u{1F40C}",
  "\u6D77\u91CC\u4E3A\u4EC0\u4E48\u4F1A\u53D1\u5149": "\u2728",
  "\u8D64\u6F6E\u662F\u600E\u4E48\u56DE\u4E8B": "\u{1F7E0}",
  "\u6D77\u6D0B\u91CC\u7684\u5851\u6599\u5783\u573E\u6709\u591A\u53EF\u6015": "\u{1F964}",
  "\u6211\u4EEC\u53EF\u4EE5\u600E\u4E48\u4FDD\u62A4\u6D77\u6D0B": "\u{1F91D}",
  "\u4EBA\u662F\u600E\u4E48\u4E0B\u5230\u6DF1\u6D77\u7684": "\u{1F6F3}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u6D77\u8FB9\u590F\u5929\u6BD4\u8F83\u51C9\u5FEB": "\u{1F3D6}\uFE0F",
  "\u6D77\u9762\u4E3A\u4EC0\u4E48\u4E0D\u662F\u5E73\u7684": "\u3030\uFE0F",
  "\u6D77\u5578\u662F\u600E\u4E48\u5F62\u6210\u7684": "\u26A0\uFE0F",
  "\u6D77\u91CC\u7684\u8239\u4E3A\u4EC0\u4E48\u5BB9\u6613\u9508": "\u2693",
  "\u706F\u5854\u662F\u5E72\u4EC0\u4E48\u7528\u7684": "\u{1F5FC}",
  // ── 大脑与认知 ────────────────────────────────────────
  "\u5C0F\u5B69\u7684\u5927\u8111\u662F\u600E\u4E48\u957F\u5927\u7684": "\u{1F9D2}",
  "\u5927\u8111\u6709\u591A\u5927": "\u{1F9E0}",
  "\u5927\u8111\u4F1A\u7D2F\u5417": "\u{1F50B}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u4EBA\u8BB0\u6027\u7279\u522B\u597D": "\u{1F3C6}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u8D70\u795E": "\u{1F388}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u4E8B\u6C38\u8FDC\u5FD8\u4E0D\u4E86": "\u{1F4BE}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u7D27\u5F20": "\u{1F630}",
  "\u4E3A\u4EC0\u4E48\u7D27\u5F20\u65F6\u8111\u5B50\u4F1A\u4E00\u7247\u7A7A\u767D": "\u{1F32B}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u6DF1\u547C\u5438\u80FD\u8BA9\u4EBA\u5E73\u9759\u4E0B\u6765": "\u{1F32C}\uFE0F",
  "\u4EBA\u4E3A\u4EC0\u4E48\u4F1A\u751F\u6C14": "\u{1F620}",
  "\u751F\u6C14\u65F6\u4E3A\u4EC0\u4E48\u4F1A\u8138\u7EA2\u5FC3\u8DF3": "\u2764\uFE0F",
  "\u4E3A\u4EC0\u4E48\u97F3\u4E50\u4F1A\u8BA9\u4EBA\u8D77\u9E21\u76AE\u7599\u7629": "\u{1F3B8}",
  "\u7B11\u4E3A\u4EC0\u4E48\u4F1A\u4F20\u67D3": "\u{1F602}",
  "\u4E3A\u4EC0\u4E48\u6709\u4EBA\u662F\u591C\u732B\u5B50": "\u{1F989}",
  "\u4EC0\u4E48\u662F\u751F\u7269\u949F": "\u{1F550}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u8BF4\u68A6\u8BDD": "\u{1F4AC}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u7761\u4E0D\u7740\u89C9": "\u{1F6CC}",
  "\u4E3A\u4EC0\u4E48\u8FD0\u52A8\u8BA9\u8111\u5B50\u66F4\u7075\u5149": "\u{1F3C3}",
  "\u4E3A\u4EC0\u4E48\u505A\u559C\u6B22\u7684\u4E8B\u4F1A\u5FD8\u8BB0\u65F6\u95F4": "\u231B",
  "\u4E3A\u4EC0\u4E48\u5B66\u65B0\u4E1C\u897F\u7279\u522B\u8D39\u8111\u5B50": "\u{1F4DA}",
  "\u4E3A\u4EC0\u4E48\u5C0F\u5B9D\u5B9D\u8981\u7761\u90A3\u4E48\u4E45": "\u{1F37C}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u4EBA\u5206\u4E0D\u6E05\u989C\u8272": "\u{1F7E2}",
  "\u4E3A\u4EC0\u4E48\u773C\u775B\u4E5F\u4F1A\u88AB\u6B3A\u9A97": "\u{1F5BC}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u80FD\u4E00\u773C\u8BA4\u51FA\u719F\u4EBA\u7684\u8138": "\u{1F465}",
  "\u4E3A\u4EC0\u4E48\u7B2C\u4E00\u5370\u8C61\u90A3\u4E48\u91CD\u8981": "\u{1F44B}",
  "\u4E3A\u4EC0\u4E48\u4F1A\u8DDF\u7740\u5927\u5BB6\u4E00\u8D77\u505A": "\u{1FAC2}",
  "\u4E3A\u4EC0\u4E48\u8D8A\u60F3\u8D8A\u5BB3\u6015": "\u{1F631}",
  "\u4E3A\u4EC0\u4E48\u9009\u62E9\u592A\u591A\u53CD\u800C\u66F4\u96BE\u51B3\u5B9A": "\u{1F92F}",
  "\u4E3A\u4EC0\u4E48\u574F\u4E60\u60EF\u90A3\u4E48\u96BE\u6539\u6389": "\u26D3\uFE0F",
  "\u4E3A\u4EC0\u4E48\u6709\u5956\u52B1\u4F1A\u66F4\u6709\u52A8\u529B": "\u{1F381}",
  "\u4E3A\u4EC0\u4E48\u628A\u5927\u4EFB\u52A1\u62C6\u5F00\u4F1A\u66F4\u5BB9\u6613": "\u{1F4E6}",
  "\u4E3A\u4EC0\u4E48\u5B89\u9759\u7684\u5730\u65B9\u66F4\u5BB9\u6613\u4E13\u5FC3": "\u{1F92B}",
  "\u4E3A\u4EC0\u4E48\u6559\u522B\u4EBA\u4F1A\u8BB0\u5F97\u66F4\u7262": "\u{1F469}\u200D\u{1F3EB}",
  "\u4E3A\u4EC0\u4E48\u6709\u7684\u4EBA\u5929\u751F\u4E50\u89C2": "\u{1F60A}",
  "\u5927\u4EBA\u4E3A\u4EC0\u4E48\u4E5F\u4F1A\u5FD8\u4E8B": "\u{1F4DD}",
  "\u5927\u8111\u8D8A\u7528\u8D8A\u806A\u660E\u5417": "\u{1F4A1}",
  // ── 能源与环境 ────────────────────────────────────────
  "\u8282\u80FD\u706F\u4E3A\u4EC0\u4E48\u7701\u7535": "\u{1F505}",
  "\u722C\u697C\u68AF\u4E3A\u4EC0\u4E48\u66F4\u73AF\u4FDD": "\u{1FA9C}",
  "\u5C11\u5403\u8089\u5BF9\u73AF\u5883\u6709\u5E2E\u52A9\u5417": "\u{1F969}",
  "\u672C\u5730\u98DF\u7269\u4E3A\u4EC0\u4E48\u66F4\u73AF\u4FDD": "\u{1F955}",
  "\u4E3A\u4EC0\u4E48\u4E1C\u897F\u574F\u4E86\u8981\u5148\u4FEE": "\u{1F527}",
  "\u4E3A\u4EC0\u4E48\u8981\u4EA4\u6362\u548C\u6350\u8D60\u65E7\u7269": "\u{1F932}",
  "\u9A91\u81EA\u884C\u8F66\u6709\u4EC0\u4E48\u597D\u5904": "\u{1F6B2}",
  "\u5750\u516C\u4EA4\u4E3A\u4EC0\u4E48\u6BD4\u5F00\u8F66\u73AF\u4FDD": "\u{1F68C}",
  "\u9AD8\u94C1\u4E3A\u4EC0\u4E48\u6BD4\u98DE\u673A\u66F4\u73AF\u4FDD": "\u{1F684}",
  "\u4EC0\u4E48\u662F\u7EFF\u8272\u5EFA\u7B51": "\u{1F3E2}",
  "\u5C4B\u9876\u79CD\u8349\u6709\u4EC0\u4E48\u7528": "\u{1F33F}",
  "\u4E3A\u4EC0\u4E48\u8981\u4FDD\u62A4\u871C\u8702": "\u{1F41D}",
  "\u4E3A\u4EC0\u4E48\u8981\u4FDD\u62A4\u9CA8\u9C7C": "\u{1F988}",
  "\u4E3A\u4EC0\u4E48\u7269\u79CD\u6D88\u5931\u5F88\u5371\u9669": "\u{1F995}",
  "\u4EC0\u4E48\u662F\u78B3\u4E2D\u548C": "\u{1F331}",
  "\u4EC0\u4E48\u662F\u78B3\u8DB3\u8FF9": "\u{1F463}",
  "\u6E29\u5BA4\u6C14\u4F53\u662F\u600E\u4E48\u8BA9\u5730\u7403\u53D8\u6696\u7684": "\u{1F32B}\uFE0F",
  "\u81ED\u6C27\u5C42\u7A7A\u6D1E\u662F\u600E\u4E48\u56DE\u4E8B": "\u{1F573}\uFE0F",
  "\u96FE\u973E\u662F\u600E\u4E48\u6765\u7684": "\u{1F301}",
  "\u7A7A\u6C14\u6C61\u67D3\u4ECE\u54EA\u91CC\u6765": "\u{1F4A8}",
  "\u566A\u97F3\u4E5F\u662F\u4E00\u79CD\u6C61\u67D3\u5417": "\u{1F50A}",
  "\u4EC0\u4E48\u662F\u5149\u6C61\u67D3": "\u{1F303}",
  "\u6C61\u6C34\u662F\u600E\u4E48\u53D8\u5E72\u51C0\u7684": "\u{1F9EA}",
  "\u571F\u58E4\u88AB\u7834\u574F\u4E86\u4F1A\u600E\u6837": "\u{1F7EB}",
  "\u780D\u6811\u4E3A\u4EC0\u4E48\u4F1A\u52A0\u5267\u53D8\u6696": "\u{1FA93}",
  "\u4EC0\u4E48\u662F\u53EF\u6301\u7EED\u53D1\u5C55": "\u{1F30D}",
  "\u5C0F\u670B\u53CB\u80FD\u4E3A\u5730\u7403\u505A\u4E9B\u4EC0\u4E48": "\u{1F64B}",
  "\u4E3A\u4EC0\u4E48\u8981\u53D1\u5C55\u53EF\u518D\u751F\u80FD\u6E90": "\u{1F31E}",
  "\u592A\u9633\u80FD\u677F\u4E3A\u4EC0\u4E48\u8981\u671D\u5411\u592A\u9633": "\u{1F506}",
  "\u98CE\u529B\u53D1\u7535\u673A\u4E3A\u4EC0\u4E48\u6709\u4E09\u4E2A\u53F6\u7247": "\u{1F32C}\uFE0F",
  "\u6C34\u575D\u5BF9\u9C7C\u6709\u4EC0\u4E48\u5F71\u54CD": "\u{1F41F}",
  "\u6C22\u6C14\u4E5F\u80FD\u5F53\u71C3\u6599\u5417": "\u26FD",
  "\u5783\u573E\u90FD\u53BB\u54EA\u513F\u4E86": "\u{1F6AE}",
  "\u53A8\u4F59\u5783\u573E\u600E\u4E48\u53D8\u6210\u80A5\u6599": "\u{1F342}",
  "\u65E7\u8863\u670D\u4E5F\u80FD\u56DE\u6536\u5417": "\u{1F45A}",
  "\u4E3A\u4EC0\u4E48\u8981\u62D2\u7EDD\u8FC7\u5EA6\u5305\u88C5": "\u{1F380}",
  // ── 建筑与交通 ────────────────────────────────────────
  "\u623F\u5B50\u4E3A\u4EC0\u4E48\u8981\u7559\u7A97\u6237": "\u{1FA9F}",
  "\u9AD8\u697C\u4E3A\u4EC0\u4E48\u8FD8\u8981\u6709\u697C\u68AF": "\u{1FA9C}",
  "\u4E3A\u4EC0\u4E48\u8981\u6709\u6D88\u9632\u901A\u9053": "\u{1F6A8}",
  "\u9AD8\u697C\u4E3A\u4EC0\u4E48\u8981\u88C5\u907F\u96F7\u9488": "\u26A1",
  "\u4E3A\u4EC0\u4E48\u6865\u9762\u8981\u7559\u7F1D": "\u2796",
  "\u6865\u4E0A\u4E3A\u4EC0\u4E48\u8981\u6709\u680F\u6746": "\u{1F6A7}",
  "\u96A7\u9053\u91CC\u4E3A\u4EC0\u4E48\u8981\u6709\u901A\u98CE\u53E3": "\u{1F4A8}",
  "\u9AD8\u94C1\u5EA7\u4F4D\u4E3A\u4EC0\u4E48\u6CA1\u6709\u5B89\u5168\u5E26": "\u{1F685}",
  "\u9AD8\u94C1\u8F66\u7A97\u4E3A\u4EC0\u4E48\u6253\u4E0D\u5F00": "\u{1F686}",
  "\u98DE\u673A\u7A97\u6237\u4E3A\u4EC0\u4E48\u662F\u5706\u89D2\u7684": "\u{1F535}",
  "\u5750\u98DE\u673A\u4E3A\u4EC0\u4E48\u8981\u8C03\u6210\u98DE\u884C\u6A21\u5F0F": "\u{1F4F1}",
  "\u98DE\u673A\u4E3A\u4EC0\u4E48\u8981\u6392\u961F\u8D77\u98DE": "\u{1F6E9}\uFE0F",
  "\u673A\u573A\u4E3A\u4EC0\u4E48\u8981\u5B89\u68C0": "\u{1F6C3}",
  "\u6C7D\u8F66\u4E3A\u4EC0\u4E48\u8981\u6709\u540E\u89C6\u955C": "\u{1FA9E}",
  "\u5B89\u5168\u6C14\u56CA\u6709\u4EC0\u4E48\u7528": "\u{1F4A5}",
  "\u9A6C\u8DEF\u4E0A\u4E3A\u4EC0\u4E48\u8981\u6709\u6591\u9A6C\u7EBF": "\u{1F6B8}",
  "\u9A6C\u8DEF\u4E3A\u4EC0\u4E48\u8981\u9650\u901F": "\u23F1\uFE0F",
  "\u9A91\u6469\u6258\u8F66\u4E3A\u4EC0\u4E48\u8981\u6234\u5934\u76D4": "\u{1FA96}",
  "\u81EA\u884C\u8F66\u4E3A\u4EC0\u4E48\u8981\u6709\u8F66\u94C3": "\u{1F6CE}\uFE0F",
  "\u665A\u4E0A\u9A91\u8F66\u4E3A\u4EC0\u4E48\u8981\u88C5\u53CD\u5149\u677F": "\u{1F31F}",
  "\u8239\u8EAB\u4E0A\u4E3A\u4EC0\u4E48\u6709\u523B\u5EA6\u7EBF": "\u{1F4CF}",
  "\u6E2F\u53E3\u4E3A\u4EC0\u4E48\u5EFA\u5728\u5F2F\u8FDB\u53BB\u7684\u6D77\u6E7E": "\u2693",
  "\u4E3A\u4EC0\u4E48\u8981\u5F00\u51FF\u8FD0\u6CB3": "\u{1F6F6}",
  "\u73AF\u5C9B\u6709\u4EC0\u4E48\u7528": "\u{1F504}",
  "\u9A6C\u8DEF\u4E0A\u4E3A\u4EC0\u4E48\u8981\u88C5\u8DEF\u706F": "\u{1F3EE}",
  "\u4E3A\u4EC0\u4E48\u8981\u4FEE\u4EBA\u884C\u9053": "\u{1F6B6}",
  "\u5C4B\u6A90\u4E3A\u4EC0\u4E48\u8981\u4F38\u51FA\u6765": "\u26F1\uFE0F",
  "\u6C34\u4E0A\u7684\u623F\u5B50\u662F\u600E\u4E48\u76D6\u7684": "\u{1F3D8}\uFE0F",
  "\u8499\u53E4\u5305\u4E3A\u4EC0\u4E48\u662F\u5706\u5F62\u7684": "\u{1F6D6}",
  "\u4E3A\u4EC0\u4E48\u6709\u4EBA\u4F4F\u5728\u7A91\u6D1E\u91CC": "\u{1F573}\uFE0F",
  "\u623F\u5B50\u4E3A\u4EC0\u4E48\u8981\u671D\u5357\u5EFA": "\u{1F9ED}",
  "\u5730\u94C1\u7AD9\u4E3A\u4EC0\u4E48\u88C5\u5C4F\u853D\u95E8": "\u{1F68A}",
  "\u9A6C\u8DEF\u4E0A\u4E3A\u4EC0\u4E48\u8981\u7ACB\u8DEF\u724C": "\u{1FAA7}",
  "\u57CE\u5E02\u5730\u4E0B\u6709\u4EC0\u4E48": "\u{1F578}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u8981\u4FEE\u4EBA\u884C\u5929\u6865": "\u{1F3D7}\uFE0F",
  "\u8DEF\u9762\u4E0A\u7684\u6807\u7EBF\u6709\u4EC0\u4E48\u7528": "\u{1F58D}\uFE0F",
  // ── 航空与航天 ────────────────────────────────────────
  "\u98DE\u673A\u5728\u7A7A\u4E2D\u662F\u600E\u4E48\u8F6C\u5F2F\u7684": "\u21A9\uFE0F",
  "\u98DE\u673A\u4E3A\u4EC0\u4E48\u8981\u98DE\u5230\u4E00\u4E07\u7C73\u9AD8": "\u26C5",
  "\u98DE\u673A\u8D77\u98DE\u4E3A\u4EC0\u4E48\u8981\u8DD1\u90A3\u4E48\u957F": "\u{1F6E3}\uFE0F",
  "\u5750\u98DE\u673A\u4E3A\u4EC0\u4E48\u4F1A\u8033\u6735\u5835": "\u{1F442}",
  "\u5750\u98DE\u673A\u4E3A\u4EC0\u4E48\u8981\u5012\u65F6\u5DEE": "\u{1F310}",
  "\u5750\u98DE\u673A\u4E3A\u4EC0\u4E48\u8981\u7CFB\u5B89\u5168\u5E26": "\u{1F397}\uFE0F",
  "\u5929\u4E0A\u7684\u98DE\u673A\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u76F8\u649E": "\u{1F6A7}",
  "\u51AC\u5929\u98DE\u673A\u4E3A\u4EC0\u4E48\u8981\u9664\u51B0": "\u{1F9F9}",
  "\u76F4\u5347\u673A\u4E3A\u4EC0\u4E48\u80FD\u505C\u5728\u7A7A\u4E2D": "\u{1F681}",
  "\u6ED1\u7FD4\u673A\u6CA1\u6709\u53D1\u52A8\u673A\u4E3A\u4EC0\u4E48\u80FD\u98DE": "\u{1FA81}",
  "\u98DE\u673A\u540E\u9762\u4E3A\u4EC0\u4E48\u6709\u4E00\u6761\u767D\u7EBF": "\u2601\uFE0F",
  "\u98DE\u673A\u80FD\u98DE\u5F97\u6BD4\u58F0\u97F3\u5FEB\u5417": "\u{1F50A}",
  "\u706B\u7BAD\u70E7\u7684\u662F\u4EC0\u4E48\u71C3\u6599": "\u26FD",
  "\u706B\u7BAD\u53D1\u5C04\u4E3A\u4EC0\u4E48\u8981\u5012\u8BA1\u65F6": "\u23F2\uFE0F",
  "\u706B\u7BAD\u53D1\u5C04\u573A\u4E3A\u4EC0\u4E48\u9009\u5728\u6D77\u8FB9": "\u{1F3D6}\uFE0F",
  "\u5B87\u822A\u5458\u4E3A\u4EC0\u4E48\u8981\u63A5\u53D7\u90A3\u4E48\u591A\u8BAD\u7EC3": "\u{1F3CB}\uFE0F",
  "\u5B87\u822A\u5458\u5728\u592A\u7A7A\u600E\u4E48\u6D17\u6FA1": "\u{1F9FC}",
  "\u5B87\u822A\u5458\u5728\u592A\u7A7A\u600E\u4E48\u4E0A\u5395\u6240": "\u{1F6BD}",
  "\u5B87\u822A\u5458\u5728\u592A\u7A7A\u5403\u4EC0\u4E48": "\u{1F371}",
  "\u5B87\u822A\u5458\u4E3A\u4EC0\u4E48\u8981\u5728\u592A\u7A7A\u953B\u70BC": "\u{1F3C3}",
  "\u592A\u7A7A\u884C\u8D70\u6709\u591A\u5371\u9669": "\u{1F6A8}",
  "\u5B87\u822A\u670D\u4E3A\u4EC0\u4E48\u662F\u767D\u8272\u7684": "\u{1F97C}",
  "\u6708\u7403\u4E0A\u7684\u811A\u5370\u4E3A\u4EC0\u4E48\u4E0D\u4F1A\u6D88\u5931": "\u{1F463}",
  "\u5728\u6708\u7403\u4E0A\u80FD\u770B\u5230\u957F\u57CE\u5417": "\u{1F9F1}",
  "\u4EBA\u7C7B\u4E3A\u4EC0\u4E48\u5148\u53BB\u6708\u7403": "\u{1F316}",
  "\u4E3A\u4EC0\u4E48\u8981\u7528\u673A\u5668\u4EBA\u53BB\u706B\u661F": "\u{1F916}",
  "\u63A2\u6D4B\u5668\u662F\u600E\u4E48\u5728\u706B\u661F\u7740\u9646\u7684": "\u{1F6EC}",
  "\u53BB\u706B\u661F\u4E3A\u4EC0\u4E48\u8981\u98DE\u90A3\u4E48\u4E45": "\u23F3",
  "\u4E3A\u4EC0\u4E48\u5BFC\u822A\u8981\u7528\u536B\u661F": "\u{1F9ED}",
  "\u5317\u6597\u536B\u661F\u662F\u5E72\u4EC0\u4E48\u7684": "\u{1F4F6}",
  "\u79CD\u5B50\u5230\u592A\u7A7A\u4F1A\u53D8\u5417": "\u{1F331}",
  "\u592A\u7A7A\u91CC\u80FD\u505A\u54EA\u4E9B\u5B9E\u9A8C": "\u2697\uFE0F",
  "\u666E\u901A\u4EBA\u80FD\u53BB\u592A\u7A7A\u5417": "\u{1F3AB}",
  "\u6211\u4EEC\u4E3A\u4EC0\u4E48\u8981\u63A2\u7D22\u592A\u7A7A": "\u{1F52D}",
  "\u706B\u7BAD\u53D1\u5C04\u65F6\u4E3A\u4EC0\u4E48\u8981\u55B7\u90A3\u4E48\u591A\u6C34": "\u{1F4A6}",
  "\u98DE\u8239\u8FD4\u56DE\u65F6\u4E3A\u4EC0\u4E48\u4F1A\u53D8\u6210\u4E00\u4E2A\u706B\u7403": "\u{1F525}",
  // ── 文化 ────────────────────────────────────────
  "\u4E2D\u56FD\u7ED3\u6709\u4EC0\u4E48\u5BD3\u610F": "\u{1FAA2}",
  "\u8FC7\u5E74\u4E3A\u4EC0\u4E48\u8981\u62DC\u5E74": "\u{1F64F}",
  "\u798F\u5B57\u4E3A\u4EC0\u4E48\u8981\u5012\u7740\u8D34": "\u{1F004}",
  "\u8FC7\u5E74\u4E3A\u4EC0\u4E48\u8981\u7A7F\u65B0\u8863\u670D": "\u{1F9E5}",
  "\u95E8\u4E0A\u4E3A\u4EC0\u4E48\u8981\u8D34\u95E8\u795E": "\u{1F6E1}\uFE0F",
  "\u814A\u6708\u4E8C\u5341\u4E09\u4E3A\u4EC0\u4E48\u8981\u796D\u7076": "\u{1F373}",
  "\u814A\u516B\u8282\u4E3A\u4EC0\u4E48\u8981\u559D\u814A\u516B\u7CA5": "\u{1F963}",
  "\u4E03\u5915\u8282\u662F\u600E\u4E48\u6765\u7684": "\u{1F491}",
  "\u8FC7\u751F\u65E5\u4E3A\u4EC0\u4E48\u8981\u5403\u957F\u5BFF\u9762": "\u{1F35D}",
  "\u7ED3\u5A5A\u4E3A\u4EC0\u4E48\u8981\u8D34\u559C\u5B57": "\u{1F492}",
  "\u4E3A\u4EC0\u4E48\u4E0D\u80FD\u9001\u949F\u505A\u793C\u7269": "\u{1F570}\uFE0F",
  "\u4E3A\u4EC0\u4E48\u4E2D\u56FD\u4EBA\u559C\u6B22\u6570\u5B57 8": "8\uFE0F\u20E3",
  "\u4E2D\u56FD\u4EBA\u4E3A\u4EC0\u4E48\u559C\u6B22\u7EA2\u8272": "\u{1F7E5}",
  "\u8FC7\u5E74\u4E3A\u4EC0\u4E48\u8981\u8BF4\u5409\u5229\u8BDD": "\u{1F5E3}\uFE0F",
  "\u5BB6\u8C31\u662F\u5E72\u4EC0\u4E48\u7528\u7684": "\u{1F9FE}",
  "\u4E3A\u4EC0\u4E48\u8981\u796D\u7940\u7956\u5148": "\u{1F56F}\uFE0F",
  "\u5B54\u5B50\u662F\u8C01": "\u{1F474}",
  "\u4E2D\u56FD\u4EBA\u4E3A\u4EC0\u4E48\u7279\u522B\u91CD\u89C6\u8BFB\u4E66": "\u{1F4D5}",
  "\u56DB\u5927\u53D1\u660E\u662F\u4EC0\u4E48": "\u{1F387}",
  "\u7EB8\u662F\u600E\u4E48\u53D1\u660E\u7684": "\u{1F4F0}",
  "\u6D3B\u5B57\u5370\u5237\u662F\u600E\u4E48\u505A\u7684": "\u{1F5A8}\uFE0F",
  "\u706B\u836F\u662F\u600E\u4E48\u53D1\u660E\u7684": "\u{1F4A3}",
  "\u4E1D\u7EF8\u662F\u600E\u4E48\u505A\u51FA\u6765\u7684": "\u{1F9F5}",
  "\u4E1D\u7EF8\u4E4B\u8DEF\u662F\u4EC0\u4E48": "\u{1F42B}",
  "\u4E3A\u4EC0\u4E48\u74F7\u5668\u6210\u4E86\u4E2D\u56FD\u7684\u540D\u5B57": "\u{1F3FA}",
  "\u4E2D\u533B\u4E3A\u4EC0\u4E48\u8981\u628A\u8109": "\u{1FA7A}",
  "\u9488\u7078\u662F\u600E\u4E48\u56DE\u4E8B": "\u{1FAA1}",
  "\u592A\u6781\u62F3\u662F\u600E\u4E48\u56DE\u4E8B": "\u{1F94B}",
  "\u76AE\u5F71\u620F\u662F\u600E\u4E48\u6F14\u7684": "\u{1F38E}",
  "\u98CE\u7B5D\u662F\u8C01\u53D1\u660E\u7684": "\u{1FA81}",
  "\u4E2D\u56FD\u8C61\u68CB\u662F\u600E\u4E48\u6765\u7684": "\u265F\uFE0F",
  "\u56F4\u68CB\u4E3A\u4EC0\u4E48\u53EA\u6709\u9ED1\u767D\u4E24\u8272": "\u26AB",
  "\u6587\u623F\u56DB\u5B9D\u662F\u54EA\u56DB\u6837": "\u2712\uFE0F",
  "\u4E2D\u56FD\u4E3A\u4EC0\u4E48\u6709\u90A3\u4E48\u591A\u65B9\u8A00": "\u{1F4AC}",
  "\u4E2D\u56FD\u6709\u591A\u5C11\u4E2A\u6C11\u65CF": "\u{1F9D1}\u200D\u{1F91D}\u200D\u{1F9D1}",
  "\u4E3A\u4EC0\u4E48\u8FC7\u5E74\u4E00\u5B9A\u8981\u56DE\u5BB6\u56E2\u5706": "\u{1F46A}"
};
function itemIcon(titleZh, fallback) {
  return ICON_BY_TITLE[titleZh] ?? fallback;
}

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

// plugins/science-knowledge/src/knowledgeHooks.ts
function useKnowledgeIndex(contentApi) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    safeJsonFetch(contentApi.assetUrl(KNOWLEDGE_COURSE_ID, "data.json")).then((json) => {
      if (cancelled) return;
      if (!json?.chapters?.length) {
        setError("\u77E5\u8BC6\u5E93\u7D22\u5F15\u4E3A\u7A7A\u6216\u683C\u5F0F\u4E0D\u5339\u914D");
        return;
      }
      setData(json);
    }).catch((reason) => {
      if (!cancelled) setError(reason instanceof Error ? reason.message : String(reason));
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi]);
  return { data, loading, error };
}
var cache = /* @__PURE__ */ new Map();
function getCachedCount(contentLink) {
  return cache.get(contentLink)?.length ?? null;
}
function useChapterItems(contentApi, chapter) {
  const [items, setItems] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!chapter) {
      setItems(null);
      return;
    }
    const cached = cache.get(chapter.contentLink);
    if (cached) {
      setItems(cached);
      setLoading(false);
      setError(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    setItems(null);
    safeJsonFetch(
      contentApi.assetUrl(KNOWLEDGE_COURSE_ID, `content/${chapter.contentLink}`)
    ).then((json) => {
      if (cancelled) return;
      const list = Array.isArray(json) ? json : [];
      cache.set(chapter.contentLink, list);
      setItems(list);
    }).catch((reason) => {
      if (!cancelled) setError(reason instanceof Error ? reason.message : String(reason));
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi, chapter]);
  return { items, loading, error };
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

// plugins/science-knowledge/src/useSentenceSpeech.ts
function useSentenceSpeech() {
  const supported = speechSupported;
  const [sentences, setSentences] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [speakingLang, setSpeakingLang] = useState(null);
  const [speakingText, setSpeakingText] = useState(null);
  const handleRef = useRef(null);
  const audioRef = useRef(null);
  const stop = useCallback(() => {
    handleRef.current?.cancel();
    handleRef.current = null;
    audioRef.current?.pause();
    audioRef.current = null;
    setSpeakingLang(null);
    setSpeakingText(null);
    setSentences([]);
    setActiveIndex(-1);
  }, []);
  const startTts = useCallback((text, lang) => {
    const parts = splitSentences(text);
    const starts = [];
    let acc = 0;
    for (const part of parts) {
      starts.push(acc);
      acc += part.length;
    }
    setSentences(parts);
    setActiveIndex(0);
    handleRef.current = speak({
      text,
      lang,
      onBoundary: (absIndex) => {
        let idx = 0;
        for (let i = 0; i < starts.length; i += 1) {
          if (absIndex >= starts[i]) idx = i;
          else break;
        }
        setActiveIndex(idx);
      },
      onEnd: () => {
        handleRef.current = null;
        setActiveIndex(-1);
        setSpeakingLang(null);
        setSpeakingText(null);
      }
    });
  }, []);
  const toggle = useCallback(
    (text, lang, audioUrl) => {
      if (!supported || !text) return;
      if (speakingLang === lang && speakingText === text) {
        stop();
        return;
      }
      handleRef.current?.cancel();
      handleRef.current = null;
      audioRef.current?.pause();
      audioRef.current = null;
      setSpeakingLang(lang);
      setSpeakingText(text);
      setSentences([]);
      setActiveIndex(-1);
      if (audioUrl) {
        const audio = new Audio(audioUrl);
        audioRef.current = audio;
        let settled = false;
        const toTts = () => {
          if (settled) return;
          settled = true;
          audioRef.current = null;
          startTts(text, lang);
        };
        audio.addEventListener("error", toTts, { once: true });
        audio.addEventListener(
          "ended",
          () => {
            if (settled) return;
            settled = true;
            audioRef.current = null;
            setSpeakingLang(null);
            setSpeakingText(null);
          },
          { once: true }
        );
        audio.play().catch(toTts);
        return;
      }
      startTts(text, lang);
    },
    [speakingLang, speakingText, stop, startTts, supported]
  );
  useEffect(() => {
    return () => {
      handleRef.current?.cancel();
      handleRef.current = null;
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);
  return { supported, sentences, activeIndex, speakingLang, speakingText, toggle, stop };
}

// plugins/science-knowledge/src/voiceAssets.ts
function slugify(text) {
  return (text || "").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/^-+|-+$/g, "");
}
function knowledgeItemSlug(titleZh, titleEn, stem, index) {
  const slug = slugify(titleEn) || slugify(titleZh);
  return slug || `${stem}_${String(index + 1).padStart(3, "0")}`;
}
function knowledgeAudioPath({
  stem,
  index,
  titleZh,
  titleEn,
  part,
  lang
}) {
  const slug = knowledgeItemSlug(titleZh, titleEn, stem, index);
  const suffix = part === "content" ? "_content" : "";
  return `audio/${stem}/${slug}${suffix}_${lang}.mp3`;
}

// plugins/science-knowledge/src/KnowledgeBase.tsx
function KnowledgeBase({ contentApi, t }) {
  const { data, loading, error } = useKnowledgeIndex(contentApi);
  const [open, setOpen] = useState(null);
  if (loading) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 80, textAlign: "center", color: "#999" } }, t("knowledgebase.loading"));
  }
  if (error) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 40, color: "#d93025", textAlign: "center" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("knowledgebase.loadFailed")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { fontSize: 13 } }, error));
  }
  if (!data) return null;
  if (open) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      ItemGallery,
      {
        contentApi,
        t,
        index: data,
        chapter: open.chapter,
        chapterIndex: open.index,
        onBack: () => setOpen(null)
      }
    );
  }
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(ChapterHome, { t, index: data, onSelect: (chapter, index) => setOpen({ chapter, index }) });
}
function ChapterHome({
  index,
  t,
  onSelect
}) {
  const [hovered, setHovered] = useState(null);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 24, maxWidth: 1e3, margin: "0 auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(215px, 1fr))", gap: 18 } }, index.chapters.map((chapter, i) => {
    const theme = chapterTheme(chapter.contentLink, i);
    const count = getCachedCount(chapter.contentLink);
    const isHovered = hovered === chapter.contentLink;
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: chapter.contentLink,
        role: "button",
        tabIndex: 0,
        onClick: () => onSelect(chapter, i),
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(chapter, i);
          }
        },
        onMouseEnter: () => setHovered(chapter.contentLink),
        onMouseLeave: () => setHovered(null),
        style: {
          position: "relative",
          borderRadius: 20,
          padding: "22px 18px 20px",
          cursor: "pointer",
          background: `linear-gradient(160deg, ${theme.soft} 0%, #ffffff 72%)`,
          boxShadow: isHovered ? `0 12px 26px ${theme.color}33` : "0 4px 14px rgba(0,0,0,0.06)",
          transform: isHovered ? "translateY(-4px)" : "none",
          transition: "transform 0.18s ease, box-shadow 0.18s ease"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 40, lineHeight: 1, marginBottom: 12 } }, theme.icon),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 19, fontWeight: 700, color: theme.color, marginBottom: 2 } }, chapter.name),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#9aa0a6" } }, chapter.en),
      count !== null && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "span",
        {
          style: {
            display: "inline-block",
            marginTop: 14,
            padding: "2px 10px",
            borderRadius: 99,
            background: "#fff",
            color: theme.color,
            fontSize: 12,
            fontWeight: 600
          }
        },
        count
      )
    );
  })));
}
function ItemGallery({
  contentApi,
  t,
  index: _index,
  chapter,
  chapterIndex,
  onBack
}) {
  const theme = chapterTheme(chapter.contentLink, chapterIndex);
  const { items, loading, error } = useChapterItems(contentApi, chapter);
  const [openIndex, setOpenIndex] = useState(null);
  const [zhReadMode, setZhReadMode] = useState("zh");
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 24, maxWidth: 1e3, margin: "0 auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 20 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: onBack, style: navButton(theme.color) }, "\u2190 ", t("knowledgebase.backToChapters")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      onClick: () => setZhReadMode((mode) => mode === "zh" ? "yue" : "zh"),
      title: t("knowledgebase.zhReadTip"),
      style: {
        ...navButton(zhReadMode === "yue" ? "#722ed1" : theme.color),
        marginLeft: 10,
        background: zhReadMode === "yue" ? "#f9f0ff" : "#fff",
        borderColor: zhReadMode === "yue" ? "#d3adf9" : "#e0e0e0"
      }
    },
    "\u{1F399} ",
    zhReadMode === "yue" ? t("knowledgebase.zhReadYue") : t("knowledgebase.zhReadNormal")
  )), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        marginBottom: 24,
        padding: "16px 20px",
        borderRadius: 18,
        background: `linear-gradient(120deg, ${theme.soft} 0%, #ffffff 80%)`
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 38 } }, theme.icon),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", { style: { margin: 0, color: theme.color } }, chapter.name), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 14, fontStyle: "italic" } }, chapter.en)),
    items && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { padding: "4px 14px", borderRadius: 99, background: "#fff", color: theme.color } }, items.length)
  ), loading && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 60, textAlign: "center", color: "#999" } }, t("knowledgebase.loading")), error && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 32, color: "#d93025", textAlign: "center" } }, t("knowledgebase.loadFailed"), ": ", error), !loading && !error && items?.length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 48, textAlign: "center", color: "#999" } }, t("knowledgebase.noContent")), !loading && !error && items && items.length > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 18 } }, items.map((item, i) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(ItemCard, { key: `${item.title.zh}-${i}`, item, theme, onOpen: () => setOpenIndex(i) }))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    ItemDetailModal,
    {
      contentApi,
      t,
      open: openIndex !== null,
      items: items ?? [],
      index: openIndex ?? 0,
      theme,
      chapterName: chapter.name,
      stem: chapter.contentLink.replace(/\.json$/i, ""),
      zhReadMode,
      onIndexChange: setOpenIndex,
      onClose: () => setOpenIndex(null)
    }
  ));
}
function navButton(color) {
  return {
    borderRadius: 99,
    border: "1px solid #e0e0e0",
    background: "#fff",
    color,
    cursor: "pointer",
    padding: "6px 16px",
    fontSize: 14,
    fontWeight: 600
  };
}
function ItemCard({
  item,
  theme,
  onOpen
}) {
  const [hovered, setHovered] = useState(false);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      role: "button",
      tabIndex: 0,
      onClick: onOpen,
      onKeyDown: (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      },
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        borderRadius: 18,
        overflow: "hidden",
        background: "#fff",
        cursor: "pointer",
        boxShadow: hovered ? `0 12px 26px ${theme.color}33` : "0 4px 14px rgba(0,0,0,0.07)",
        transform: hovered ? "translateY(-4px)" : "none",
        transition: "transform 0.18s ease, box-shadow 0.18s ease"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { height: 150, background: theme.soft, display: "flex", alignItems: "center", justifyContent: "center" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 56 } }, itemIcon(item.title.zh, theme.icon))),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "14px 16px 16px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 15, fontWeight: 700, lineHeight: 1.45 } }, item.title.zh), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#a0a0a0", lineHeight: 1.4 } }, item.title.en))
  );
}
function ItemDetailModal({
  contentApi,
  t,
  open,
  items,
  index,
  theme,
  chapterName,
  stem,
  zhReadMode,
  onIndexChange,
  onClose
}) {
  const { supported, sentences, activeIndex, speakingLang, speakingText, toggle, stop } = useSentenceSpeech();
  const item = items[index];
  const readYue = zhReadMode === "yue";
  const zhSpeechLang = readYue ? "zh-HK" : "zh-CN";
  useEffect(() => {
    stop();
  }, [index, stop]);
  useEffect(() => {
    if (!open) stop();
  }, [open, stop]);
  if (!item) return null;
  const audioUrl = (part, lang, text) => {
    if (!text || !stem) return void 0;
    return contentApi.assetUrl(
      KNOWLEDGE_COURSE_ID,
      knowledgeAudioPath({
        stem,
        index,
        titleZh: item.title.zh,
        titleEn: item.title.en,
        part,
        lang
      })
    );
  };
  const zhAudioUrl = (part, text) => audioUrl(part, readYue ? "yue" : "zh", text);
  const renderBody = (text, lang) => {
    if (speakingLang === lang && speakingText === text && sentences.length > 0) {
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, sentences.map((sentence, i) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "span",
        {
          key: i,
          style: {
            background: i === activeIndex ? "#ffe58f" : "transparent",
            borderRadius: 4
          }
        },
        sentence,
        lang === "en-US" && i < sentences.length - 1 ? " " : ""
      )));
    }
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, text);
  };
  const speechProps = (text, lang, audio) => ({
    role: "button",
    tabIndex: 0,
    onClick: () => toggle(text, lang, audio),
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle(text, lang, audio);
      }
    },
    title: supported ? readYue && lang === "zh-HK" ? t("knowledgebase.tapToReadYue") : t("knowledgebase.tapToRead") : t("knowledgebase.speechNotSupported")
  });
  const isFirst = index <= 0;
  const isLast = index >= items.length - 1;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      open,
      onClose,
      width: "min(880px, 94vw)",
      title: /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: theme.color, fontWeight: 600 } }, chapterName)
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { background: theme.soft, padding: "14px 24px 12px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: { fontSize: 20, fontWeight: 700, cursor: supported ? "pointer" : "default" },
        ...speechProps(item.title.zh, zhSpeechLang, zhAudioUrl("title", item.title.zh))
      },
      item.title.zh
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: { color: "#888", fontSize: 13, fontStyle: "italic", marginTop: 2, cursor: supported ? "pointer" : "default" },
        ...speechProps(item.title.en, "en-US", audioUrl("title", "en", item.title.en))
      },
      item.title.en
    )),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 20, flexWrap: "wrap", padding: "14px 24px 16px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          flex: "0 0 200px",
          width: 200,
          height: 200,
          borderRadius: 14,
          background: theme.soft,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 96
        }
      },
      itemIcon(item.title.zh, theme.icon)
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "1 1 320px", minWidth: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      ContentBlock,
      {
        label: t("juniorEncyclopedia.chinese"),
        color: "#333",
        fontSize: 15,
        accent: theme.color,
        speaking: speakingLang === zhSpeechLang && speakingText === item.content.zh,
        hint: speakingLang === zhSpeechLang ? t("knowledgebase.reading") : t("knowledgebase.tapToRead"),
        speech: speechProps(item.content.zh, zhSpeechLang, zhAudioUrl("content", item.content.zh))
      },
      renderBody(item.content.zh, zhSpeechLang)
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      ContentBlock,
      {
        label: t("juniorEncyclopedia.english"),
        color: "#666",
        fontSize: 14,
        accent: theme.color,
        speaking: speakingLang === "en-US" && speakingText === item.content.en,
        hint: speakingLang === "en-US" ? t("knowledgebase.reading") : t("knowledgebase.tapToRead"),
        speech: speechProps(item.content.en, "en-US", audioUrl("content", "en", item.content.en))
      },
      renderBody(item.content.en, "en-US")
    ))),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 24px 14px",
          borderTop: "1px solid #f0f0f0"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          disabled: isFirst,
          onClick: () => onIndexChange(index - 1),
          style: { ...navButton("#444"), opacity: isFirst ? 0.4 : 1, cursor: isFirst ? "not-allowed" : "pointer" }
        },
        "\u2190 ",
        t("knowledgebase.prev")
      ),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#999" } }, index + 1, " / ", items.length),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          disabled: isLast,
          onClick: () => onIndexChange(index + 1),
          style: { ...navButton("#444"), opacity: isLast ? 0.4 : 1, cursor: isLast ? "not-allowed" : "pointer" }
        },
        t("knowledgebase.next"),
        " \u2192"
      )
    )
  );
}
function ContentBlock({
  label,
  color,
  fontSize,
  accent,
  speaking,
  hint,
  speech,
  children
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 6 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, fontWeight: 700, color: "#aaa", letterSpacing: 1 } }, label), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, fontWeight: 600, color: speaking ? accent : "#ccc" } }, speaking ? `\u{1F50A} ${hint}` : `\u{1F508} ${hint}`)), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      ...speech,
      style: {
        fontSize,
        lineHeight: 1.75,
        color,
        cursor: "pointer",
        borderRadius: 8,
        padding: "6px 8px",
        background: speaking ? "#fffbe6" : "transparent"
      }
    },
    children
  ));
}

// plugins/science-knowledge/src/index.tsx
var cleanup;
var plugin = {
  id: "science-knowledge",
  version: manifest_default.version,
  activate(ctx) {
    const scienceApi = ctx.getApi("science-core");
    const contentApi = ctx.getApi("content-core");
    if (!scienceApi) throw new Error("science-knowledge requires the platform science API");
    if (!contentApi) throw new Error("science-knowledge requires the platform content API");
    const t = createT(ctx);
    const title = t("science.menu.knowledge.title");
    scienceApi.registerScience({
      id: "science-knowledge-base",
      title,
      route: "/science/knowledge",
      icon: "\u{1F4DA}",
      description: t("science.menu.knowledge.desc")
    });
    ctx.registerRoute({
      path: "/science/knowledge",
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(KnowledgeBase, { contentApi, t: createT(routeCtx) })
    });
    cleanup = () => scienceApi.unregisterScience("science-knowledge-base");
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
