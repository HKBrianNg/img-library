// plugins/sports-video/manifest.json
var manifest_default = {
  id: "sports-video",
  name: "Sports Shorts (YouTube)",
  nameI18n: {
    "zh-CN": "\u4F53\u80B2\u77ED\u7247 (YouTube)",
    "zh-TW": "\u9AD4\u80B2\u77ED\u7247 (YouTube)",
    en: "Sports Shorts (YouTube)"
  },
  version: "1.0.0",
  entitlement: "sports",
  publisher: "OpenEDU Labs",
  description: "YouTube \u4F53\u80B2\u77ED\u7247\uFF1A\u6309\u9AD8\u5C14\u592B\u3001\u7BEE\u7403\u3001\u8DB3\u7403\u3001\u5065\u8EAB\u7B49\u9879\u76EE\u6D4F\u89C8\u5E76\u7AD9\u5185\u64AD\u653E\u3002",
  descriptionI18n: {
    "zh-CN": "YouTube \u4F53\u80B2\u77ED\u7247\uFF1A\u6309\u9AD8\u5C14\u592B\u3001\u7BEE\u7403\u3001\u8DB3\u7403\u3001\u5065\u8EAB\u7B49\u9879\u76EE\u6D4F\u89C8\u5E76\u7AD9\u5185\u64AD\u653E\u3002",
    "zh-TW": "YouTube \u9AD4\u80B2\u77ED\u7247\uFF1A\u6309\u9AD8\u723E\u592B\u3001\u7C43\u7403\u3001\u8DB3\u7403\u3001\u5065\u8EAB\u7B49\u9805\u76EE\u700F\u89BD\u4E26\u7AD9\u5167\u64AD\u653E\u3002",
    en: "YouTube sports shorts: browse and play inline by golf, basketball, football, fitness and more."
  },
  icon: "\u25B6\uFE0F",
  downloads: 8600,
  rating: 4.6,
  ratingCount: 57,
  publishedAt: "2026-12-09",
  lastUpdated: "2026-12-10",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/SportsVideo/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/SportsVideo",
  categories: ["sports", "video"],
  enabled: true,
  entry: "src/index.tsx"
};

// shared/sports/constants.ts
var COURSE_ID = "SportsVideo";
var DATA_YOUTUBE = "data.json";
var ENTRY_YOUTUBE = "sports-video-youtube";
var ROUTE_YOUTUBE = "/sports/video";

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

// shared/sports/i18n.ts
var messages = {
  "zh-CN": {
    "sports.menu.video.title": "\u4F53\u80B2\u77ED\u7247 (YouTube)",
    "sports.menu.video.desc": "\u9AD8\u5C14\u592B\u3001\u7BEE\u7403\u3001\u8DB3\u7403\u3001\u5065\u8EAB\u56DB\u4E2A\u9879\u76EE\u7684\u77ED\u89C6\u9891",
    "sports.menu.wechat.title": "\u4F53\u80B2\u77ED\u7247 (WeChat)",
    "sports.menu.wechat.desc": "\u5FAE\u4FE1\u89C6\u9891\u53F7\u4F53\u80B2\u77ED\u7247\uFF0C\u70B9\u51FB\u540E\u5728\u5FAE\u4FE1\u6216\u6D4F\u89C8\u5668\u4E2D\u89C2\u770B",
    "sportsVideo.title": "\u4F53\u80B2\u77ED\u7247",
    "sportsVideo.description": "\u9AD8\u5C14\u592B\u3001\u7BEE\u7403\u3001\u8DB3\u7403\u3001\u5065\u8EAB\u56DB\u4E2A\u9879\u76EE\u7684\u77ED\u89C6\u9891",
    "sportsVideo.loading": "\u6B63\u5728\u8BFB\u53D6\u2026",
    "sportsVideo.error": "\u8BFB\u53D6\u5931\u8D25\uFF1A",
    "sportsVideo.empty": "\u6682\u65E0\u89C6\u9891",
    "sportsVideo.watch": "\u89C2\u770B",
    "sportsVideo.openExternal": "\u6253\u5F00\u89C2\u770B",
    "sportsVideo.back": "\u8FD4\u56DE\u5217\u8868",
    "sportsVideo.prev": "\u4E0A\u4E00\u96C6",
    "sportsVideo.next": "\u4E0B\u4E00\u96C6",
    "sportsVideo.duration": "\u65F6\u957F",
    "sportsVideo.channel": "\u9891\u9053",
    "sportsVideo.platform": "\u5E73\u53F0",
    "sportsVideo.openOriginal": "\u5728 YouTube \u4E0A\u89C2\u770B",
    "sportsVideo.cannotEmbed": "\u8FD9\u4E2A\u89C6\u9891\u6CA1\u6CD5\u76F4\u63A5\u5185\u5D4C\u64AD\u653E",
    "sportsVideo.videoLoadFailed": "\u89C6\u9891\u52A0\u8F7D\u5931\u8D25",
    "sportsVideo.videoLoadFailedTip": "\u8FD9\u662F\u7F51\u7EDC/VPN \u95EE\u9898\u5BFC\u81F4 YouTube \u65E0\u6CD5\u8FDE\u63A5\u3002\u68C0\u67E5 VPN \u6216\u4EE3\u7406\u540E\u91CD\u8BD5\uFF0C\u4E5F\u53EF\u4EE5\u70B9\u4E0B\u65B9\u6309\u94AE\u7528\u6D4F\u89C8\u5668\u6253\u5F00\u539F\u89C6\u9891\u3002",
    "sportsVideo.wechatTip": "\u5FAE\u4FE1\u89C6\u9891\u53F7\u4E0D\u652F\u6301\u7AD9\u5185\u5185\u5D4C\u64AD\u653E\uFF1B\u70B9\u51FB\u5361\u7247\u4F1A\u5728\u6D4F\u89C8\u5668\u6216\u5FAE\u4FE1\u4E2D\u6253\u5F00\u539F\u89C6\u9891\u3002"
  },
  "zh-TW": {
    "sports.menu.video.title": "\u9AD4\u80B2\u77ED\u7247 (YouTube)",
    "sports.menu.video.desc": "\u9AD8\u723E\u592B\u3001\u7C43\u7403\u3001\u8DB3\u7403\u3001\u5065\u8EAB\u56DB\u500B\u9805\u76EE\u7684\u77ED\u8996\u983B",
    "sports.menu.wechat.title": "\u9AD4\u80B2\u77ED\u7247 (WeChat)",
    "sports.menu.wechat.desc": "\u5FAE\u4FE1\u8996\u983B\u865F\u9AD4\u80B2\u77ED\u7247\uFF0C\u9EDE\u64CA\u5F8C\u5728\u5FAE\u4FE1\u6216\u700F\u89BD\u5668\u4E2D\u89C0\u770B",
    "sportsVideo.title": "\u9AD4\u80B2\u77ED\u7247",
    "sportsVideo.description": "\u9AD8\u723E\u592B\u3001\u7C43\u7403\u3001\u8DB3\u7403\u3001\u5065\u8EAB\u56DB\u500B\u9805\u76EE\u7684\u77ED\u5F71\u7247",
    "sportsVideo.loading": "\u6B63\u5728\u8B80\u53D6\u2026",
    "sportsVideo.error": "\u8B80\u53D6\u5931\u6557\uFF1A",
    "sportsVideo.empty": "\u66AB\u7121\u5F71\u7247",
    "sportsVideo.watch": "\u89C0\u770B",
    "sportsVideo.openExternal": "\u958B\u555F\u89C0\u770B",
    "sportsVideo.back": "\u8FD4\u56DE\u5217\u8868",
    "sportsVideo.prev": "\u4E0A\u4E00\u96C6",
    "sportsVideo.next": "\u4E0B\u4E00\u96C6",
    "sportsVideo.duration": "\u6642\u9577",
    "sportsVideo.channel": "\u983B\u9053",
    "sportsVideo.platform": "\u5E73\u53F0",
    "sportsVideo.openOriginal": "\u5728 YouTube \u4E0A\u89C0\u770B",
    "sportsVideo.cannotEmbed": "\u9019\u500B\u5F71\u7247\u6C92\u6CD5\u76F4\u63A5\u5167\u5D4C\u64AD\u653E",
    "sportsVideo.videoLoadFailed": "\u5F71\u7247\u8F09\u5165\u5931\u6557",
    "sportsVideo.videoLoadFailedTip": "\u9019\u662F\u7DB2\u8DEF/VPN \u554F\u984C\u5C0E\u81F4 YouTube \u7121\u6CD5\u9023\u7DDA\u3002\u6AA2\u67E5 VPN \u6216\u4EE3\u7406\u5F8C\u91CD\u8A66\uFF0C\u4E5F\u53EF\u4EE5\u9EDE\u4E0B\u65B9\u6309\u9215\u7528\u700F\u89BD\u5668\u958B\u555F\u539F\u5F71\u7247\u3002",
    "sportsVideo.wechatTip": "\u5FAE\u4FE1\u8996\u983B\u865F\u4E0D\u652F\u6301\u7AD9\u5167\u5167\u5D4C\u64AD\u653E\uFF1B\u9EDE\u64CA\u5361\u7247\u6703\u5728\u700F\u89BD\u5668\u6216\u5FAE\u4FE1\u4E2D\u958B\u555F\u539F\u5F71\u7247\u3002"
  },
  en: {
    "sports.menu.video.title": "Sports Shorts (YouTube)",
    "sports.menu.video.desc": "Short videos for golf, basketball, football and fitness",
    "sports.menu.wechat.title": "Sports Shorts (WeChat)",
    "sports.menu.wechat.desc": "WeChat Channels sports clips \u2014 opens in WeChat or your browser",
    "sportsVideo.title": "Sports Shorts",
    "sportsVideo.description": "Short clips from four sports: golf, basketball, football and fitness",
    "sportsVideo.loading": "Loading\u2026",
    "sportsVideo.error": "Failed to read: ",
    "sportsVideo.empty": "No videos yet",
    "sportsVideo.watch": "Watch",
    "sportsVideo.openExternal": "Open to watch",
    "sportsVideo.back": "Back to list",
    "sportsVideo.prev": "Previous",
    "sportsVideo.next": "Next",
    "sportsVideo.duration": "Length",
    "sportsVideo.channel": "Channel",
    "sportsVideo.platform": "Platform",
    "sportsVideo.openOriginal": "Watch on YouTube",
    "sportsVideo.cannotEmbed": "This video cannot be played inline",
    "sportsVideo.videoLoadFailed": "Video failed to load",
    "sportsVideo.videoLoadFailedTip": "YouTube is unreachable because of a network/VPN issue. Check your VPN or proxy and retry, or use the button below to open the original video in your browser.",
    "sportsVideo.wechatTip": "WeChat Channels clips cannot be embedded here; tapping a card opens the original video in your browser or WeChat."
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

// shared/sports/components.tsx
var noticeColors = {
  error: { background: "#fff2f0", border: "#ffccc7", text: "#a8071a" },
  warning: { background: "#fffbe6", border: "#ffe58f", text: "#ad6800" },
  info: { background: "#e6f4ff", border: "#91caff", text: "#0958d9" }
};
function Notice({
  tone,
  children
}) {
  const color = noticeColors[tone];
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        padding: "10px 14px",
        borderRadius: 8,
        border: `1px solid ${color.border}`,
        background: color.background,
        color: color.text,
        lineHeight: 1.6,
        marginBottom: 12
      }
    },
    children
  );
}
function ChapterTabs({
  chapters,
  value,
  locale,
  onChange
}) {
  const isZh = locale.startsWith("zh");
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        gap: 8,
        overflowX: "auto",
        padding: 4,
        marginBottom: 18,
        background: "#f5f5f5",
        borderRadius: 10
      }
    },
    chapters.map((chapter) => {
      const active = chapter.contentLink === value;
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          key: chapter.contentLink,
          type: "button",
          "aria-pressed": active,
          onClick: () => onChange(chapter.contentLink),
          style: {
            flex: "0 0 auto",
            padding: "7px 16px",
            borderRadius: 8,
            border: active ? "1px solid #1677ff" : "1px solid transparent",
            background: active ? "#fff" : "transparent",
            color: active ? "#1677ff" : "#555",
            fontWeight: active ? 600 : 400,
            cursor: "pointer"
          }
        },
        isZh ? chapter.name : chapter.en
      );
    })
  );
}
function SportCard({
  item,
  locale,
  t,
  external,
  onClick
}) {
  const isZh = locale.startsWith("zh");
  const title = isZh ? item.chineseName : item.englishName;
  const description = isZh ? item.description : item.descriptionEn;
  const alternateName = isZh ? item.englishName : item.chineseName;
  const tags = [
    item.durationPerEpisode ? `${t("sportsVideo.duration")} ${item.durationPerEpisode}` : "",
    item.channel ? `${t("sportsVideo.channel")} ${item.channel}` : "",
    item.platform ? `${t("sportsVideo.platform")} ${item.platform}` : ""
  ].filter(Boolean);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        padding: 16,
        border: "1px solid #e8e8e8",
        borderRadius: 12,
        background: "#fff",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", { style: { margin: "0 0 4px", fontSize: 18, fontWeight: 600 } }, title), alternateName && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#666", fontSize: 14, marginBottom: 12 } }, alternateName), tags.length > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 } }, tags.map((tag) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "span",
      {
        key: tag,
        style: {
          padding: "2px 8px",
          borderRadius: 6,
          background: "#f5f5f5",
          color: "#666",
          fontSize: 12
        }
      },
      tag
    ))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#444", margin: "0 0 16px", minHeight: 44 } }, description)),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick,
        style: {
          width: "100%",
          padding: "8px 16px",
          borderRadius: 999,
          border: "1px solid #ff4444",
          background: "#ff4444",
          color: "#fff",
          cursor: "pointer",
          fontSize: 14
        }
      },
      external ? `${t("sportsVideo.openExternal")} \u2197` : t("sportsVideo.watch")
    )
  );
}
function openExternalUrl(url) {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

// shared/sports/hooks.ts
function extractYoutubeId(url) {
  const match = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
  return match ? match[1] : null;
}
async function fetchJson(url) {
  const response = await fetch(url);
  const text = await response.text();
  if (text.trim().startsWith("<!doctype") || text.trim().startsWith("<html")) {
    throw new Error("Received HTML instead of JSON");
  }
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return JSON.parse(text);
}
function useSportVideo(contentApi, dataFile = DATA_YOUTUBE) {
  const [indexData, setIndexData] = useState(null);
  const [category, setCategory] = useState(null);
  const [currentChapter, setCurrentChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setIndexData(null);
    setCurrentChapter(null);
    fetchJson(contentApi.assetUrl(COURSE_ID, dataFile)).then((payload) => {
      if (cancelled) return;
      const data = payload;
      setIndexData(data);
      setCurrentChapter(data.chapters?.[0]?.contentLink ?? null);
    }).catch((reason) => {
      if (!cancelled) setError(String(reason));
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi, dataFile]);
  useEffect(() => {
    if (!currentChapter) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    const url = contentApi.chapterUrl(COURSE_ID, currentChapter);
    fetchJson(url).then((payload) => {
      if (cancelled) return;
      setCategory(payload);
      setLoading(false);
    }).catch((reason) => {
      if (cancelled) return;
      setError(`${url} | ${String(reason)}`);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi, currentChapter]);
  return {
    indexData,
    category,
    currentChapter,
    setCurrentChapter,
    loading,
    error
  };
}

// shared/sports/SportVideoPage.tsx
function actionButton(disabled, primary = false) {
  return {
    padding: "7px 16px",
    borderRadius: 8,
    border: `1px solid ${primary ? "#1677ff" : "#d9d9d9"}`,
    background: primary ? "#1677ff" : "#fff",
    color: primary ? "#fff" : disabled ? "#aaa" : "#333",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1
  };
}
function SportVideoPage({ contentApi, locale, t, dataFile = DATA_YOUTUBE }) {
  const {
    indexData,
    category,
    currentChapter,
    setCurrentChapter,
    loading,
    error
  } = useSportVideo(contentApi, dataFile);
  const [watchItem, setWatchItem] = useState(null);
  const isZh = locale.startsWith("zh");
  if (error) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 24 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(Notice, { tone: "error" }, `${t("sportsVideo.error")}${error}`));
  }
  const list = category?.items ?? [];
  const watchIndex = watchItem ? list.findIndex((item) => item.id === watchItem.id) : -1;
  if (watchItem) {
    const videoId = extractYoutubeId(watchItem.url);
    const title = isZh ? watchItem.chineseName : watchItem.englishName;
    const description = isZh ? watchItem.description : watchItem.descriptionEn;
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 20, maxWidth: 1e3, margin: "0 auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => setWatchItem(null),
        style: actionButton(false)
      },
      "\u2190 ",
      t("sportsVideo.back")
    ), videoId ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { position: "relative", aspectRatio: "16 / 9", marginBottom: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "iframe",
      {
        title,
        width: "100%",
        height: "100%",
        style: { border: 0 },
        src: `https://www.youtube.com/embed/${videoId}`,
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        allowFullScreen: true
      }
    )) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(Notice, { tone: "warning" }, t("sportsVideo.cannotEmbed")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", { style: { margin: "8px 0" } }, title), description && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#444", lineHeight: 1.7 } }, description), watchIndex >= 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 12, color: "#888", fontSize: 13 } }, watchIndex + 1, " / ", list.length), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        disabled: watchIndex <= 0,
        onClick: () => setWatchItem(list[watchIndex - 1]),
        style: actionButton(watchIndex <= 0)
      },
      "\u2190 ",
      t("sportsVideo.prev")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        disabled: watchIndex < 0 || watchIndex >= list.length - 1,
        onClick: () => setWatchItem(list[watchIndex + 1]),
        style: actionButton(watchIndex < 0 || watchIndex >= list.length - 1)
      },
      t("sportsVideo.next"),
      " \u2192"
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => openExternalUrl(watchItem.url),
        style: actionButton(false, true)
      },
      t("sportsVideo.openOriginal"),
      " \u2197"
    )));
  }
  const categoryTitle = isZh ? category?.title : category?.titleEn;
  const categoryDescription = isZh ? category?.description : category?.descriptionEn;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "20px 24px", maxWidth: 1e3, margin: "0 auto" } }, indexData && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    ChapterTabs,
    {
      chapters: indexData.chapters,
      value: currentChapter,
      locale,
      onChange: (link) => {
        setWatchItem(null);
        setCurrentChapter(link);
      }
    }
  ), loading ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 32, color: "#999" } }, t("sportsVideo.loading")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, categoryTitle && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 18 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", { style: { marginBottom: 4 } }, categoryTitle), categoryDescription && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#666", margin: 0, fontSize: 14 } }, categoryDescription)), list.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(Notice, { tone: "info" }, t("sportsVideo.empty")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 16,
        paddingBottom: 40
      }
    },
    list.map((item) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      SportCard,
      {
        key: item.id,
        item,
        locale,
        t,
        onClick: () => setWatchItem(item)
      }
    ))
  )));
}

// plugins/sports-video/src/index.tsx
var PLUGIN_ID = "sports-video";
var ICON = "\u25B6\uFE0F";
var cleanup;
var plugin = {
  id: PLUGIN_ID,
  version: manifest_default.version,
  activate(ctx) {
    const sportsApi = ctx.getApi("sports-core");
    const contentApi = ctx.getApi("content-core");
    if (!sportsApi) throw new Error(`${PLUGIN_ID} requires the platform sports API`);
    if (!contentApi) throw new Error(`${PLUGIN_ID} requires the platform content API`);
    const t = createT(ctx);
    const title = t("sports.menu.video.title");
    sportsApi.registerSport({
      id: ENTRY_YOUTUBE,
      title,
      route: ROUTE_YOUTUBE,
      icon: ICON,
      description: t("sports.menu.video.desc")
    });
    ctx.registerRoute({
      path: ROUTE_YOUTUBE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SportVideoPage,
        {
          contentApi,
          locale: routeCtx.locale,
          t: createT(routeCtx),
          dataFile: DATA_YOUTUBE
        }
      )
    });
    cleanup = () => sportsApi.unregisterSport(ENTRY_YOUTUBE);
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
