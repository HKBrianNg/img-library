// plugins/books-junior-encyclopedia/manifest.json
var manifest_default = {
  id: "books-junior-encyclopedia",
  name: "Junior Encyclopedia",
  nameI18n: {
    "zh-CN": "\u5C11\u5E74\u767E\u79D1\u5168\u4E66",
    "zh-TW": "\u5C11\u5E74\u767E\u79D1\u5168\u66F8",
    en: "Junior Encyclopedia"
  },
  version: "1.0.0",
  entitlement: "books",
  publisher: "OpenEDU Labs",
  description: "\u5C11\u5E74\u767E\u79D1\u5168\u4E66\uFF1A\u6309\u7AE0\u3001\u8282\u3001\u6761\u76EE\u9010\u5C42\u9605\u8BFB\u56FE\u6587\u5185\u5BB9\uFF0C\u652F\u6301\u6D4F\u89C8\u5668\u6717\u8BFB\u3002",
  descriptionI18n: {
    "zh-CN": "\u5C11\u5E74\u767E\u79D1\u5168\u4E66\uFF1A\u6309\u7AE0\u3001\u8282\u3001\u6761\u76EE\u9010\u5C42\u9605\u8BFB\u56FE\u6587\u5185\u5BB9\uFF0C\u652F\u6301\u6D4F\u89C8\u5668\u6717\u8BFB\u3002",
    "zh-TW": "\u5C11\u5E74\u767E\u79D1\u5168\u66F8\uFF1A\u6309\u7AE0\u3001\u7BC0\u3001\u689D\u76EE\u9010\u5C64\u95B1\u8B80\u5716\u6587\u5167\u5BB9\uFF0C\u652F\u63F4\u700F\u89BD\u5668\u6717\u8B80\u3002",
    en: "Read the Junior Encyclopedia chapter by chapter, section by section, with illustrations and browser read-aloud."
  },
  icon: "\u{1F4DA}",
  downloads: 1200,
  rating: 4.6,
  ratingCount: 12,
  publishedAt: "2026-12-21",
  lastUpdated: "2026-12-21",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/Books/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/Books/content/JuniorEncyclopedia",
  categories: ["books", "reading"],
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

// plugins/books-junior-encyclopedia/src/data.ts
var DATA_DIR = "content/JuniorEncyclopedia";
var BOOK_LIST = "data.json";
var BOOK_NAME = "\u5C11\u5E74\u767E\u79D1\u5168\u4E66";
var BOOK_NAME_EN = "Junior Encyclopedia";
var MAX_DEPTH = 4;
var CHILD_KEYS = ["chapters", "sections", "items"];
function asDict(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}
function text(value) {
  return typeof value === "string" ? value : "";
}
function localText(value) {
  const dict = asDict(value);
  return { zh: text(dict.zh), "zh-TW": text(dict["zh-TW"]), en: text(dict.en) };
}
var PICK_ORDER = {
  "zh-CN": ["zh", "zh-TW", "en"],
  "zh-TW": ["zh-TW", "zh", "en"],
  en: ["en", "zh", "zh-TW"]
};
var SPEECH_LANG = {
  zh: "zh-CN",
  "zh-TW": "zh-TW",
  en: "en-US"
};
function pickLocalized(value, locale) {
  for (const key of PICK_ORDER[locale]) {
    const chosen = value[key].trim();
    if (chosen) return { text: chosen, lang: SPEECH_LANG[key] };
  }
  return { text: "", lang: "zh-CN" };
}
var ZH_ORDER = {
  "zh-CN": ["zh", "zh-TW"],
  "zh-TW": ["zh-TW", "zh"],
  en: ["zh", "zh-TW"]
};
function pickBilingual(value, locale) {
  let chinese = { text: "", lang: "zh-CN" };
  for (const key of ZH_ORDER[locale]) {
    const chosen = value[key].trim();
    if (chosen) {
      chinese = { text: chosen, lang: SPEECH_LANG[key] };
      break;
    }
  }
  return {
    chinese,
    english: { text: value.en.trim(), lang: "en-US" }
  };
}
function displayText(value) {
  return value.replace(/\/n/g, "\n").replace(/\\n/g, "\n");
}
function safeFileName(value) {
  const name = value.trim();
  if (!name || name.includes("..") || !/^[^/\\]+$/.test(name)) return "";
  return name;
}
function safeSection(value) {
  const name = safeFileName(value);
  return name && /\.json$/i.test(name) ? name : "";
}
function withBust(url) {
  return `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`;
}
async function fetchDict(url, signal) {
  const response = await fetch(url, { headers: { Accept: "application/json" }, signal });
  if (!response.ok) return null;
  const raw = (await response.text()).trim();
  if (!raw) return null;
  try {
    return asDict(JSON.parse(raw));
  } catch {
    return null;
  }
}
function childArray(dict) {
  for (const key of CHILD_KEYS) {
    if (Array.isArray(dict[key])) return dict[key];
  }
  return [];
}
function toNode(value, depth) {
  const row = asDict(value);
  const title = asDict(row.title);
  return {
    title: { zh: text(title.zh), "zh-TW": text(title["zh-TW"]), en: text(title.en) },
    text: localText(title.content),
    image: text(row.image) || text(row.imageLink),
    section: safeSection(text(row.section)),
    depth,
    children: null
  };
}
async function loadRoot(contentApi, signal, bust = false) {
  const listUrl = contentApi.assetUrl("Books", BOOK_LIST);
  const list = await fetchDict(bust ? withBust(listUrl) : listUrl, signal);
  const books = list && Array.isArray(list.books) ? list.books : [];
  const entry = books.map(asDict).find((book) => text(book.name) === BOOK_NAME || text(book.en) === BOOK_NAME_EN);
  const link = entry ? safeSection(text(entry.contentLink)) : "";
  if (!link) return null;
  const rootUrl = contentApi.assetUrl("Books", `${DATA_DIR}/${link}`);
  const root = await fetchDict(bust ? withBust(rootUrl) : rootUrl, signal);
  if (!root) return null;
  return { title: localText(root.title), nodes: childArray(root).map((row) => toNode(row, 1)) };
}
async function loadChildren(contentApi, node, seen, signal, bust = false) {
  if (node.children) return node.children;
  const page = { title: { zh: "", "zh-TW": "", en: "" }, nodes: [] };
  if (!node.section || node.depth >= MAX_DEPTH || seen.has(node.section)) return page;
  const url = contentApi.assetUrl("Books", `${DATA_DIR}/${node.section}`);
  const dict = await fetchDict(bust ? withBust(url) : url, signal);
  if (dict) {
    page.title = localText(dict.title);
    page.nodes = childArray(dict).map((row) => toNode(row, node.depth + 1));
  }
  node.children = page;
  return page;
}
function imageCandidates(contentApi, image) {
  const name = safeFileName(image);
  if (!name) return [];
  return [
    contentApi.assetUrl("Books", `${DATA_DIR}/images/${name}`),
    contentApi.assetUrl("Books", `${DATA_DIR}/${name}`)
  ];
}

// plugins/books-junior-encyclopedia/src/JuniorEncyclopediaPage.css
var style = document.createElement("style");
style.textContent = "/* \u5C11\u5E74\u767E\u79D1\u5168\u4E66\u63D2\u4EF6\u4E13\u7528\u6837\u5F0F\uFF1B\u968F\u5355\u4E00 bundle \u6CE8\u5165 <style>\uFF0C\u4E0D\u5F71\u54CD\u5176\u5B83\u9875\u9762\u3002 */\n.je {\n  max-width: 1080px;\n  margin: 0 auto;\n  padding: 4px 0 24px;\n  color: #1f2937;\n  font-family: inherit;\n  box-sizing: border-box;\n}\n.je *,\n.je *::before,\n.je *::after {\n  box-sizing: border-box;\n}\n\n.je-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 12px 18px;\n  border-radius: 16px;\n  background: linear-gradient(120deg, #0f766e 0%, #0ea5e9 60%, #6366f1 100%);\n  box-shadow: 0 10px 26px rgba(14, 165, 233, 0.18);\n  color: #fff;\n}\n.je-crumbs {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 2px;\n  min-width: 0;\n}\n.je-crumbs__item {\n  display: inline-flex;\n  align-items: center;\n}\n.je-crumbs__sep {\n  margin: 0 6px;\n  opacity: 0.6;\n}\n.je-crumb {\n  border: 0;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.82);\n  font: inherit;\n  font-size: 14px;\n  cursor: pointer;\n  padding: 3px 4px;\n  border-radius: 6px;\n}\n.je-crumb:hover {\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n}\n.je-crumb--active {\n  font-weight: 700;\n  color: #fff;\n}\n.je-bar__right {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.je-count {\n  font-size: 12px;\n  opacity: 0.9;\n  white-space: nowrap;\n}\n.je-btn {\n  border: 1px solid rgba(255, 255, 255, 0.45);\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n  font: inherit;\n  font-size: 13px;\n  padding: 6px 12px;\n  border-radius: 10px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n.je-btn:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.28);\n}\n.je-btn:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.je-back {\n  margin: 12px 0 0;\n  border: 0;\n  background: transparent;\n  color: #0f766e;\n  font: inherit;\n  font-size: 13px;\n  cursor: pointer;\n  padding: 4px 0;\n}\n.je-back:hover {\n  text-decoration: underline;\n}\n\n.je-state {\n  padding: 22px 18px;\n  text-align: center;\n  color: #64748b;\n  font-size: 14px;\n}\n.je-state--error {\n  color: #b91c1c;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 10px;\n  border-radius: 12px;\n  background: #fef2f2;\n}\n.je-state--error .je-btn {\n  color: #fff;\n  background: #b91c1c;\n  border-color: #b91c1c;\n}\n\n.je-grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 16px;\n  margin-top: 16px;\n}\n.je-card {\n  display: flex;\n  gap: 16px;\n  padding: 18px;\n  border-radius: 18px;\n  background: #fff;\n  border: 1px solid #e2e8f0;\n  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.06);\n  min-height: 150px;\n  align-items: flex-start;\n}\n.je-card__body {\n  flex: 1 1 auto;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n}\n.je-card__heading {\n  margin: 0 0 12px;\n}\n.je-card__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 700;\n  line-height: 1.4;\n  color: #0f172a;\n}\n.je-card__title-en {\n  margin: 4px 0 0;\n  font-size: 14px;\n  font-weight: 500;\n  line-height: 1.4;\n  color: #64748b;\n}\n.je-card__text {\n  margin: 0 0 14px;\n  font-size: 14px;\n  line-height: 1.75;\n  white-space: pre-wrap;\n  color: #334155;\n  flex: 0 0 auto;\n}\n.je-card__text--en {\n  padding-top: 14px;\n  border-top: 1px dashed #e2e8f0;\n  color: #475569;\n  font-size: 13.5px;\n}\n.je-card__actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-top: auto;\n}\n.je-btn--speak,\n.je-btn--enter {\n  color: #0f766e;\n  background: #f0fdfa;\n  border-color: #99f6e4;\n  font-size: 12px;\n  padding: 5px 10px;\n}\n.je-btn--speak:hover:not(:disabled),\n.je-btn--enter:hover:not(:disabled) {\n  background: #ccfbf1;\n}\n.je-card__img {\n  flex: 0 0 400px;\n  width: 400px;\n  height: auto;\n  align-self: flex-start;\n  border-radius: 12px;\n  background: #f8fafc;\n}\n\n@media (max-width: 900px) {\n  .je-grid {\n    grid-template-columns: 1fr;\n  }\n  .je-card__img {\n    flex-basis: 300px;\n    width: 300px;\n  }\n}\n@media (max-width: 560px) {\n  .je-card {\n    flex-direction: column;\n  }\n  .je-card__img {\n    flex-basis: auto;\n    width: 100%;\n  }\n}\n";
style.dataset.openeduPlugin = "books-junior-encyclopedia";
document.head.appendChild(style);

// plugins/books-junior-encyclopedia/src/JuniorEncyclopediaPage.tsx
function Illustration({ contentApi, image, alt }) {
  const urls = useMemo(() => imageCandidates(contentApi, image), [contentApi, image]);
  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [image]);
  if (index >= urls.length) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "img",
    {
      className: "je-card__img",
      src: urls[index],
      alt,
      onError: () => setIndex((current) => current + 1)
    }
  );
}
function JuniorEncyclopediaPage({ contentApi, t, locale }) {
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [levels, setLevels] = useState([]);
  const [busy, setBusy] = useState(false);
  const [speaking, setSpeaking] = useState("");
  const rootRef = useRef(null);
  const tRef = useRef(t);
  const loadCtrl = useRef(null);
  const enterCtrl = useRef(null);
  const bustRef = useRef(false);
  tRef.current = t;
  const speechSupported = typeof window !== "undefined" && typeof window.speechSynthesis !== "undefined";
  const load = useCallback(
    async (bust) => {
      loadCtrl.current?.abort();
      enterCtrl.current?.abort();
      const controller = new AbortController();
      loadCtrl.current = controller;
      bustRef.current = bust;
      setStatus("loading");
      setError("");
      setLevels([]);
      setBusy(false);
      try {
        const data = await loadRoot(contentApi, controller.signal, bust);
        if (controller.signal.aborted) return;
        if (!data) {
          setError(tRef.current("je.notFound"));
          setStatus("failed");
          return;
        }
        rootRef.current = data;
        setLevels([{ crumb: "", section: "", nodes: data.nodes, pageTitle: data.title }]);
        setStatus("ready");
      } catch {
        if (controller.signal.aborted) return;
        setError(tRef.current("je.loadFailed"));
        setStatus("failed");
      }
    },
    [contentApi]
  );
  useEffect(() => {
    void load(false);
    return () => {
      loadCtrl.current?.abort();
      enterCtrl.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, [load]);
  const seen = useMemo(
    () => new Set(levels.map((level) => level.section).filter(Boolean)),
    [levels]
  );
  const enter = useCallback(
    async (node) => {
      if (!node.section || busy || seen.has(node.section)) return;
      const controller = new AbortController();
      enterCtrl.current = controller;
      setBusy(true);
      try {
        const page = await loadChildren(contentApi, node, seen, controller.signal, bustRef.current);
        if (controller.signal.aborted) return;
        setLevels((current2) => [
          ...current2,
          {
            crumb: pickLocalized(node.title, locale).text,
            section: node.section,
            nodes: page.nodes,
            pageTitle: page.title
          }
        ]);
      } catch {
        if (!controller.signal.aborted) setError(tRef.current("je.loadFailed"));
      } finally {
        if (!controller.signal.aborted) setBusy(false);
      }
    },
    [busy, contentApi, locale, seen]
  );
  const toggleSpeak = useCallback(
    (id, content, lang) => {
      if (!speechSupported) return;
      const synth = window.speechSynthesis;
      if (speaking === id) {
        synth.cancel();
        setSpeaking("");
        return;
      }
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.lang = lang;
      utterance.rate = 0.95;
      const clear = () => setSpeaking((current2) => current2 === id ? "" : current2);
      utterance.onend = clear;
      utterance.onerror = clear;
      synth.speak(utterance);
      setSpeaking(id);
    },
    [speaking, speechSupported]
  );
  if (status === "loading") {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-state" }, t("je.loading")));
  }
  if (status === "failed") {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-state je-state--error" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, error), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "je-btn", onClick: () => void load(true) }, t("je.refresh"))));
  }
  const current = levels[levels.length - 1];
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-bar" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("nav", { className: "je-crumbs" }, levels.map((level, index) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { key: `${index}-${level.section}`, className: "je-crumbs__item" }, index > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "je-crumbs__sep" }, "/"), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: index === levels.length - 1 ? "je-crumb je-crumb--active" : "je-crumb",
      onClick: () => {
        window.speechSynthesis?.cancel();
        setSpeaking("");
        setLevels(levels.slice(0, index + 1));
      }
    },
    index === 0 ? t("je.root") : pickLocalized(level.pageTitle, locale).text || level.crumb || t("je.root")
  )))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-bar__right" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "je-count" }, current.nodes.length, " ", t("je.unit")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "je-btn", onClick: () => void load(true) }, t("je.refresh")))), levels.length > 1 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "je-back",
      onClick: () => {
        window.speechSynthesis?.cancel();
        setSpeaking("");
        setLevels(levels.slice(0, -1));
      }
    },
    t("je.back")
  ), error && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-state je-state--error" }, error), busy && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-state" }, t("je.loading")), current.nodes.length === 0 && !busy ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-state" }, t("je.sectionEmpty")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-grid" }, current.nodes.map((node, index) => {
    const titles = pickBilingual(node.title, locale);
    const texts = pickBilingual(node.text, locale);
    const title = titles.chinese.text;
    const titleEn = titles.english.text;
    const body = displayText(texts.chinese.text);
    const bodyEn = displayText(texts.english.text);
    const id = `${levels.length}-${index}-${node.section}`;
    const zhId = `${id}-zh`;
    const enId = `${id}-en`;
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("article", { className: "je-card", key: id }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-card__body" }, (title || titleEn) && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-card__heading" }, title && /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", { className: "je-card__title" }, title), titleEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "je-card__title-en" }, titleEn)), body && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "je-card__text" }, body), bodyEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "je-card__text je-card__text--en" }, bodyEn), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "je-card__actions" }, speechSupported && body && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        className: "je-btn je-btn--speak",
        onClick: () => toggleSpeak(zhId, body, texts.chinese.lang),
        title: speaking === zhId ? t("je.reading") : t("je.readZh")
      },
      speaking === zhId ? "\u23F9" : "\u{1F50A}",
      " ",
      speaking === zhId ? t("je.reading") : t("je.readZh")
    ), speechSupported && bodyEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        className: "je-btn je-btn--speak",
        onClick: () => toggleSpeak(enId, bodyEn, texts.english.lang),
        title: speaking === enId ? t("je.reading") : t("je.readEn")
      },
      speaking === enId ? "\u23F9" : "\u{1F50A}",
      " ",
      speaking === enId ? t("je.reading") : t("je.readEn")
    ), node.section && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        className: "je-btn je-btn--enter",
        disabled: busy || seen.has(node.section),
        onClick: () => void enter(node)
      },
      t("je.enter"),
      " \u2192"
    ))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(Illustration, { contentApi, image: node.image, alt: title || titleEn || t("je.imageAlt") }));
  })));
}

// plugins/books-junior-encyclopedia/src/i18n.ts
var messages = {
  "zh-CN": {
    "je.menu.title": "\u5C11\u5E74\u767E\u79D1\u5168\u4E66",
    "je.menu.desc": "\u6309\u7AE0\u3001\u8282\u3001\u6761\u76EE\u9010\u5C42\u9605\u8BFB\u56FE\u6587\u5185\u5BB9\uFF0C\u652F\u6301\u70B9\u51FB\u6717\u8BFB\u3002",
    "je.loading": "\u6B63\u5728\u52A0\u8F7D\u56FE\u4E66\u5185\u5BB9\u2026",
    "je.loadFailed": "\u56FE\u4E66\u5185\u5BB9\u52A0\u8F7D\u5931\u8D25",
    "je.notFound": "\u4E66\u5355\u91CC\u627E\u4E0D\u5230\u300C\u5C11\u5E74\u767E\u79D1\u5168\u4E66\u300D\u6216\u5176\u5185\u5BB9\u6587\u4EF6",
    "je.refresh": "\u66F4\u65B0",
    "je.root": "\u76EE\u5F55",
    "je.back": "\u2190 \u8FD4\u56DE\u4E0A\u4E00\u5C42",
    "je.empty": "\u8FD9\u4E00\u5C42\u6682\u65E0\u5185\u5BB9",
    "je.sectionEmpty": "\u8FD9\u4E00\u8282\u7684\u5185\u5BB9\u8FD8\u6CA1\u51C6\u5907\u597D",
    "je.enter": "\u8FDB\u5165",
    "je.unit": "\u4E2A\u4E3B\u9898",
    "je.read": "\u70B9\u51FB\u6717\u8BFB",
    "je.readZh": "\u6717\u8BFB\u4E2D\u6587",
    "je.readEn": "\u6717\u8BFB\u82F1\u6587",
    "je.reading": "\u6717\u8BFB\u4E2D\uFF08\u518D\u70B9\u505C\u6B62\uFF09",
    "je.imageAlt": "\u63D2\u56FE"
  },
  "zh-TW": {
    "je.menu.title": "\u5C11\u5E74\u767E\u79D1\u5168\u66F8",
    "je.menu.desc": "\u6309\u7AE0\u3001\u7BC0\u3001\u689D\u76EE\u9010\u5C64\u95B1\u8B80\u5716\u6587\u5167\u5BB9\uFF0C\u652F\u63F4\u9EDE\u64CA\u6717\u8B80\u3002",
    "je.loading": "\u6B63\u5728\u8F09\u5165\u5716\u66F8\u5167\u5BB9\u2026",
    "je.loadFailed": "\u5716\u66F8\u5167\u5BB9\u8F09\u5165\u5931\u6557",
    "je.notFound": "\u66F8\u55AE\u88E1\u627E\u4E0D\u5230\u300C\u5C11\u5E74\u767E\u79D1\u5168\u66F8\u300D\u6216\u5176\u5167\u5BB9\u6A94\u6848",
    "je.refresh": "\u66F4\u65B0",
    "je.root": "\u76EE\u9304",
    "je.back": "\u2190 \u8FD4\u56DE\u4E0A\u4E00\u5C64",
    "je.empty": "\u9019\u4E00\u5C64\u66AB\u7121\u5167\u5BB9",
    "je.sectionEmpty": "\u9019\u4E00\u7BC0\u7684\u5167\u5BB9\u9084\u6C92\u6E96\u5099\u597D",
    "je.enter": "\u9032\u5165",
    "je.unit": "\u500B\u4E3B\u984C",
    "je.read": "\u9EDE\u64CA\u6717\u8B80",
    "je.readZh": "\u6717\u8B80\u4E2D\u6587",
    "je.readEn": "\u6717\u8B80\u82F1\u6587",
    "je.reading": "\u6717\u8B80\u4E2D\uFF08\u518D\u9EDE\u505C\u6B62\uFF09",
    "je.imageAlt": "\u63D2\u5716"
  },
  en: {
    "je.menu.title": "Junior Encyclopedia",
    "je.menu.desc": "Browse chapters, sections and topics with illustrations and read-aloud.",
    "je.loading": "Loading book content\u2026",
    "je.loadFailed": "Failed to load book content",
    "je.notFound": "Junior Encyclopedia or its content file is missing from the book list",
    "je.refresh": "Refresh",
    "je.root": "Contents",
    "je.back": "\u2190 Back",
    "je.empty": "Nothing here yet",
    "je.sectionEmpty": "This section is not ready yet",
    "je.enter": "Open",
    "je.unit": "topics",
    "je.read": "Tap to read aloud",
    "je.readZh": "Read Chinese",
    "je.readEn": "Read English",
    "je.reading": "Reading (tap to stop)",
    "je.imageAlt": "Illustration"
  }
};
function createT(ctx) {
  return (key, fallback) => {
    const own = messages[ctx.locale]?.[key];
    if (own) return own;
    const platform = ctx.t(key);
    const zh = messages["zh-CN"][key];
    if (platform && platform !== key && platform !== zh) return platform;
    return zh ?? fallback ?? key;
  };
}

// plugins/books-junior-encyclopedia/src/index.tsx
var ENTRY_ID = "books-junior-encyclopedia";
var ROUTE = "/books/junior-encyclopedia";
var ICON = "\u{1F4DA}";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const booksApi = ctx.getApi("books-core");
    const contentApi = ctx.getApi("content-core");
    if (!booksApi) throw new Error(`${ENTRY_ID} requires the platform books API`);
    if (!contentApi) throw new Error(`${ENTRY_ID} requires the platform content API`);
    const t = createT(ctx);
    booksApi.registerBook({
      id: ENTRY_ID,
      title: t("je.menu.title"),
      route: ROUTE,
      icon: ICON,
      description: t("je.menu.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title: t("je.menu.title"),
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        JuniorEncyclopediaPage,
        {
          contentApi,
          t: createT(routeCtx),
          locale: routeCtx.locale
        }
      )
    });
    cleanup = () => booksApi.unregisterBook(ENTRY_ID);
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
