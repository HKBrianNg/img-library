// plugins/image-gen-lite/manifest.json
var manifest_default = {
  id: "image-gen-lite",
  name: "Simple Local Text to Image",
  nameI18n: {
    "zh-CN": "\u6781\u7B80\u672C\u673A\u6587\u751F\u56FE",
    "zh-TW": "\u6975\u7C21\u672C\u6A5F\u6587\u751F\u5716",
    en: "Simple Local Text to Image"
  },
  version: "1.0.0",
  entitlement: "data-admin",
  publisher: "OpenEDU Labs",
  description: "\u8F93\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u4EA4\u7ED9\u672C\u673A sd-server \u751F\u6210\u56FE\u7247\u3002\u4E0D\u7528\u5DE5\u4F5C\u6D41\u3001\u4E0D\u7528\u6311\u6A21\u578B\u3002",
  descriptionI18n: {
    "zh-CN": "\u8F93\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u4EA4\u7ED9\u672C\u673A sd-server \u751F\u6210\u56FE\u7247\u3002\u4E0D\u7528\u5DE5\u4F5C\u6D41\u3001\u4E0D\u7528\u6311\u6A21\u578B\u3002",
    "zh-TW": "\u8F38\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u4EA4\u7D66\u672C\u6A5F sd-server \u7522\u751F\u5716\u7247\u3002\u4E0D\u7528\u5DE5\u4F5C\u6D41\u3001\u4E0D\u7528\u6311\u6A21\u578B\u3002",
    en: "Type some text and let a local sd-server generate the image. No workflows, no model picking."
  },
  icon: "\u{1F3A8}",
  downloads: 0,
  rating: 4.8,
  ratingCount: 1,
  publishedAt: "2026-12-21",
  lastUpdated: "2026-12-21",
  categories: ["data-admin", "management"],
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

// plugins/image-gen-lite/src/simpleApi.ts
var DEFAULT_BASE_URL = "http://127.0.0.1:1234";
var SimpleError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
};
function base(url) {
  return url.trim().replace(/\/+$/, "") || DEFAULT_BASE_URL;
}
function asDict(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
async function request(url, init) {
  let response;
  try {
    response = await fetch(url, init);
  } catch (err) {
    if (init?.signal?.aborted) throw err;
    throw new SimpleError("connection", err instanceof Error ? err.message : String(err));
  }
  if (!response.ok) throw new SimpleError("http", `HTTP ${response.status}`);
  return response;
}
async function checkServer(url, signal) {
  const data = asDict(await (await request(`${base(url)}/v1/models`, { signal })).json());
  const items = data && Array.isArray(data.data) ? data.data : [];
  return items.flatMap((item) => {
    const entry = asDict(item);
    return entry && typeof entry.id === "string" ? [entry.id] : [];
  });
}
async function generateImage(url, prompt, signal) {
  const response = await request(`${base(url)}/v1/images/generations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, n: 1 }),
    signal
  });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new SimpleError("http", "invalid JSON");
  }
  const root = asDict(data);
  const list = root && Array.isArray(root.data) ? root.data : [];
  const first = list.map(asDict).find((item) => item !== void 0);
  const b64 = first && typeof first.b64_json === "string" ? first.b64_json : "";
  if (!b64) throw new SimpleError("empty", "no image");
  const format = root && typeof root.output_format === "string" && /^[a-z]+$/i.test(root.output_format) ? root.output_format : "png";
  return { dataUrl: `data:image/${format};base64,${b64}`, format };
}

// plugins/image-gen-lite/src/SimpleImagePage.css
var style = document.createElement("style");
style.textContent = "/* \u6781\u7B80\u672C\u673A\u6587\u751F\u56FE\u63D2\u4EF6\u6837\u5F0F\uFF1A\u968F bundle \u6CE8\u5165 <style>\uFF0C\u4E0D\u5F71\u54CD\u5E73\u53F0\u5176\u5B83\u9875\u9762\u3002 */\n\n.simple-image {\n  max-width: 980px;\n  margin: 0 auto;\n  padding: 4px 0 16px;\n  color: #1f2937;\n  font-family: inherit;\n  box-sizing: border-box;\n}\n.simple-image *,\n.simple-image *::before,\n.simple-image *::after {\n  box-sizing: border-box;\n}\n\n.si-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: 18px;\n  background: linear-gradient(120deg, #0ea5e9 0%, #6366f1 60%, #a855f7 100%);\n  box-shadow: 0 10px 26px rgba(14, 165, 233, 0.22);\n  color: #fff;\n}\n.si-head__brand {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.si-head__logo {\n  display: grid;\n  place-items: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.18);\n  font-size: 26px;\n}\n.si-head__brand h2 {\n  margin: 0 0 3px;\n  font-size: 19px;\n  font-weight: 700;\n}\n.si-head__brand p {\n  margin: 0;\n  font-size: 12px;\n  opacity: 0.85;\n}\n.si-head__server {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n.si-head__server label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.si-head__server input {\n  width: 210px;\n  padding: 7px 10px;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  border-radius: 9px;\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n  font-size: 12px;\n  outline: none;\n}\n.si-status {\n  padding: 6px 10px;\n  border-radius: 99px;\n  background: rgba(255, 255, 255, 0.16);\n  white-space: nowrap;\n}\n.si-status--on {\n  background: rgba(16, 185, 129, 0.28);\n}\n\n.si-body {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  margin-top: 14px;\n}\n.si-card {\n  padding: 18px;\n  border: 1px solid #e9edf5;\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 4px 14px rgba(31, 41, 55, 0.04);\n}\n.si-textarea {\n  width: 100%;\n  padding: 12px 14px;\n  border: 1px solid #e9edf5;\n  border-radius: 12px;\n  background: #fff;\n  color: #1f2937;\n  font-size: 15px;\n  font-family: inherit;\n  line-height: 1.6;\n  resize: vertical;\n  outline: none;\n}\n.si-textarea:focus {\n  border-color: #a5b4fc;\n  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);\n}\n.si-actions {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 14px;\n}\n.si-btn {\n  border: 1px solid #e9edf5;\n  border-radius: 10px;\n  background: #fff;\n  color: #374151;\n  font-size: 13px;\n  font-family: inherit;\n  padding: 9px 18px;\n  cursor: pointer;\n}\n.si-btn:hover:not(:disabled) {\n  border-color: #c7d2fe;\n  background: #f5f6ff;\n}\n.si-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n.si-btn--ghost {\n  background: rgba(255, 255, 255, 0.18);\n  border-color: rgba(255, 255, 255, 0.35);\n  color: #fff;\n}\n.si-btn--primary {\n  border: none;\n  background: linear-gradient(120deg, #6366f1, #a855f7);\n  color: #fff;\n  font-size: 15px;\n  font-weight: 600;\n  padding: 11px 34px;\n  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.26);\n}\n.si-btn--stop {\n  border: none;\n  background: #ef4444;\n  color: #fff;\n  font-size: 15px;\n  font-weight: 600;\n  padding: 11px 34px;\n}\n.si-chip {\n  padding: 5px 12px;\n  border-radius: 99px;\n  background: #f3f4f6;\n  color: #4b5563;\n  font-size: 12px;\n}\n.si-error {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 12px;\n  padding: 10px 12px;\n  border: 1px solid #fecaca;\n  border-radius: 10px;\n  background: #fef2f2;\n  color: #b91c1c;\n  font-size: 12px;\n  word-break: break-word;\n}\n.si-error small {\n  font-size: 11px;\n  opacity: 0.8;\n}\n.si-result {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n}\n.si-result img {\n  max-width: 100%;\n  max-height: min(60vh, 600px);\n  object-fit: contain;\n  border-radius: 12px;\n  border: 1px solid #e9edf5;\n}\n.si-result__empty {\n  display: grid;\n  place-items: center;\n  gap: 10px;\n  width: 100%;\n  min-height: 220px;\n  border: 1px dashed #d7dceb;\n  border-radius: 14px;\n  background: #fafbff;\n  text-align: center;\n}\n.si-result__empty span {\n  font-size: 44px;\n  opacity: 0.55;\n}\n.si-result__empty p {\n  margin: 0;\n  font-size: 12px;\n  color: #8a94a6;\n}\n";
style.dataset.openeduPlugin = "image-gen-lite";
document.head.appendChild(style);

// plugins/image-gen-lite/src/SimpleImagePage.tsx
var BASE_URL_KEY = "openedu-image-gen-lite.base-url.v1";
function readSetting(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}
function writeSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
  }
}
function describeError(error, t) {
  if (error instanceof SimpleError) {
    const message = t(`simple.error.${error.code}`);
    return error.code === "http" && error.message ? `${message} \xB7 ${error.message}` : message;
  }
  return t("simple.error.http");
}
function hintFor(error, t) {
  if (!(error instanceof SimpleError)) return "";
  if (error.code === "connection") return t("simple.error.start");
  if (error.code === "http" && error.message.includes("403")) return t("simple.error.cors");
  return "";
}
function SimpleImagePage({ t }) {
  const [baseUrl, setBaseUrl] = useState(() => readSetting(BASE_URL_KEY, DEFAULT_BASE_URL));
  const [checking, setChecking] = useState(false);
  const [online, setOnline] = useState(false);
  const [modelCount, setModelCount] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [errorHint, setErrorHint] = useState("");
  const abortRef = useRef(null);
  useEffect(() => writeSetting(BASE_URL_KEY, baseUrl), [baseUrl]);
  const check = useCallback(async () => {
    setChecking(true);
    try {
      const models = await checkServer(baseUrl);
      setOnline(true);
      setModelCount(models.length);
      setError("");
      setErrorHint("");
    } catch (err) {
      setOnline(false);
      setModelCount(0);
      setError(describeError(err, t));
      setErrorHint(hintFor(err, t));
    } finally {
      setChecking(false);
    }
  }, [baseUrl, t]);
  useEffect(() => {
    void check();
  }, [check]);
  useEffect(() => {
    if (!busy) return;
    const started = Date.now();
    const timer = setInterval(() => setElapsed(Date.now() - started), 200);
    return () => clearInterval(timer);
  }, [busy]);
  useEffect(() => () => abortRef.current?.abort(), []);
  const handleGenerate = async () => {
    if (busy) return;
    setError("");
    setErrorHint("");
    if (!prompt.trim()) {
      setError(t("simple.error.prompt"));
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true);
    setElapsed(0);
    try {
      const image = await generateImage(baseUrl, prompt.trim(), controller.signal);
      if (!controller.signal.aborted) setResult(image);
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(describeError(err, t));
        setErrorHint(hintFor(err, t));
      }
    } finally {
      abortRef.current = null;
      setBusy(false);
    }
  };
  const handleDownload = () => {
    if (!result) return;
    const anchor = document.createElement("a");
    anchor.href = result.dataUrl;
    anchor.download = `openedu-image.${result.format}`;
    anchor.click();
  };
  const seconds = (elapsed / 1e3).toFixed(1);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "simple-image" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("header", { className: "si-head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "si-head__brand" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "si-head__logo" }, "\u{1F3A8}"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", null, t("simple.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("simple.hint")))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "si-head__server" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("simple.server")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { value: baseUrl, onChange: (e) => setBaseUrl(e.target.value), spellCheck: false, "aria-label": t("simple.server") })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "si-btn si-btn--ghost", onClick: () => void check(), disabled: checking }, t("simple.test")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: `si-status ${online ? "si-status--on" : "si-status--off"}` }, checking ? t("simple.checking") : online ? `${t("simple.online")}${modelCount ? ` \xB7 ${modelCount} ${t("simple.models")}` : ""}` : t("simple.offline")))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "si-body" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "si-card" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "textarea",
    {
      className: "si-textarea",
      value: prompt,
      onChange: (e) => setPrompt(e.target.value),
      placeholder: t("simple.placeholder"),
      rows: 4
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "si-actions" }, busy ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "si-btn si-btn--stop", onClick: () => abortRef.current?.abort() }, t("simple.stop")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "si-btn si-btn--primary", onClick: () => void handleGenerate() }, t("simple.generate")), busy && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "si-chip" }, t("simple.generating"), " \xB7 ", seconds, "s"), !busy && result && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "si-chip" }, t("simple.done"), " \xB7 ", t("simple.elapsed"), " ", seconds, "s")), error && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "si-error" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, error), errorHint && /* @__PURE__ */ __OPENEDU_REACT__.createElement("small", null, errorHint))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "si-card si-result" }, result ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("img", { src: result.dataUrl, alt: prompt }), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "si-btn", onClick: handleDownload }, t("simple.download"))) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "si-result__empty" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, "\u{1F3A8}"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("simple.empty"))))));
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

// plugins/image-gen-lite/src/i18n.ts
var messages = {
  "zh-CN": {
    "simple.title": "\u6781\u7B80\u672C\u673A\u6587\u751F\u56FE",
    "simple.menu.title": "\u6781\u7B80\u6587\u751F\u56FE",
    "simple.menu.desc": "\u8F93\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u4EA4\u7ED9\u672C\u673A sd-server \u751F\u6210\u56FE\u7247\uFF0C\u4E0D\u7528\u5DE5\u4F5C\u6D41\u3001\u4E0D\u7528\u6311\u6A21\u578B\u3002",
    "simple.hint": "\u628A\u6587\u5B57\u9001\u8FDB\u672C\u673A sd-server\uFF0C\u56FE\u7247\u76F4\u63A5\u56DE\u6765\u3002\u4E0D\u88C5 ComfyUI\u3001\u4E0D\u7528\u5DE5\u4F5C\u6D41\u3001\u4E0D\u7528\u6311\u6A21\u578B\u3002",
    "simple.server": "\u670D\u52A1\u5730\u5740",
    "simple.test": "\u6D4B\u8BD5",
    "simple.online": "\u5DF2\u8FDE\u7EBF",
    "simple.offline": "\u672A\u8FDE\u7EBF",
    "simple.checking": "\u68C0\u67E5\u4E2D\u2026",
    "simple.models": "\u4E2A\u6A21\u578B",
    "simple.placeholder": "\u63CF\u8FF0\u4F60\u60F3\u751F\u6210\u7684\u56FE\u7247\uFF0C\u4F8B\u5982\uFF1A\u4E00\u4E2A\u5C0F\u5B69\u5728\u6253\u7BEE\u7403",
    "simple.generate": "\u751F\u6210\u56FE\u7247",
    "simple.generating": "\u751F\u6210\u4E2D",
    "simple.stop": "\u505C\u6B62",
    "simple.download": "\u4E0B\u8F7D\u56FE\u7247",
    "simple.empty": "\u8F93\u5165\u6587\u5B57\u540E\u6309\u300C\u751F\u6210\u56FE\u7247\u300D\uFF0C\u7ED3\u679C\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002",
    "simple.done": "\u5DF2\u5B8C\u6210",
    "simple.elapsed": "\u8017\u65F6",
    "simple.error.prompt": "\u8BF7\u5148\u8F93\u5165\u8981\u751F\u6210\u56FE\u7247\u7684\u6587\u5B57",
    "simple.error.connection": "\u8FDE\u4E0D\u4E0A\u672C\u673A sd-server\uFF0C\u8BF7\u5148\u542F\u52A8\u670D\u52A1\u5E76\u786E\u8BA4\u5730\u5740\u7AEF\u53E3",
    "simple.error.cors": "\u6253\u5305\u7248\u82E5\u88AB\u8DE8\u57DF\u6321\u4F4F\uFF0C\u542F\u52A8 sd-server \u65F6\u52A0 --cors-origins \u5141\u8BB8\u6765\u6E90",
    "simple.error.start": "\u8BF7\u5148\u542F\u52A8 sd-server\uFF1A\u89E3\u538B\u9884\u7F16\u8BD1\u5305\u540E\u6267\u884C start-server.bat\uFF0C\u9ED8\u8BA4 http://127.0.0.1:1234",
    "simple.error.http": "\u8BF7\u6C42\u5931\u8D25",
    "simple.error.empty": "\u670D\u52A1\u6CA1\u6709\u56DE\u4F20\u56FE\u7247\uFF0C\u8BF7\u5230 sd-server \u67E5\u770B\u65E5\u5FD7"
  },
  "zh-TW": {
    "simple.title": "\u6975\u7C21\u672C\u6A5F\u6587\u751F\u5716",
    "simple.menu.title": "\u6975\u7C21\u6587\u751F\u5716",
    "simple.menu.desc": "\u8F38\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u4EA4\u7D66\u672C\u6A5F sd-server \u7522\u751F\u5716\u7247\uFF0C\u4E0D\u7528\u5DE5\u4F5C\u6D41\u3001\u4E0D\u7528\u6311\u6A21\u578B\u3002",
    "simple.hint": "\u628A\u6587\u5B57\u9001\u9032\u672C\u6A5F sd-server\uFF0C\u5716\u7247\u76F4\u63A5\u56DE\u4F86\u3002\u4E0D\u88DD ComfyUI\u3001\u4E0D\u7528\u5DE5\u4F5C\u6D41\u3001\u4E0D\u7528\u6311\u6A21\u578B\u3002",
    "simple.server": "\u670D\u52D9\u4F4D\u5740",
    "simple.test": "\u6E2C\u8A66",
    "simple.online": "\u5DF2\u9023\u7DDA",
    "simple.offline": "\u672A\u9023\u7DDA",
    "simple.checking": "\u6AA2\u67E5\u4E2D\u2026",
    "simple.models": "\u500B\u6A21\u578B",
    "simple.placeholder": "\u63CF\u8FF0\u4F60\u60F3\u7522\u751F\u7684\u5716\u7247\uFF0C\u4F8B\u5982\uFF1A\u4E00\u500B\u5C0F\u5B69\u5728\u6253\u7C43\u7403",
    "simple.generate": "\u7522\u751F\u5716\u7247",
    "simple.generating": "\u7522\u751F\u4E2D",
    "simple.stop": "\u505C\u6B62",
    "simple.download": "\u4E0B\u8F09\u5716\u7247",
    "simple.empty": "\u8F38\u5165\u6587\u5B57\u5F8C\u6309\u300C\u7522\u751F\u5716\u7247\u300D\uFF0C\u7D50\u679C\u6703\u986F\u793A\u5728\u9019\u88E1\u3002",
    "simple.done": "\u5DF2\u5B8C\u6210",
    "simple.elapsed": "\u8017\u6642",
    "simple.error.prompt": "\u8ACB\u5148\u8F38\u5165\u8981\u7522\u751F\u5716\u7247\u7684\u6587\u5B57",
    "simple.error.connection": "\u9023\u4E0D\u4E0A\u672C\u6A5F sd-server\uFF0C\u8ACB\u5148\u555F\u52D5\u670D\u52D9\u4E26\u78BA\u8A8D\u4F4D\u5740\u57E0\u865F",
    "simple.error.cors": "\u6253\u5305\u7248\u82E5\u88AB\u8DE8\u57DF\u64CB\u4F4F\uFF0C\u555F\u52D5 sd-server \u6642\u52A0 --cors-origins \u5141\u8A31\u4F86\u6E90",
    "simple.error.start": "\u8ACB\u5148\u555F\u52D5 sd-server\uFF1A\u89E3\u58D3\u9810\u7DE8\u8B6F\u5305\u5F8C\u57F7\u884C start-server.bat\uFF0C\u9810\u8A2D http://127.0.0.1:1234",
    "simple.error.http": "\u8ACB\u6C42\u5931\u6557",
    "simple.error.empty": "\u670D\u52D9\u6C92\u6709\u56DE\u50B3\u5716\u7247\uFF0C\u8ACB\u5230 sd-server \u67E5\u770B\u65E5\u8A8C"
  },
  en: {
    "simple.title": "Simple Local Text to Image",
    "simple.menu.title": "Simple Text to Image",
    "simple.menu.desc": "Type text and let a local sd-server generate the image. No workflows, no model picking.",
    "simple.hint": "Send your text to a local sd-server and get the image back. No ComfyUI, no workflows, no model picking.",
    "simple.server": "Server URL",
    "simple.test": "Test",
    "simple.online": "Connected",
    "simple.offline": "Offline",
    "simple.checking": "Checking\u2026",
    "simple.models": "models",
    "simple.placeholder": "Describe the image, e.g. a kid playing basketball",
    "simple.generate": "Generate",
    "simple.generating": "Generating",
    "simple.stop": "Stop",
    "simple.download": "Download image",
    "simple.empty": 'Enter some text and click "Generate"; the result appears here.',
    "simple.done": "Done",
    "simple.elapsed": "Elapsed",
    "simple.error.prompt": "Enter the text for your image first",
    "simple.error.connection": "Cannot reach local sd-server \u2014 start the server and check the URL and port",
    "simple.error.cors": "If cross-origin requests are blocked in the packaged app, allow the origin with --cors-origins",
    "simple.error.start": "Start sd-server first: extract the prebuilt archive and run start-server.bat (default http://127.0.0.1:1234)",
    "simple.error.http": "Request failed",
    "simple.error.empty": "The server returned no image \u2014 check the sd-server log"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/image-gen-lite/src/index.tsx
var ENTRY_ID = "image-gen-lite";
var ROUTE = "/admin/data/imagegen-lite";
var ICON = "\u{1F3A8}";
var MENU_KEY = "simple.menu.title";
var DESC_KEY = "simple.menu.desc";
var TITLE_KEY = "simple.title";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dataApi = ctx.getApi("data-admin-core");
    if (!dataApi) throw new Error(`${ENTRY_ID} requires the platform data admin API`);
    const t = createT(ctx);
    dataApi.registerDataEntry({
      id: ENTRY_ID,
      title: t(MENU_KEY),
      route: ROUTE,
      icon: ICON,
      description: t(DESC_KEY)
    });
    ctx.registerRoute({
      path: ROUTE,
      title: t(TITLE_KEY),
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(SimpleImagePage, { t: createT(routeCtx) })
    });
    cleanup = () => dataApi.unregisterDataEntry(ENTRY_ID);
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
