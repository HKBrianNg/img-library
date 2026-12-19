// plugins/ollama-chat/manifest.json
var manifest_default = {
  id: "ollama-chat",
  name: "Local AI Chat",
  nameI18n: {
    "zh-CN": "\u672C\u5730 AI \u5BF9\u8BDD",
    "zh-TW": "\u672C\u5730 AI \u5C0D\u8A71",
    en: "Local AI Chat"
  },
  version: "1.0.0",
  entitlement: "dashboard",
  publisher: "OpenEDU Labs",
  description: "\u7BA1\u7406\u672C\u673A Ollama \u6A21\u578B\uFF08\u542F\u52A8\u3001\u505C\u6B62\u3001\u591A\u9009\u6279\u91CF\u64CD\u4F5C\uFF09\uFF0C\u7528\u5BF9\u8BDD\u754C\u9762\u804A\u5929\uFF0C\u5E76\u7EF4\u62A4\u5E38\u95EE\u8BCD\u3002",
  descriptionI18n: {
    "zh-CN": "\u7BA1\u7406\u672C\u673A Ollama \u6A21\u578B\uFF08\u542F\u52A8\u3001\u505C\u6B62\u3001\u591A\u9009\u6279\u91CF\u64CD\u4F5C\uFF09\uFF0C\u7528\u5BF9\u8BDD\u754C\u9762\u804A\u5929\uFF0C\u5E76\u7EF4\u62A4\u5E38\u95EE\u8BCD\u3002",
    "zh-TW": "\u7BA1\u7406\u672C\u6A5F Ollama \u6A21\u578B\uFF08\u555F\u52D5\u3001\u505C\u6B62\u3001\u591A\u9078\u6279\u91CF\u64CD\u4F5C\uFF09\uFF0C\u7528\u5C0D\u8A71\u754C\u9762\u804A\u5929\uFF0C\u4E26\u7DAD\u8B77\u5E38\u554F\u8A5E\u3002",
    en: "Manage local Ollama models (load, unload, multi-select batch actions), chat in a polished dialog, and maintain your frequent prompts."
  },
  icon: "\u{1F916}",
  downloads: 0,
  rating: 4.8,
  ratingCount: 1,
  publishedAt: "2026-12-19",
  lastUpdated: "2026-12-19",
  categories: ["dashboard", "tools"],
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

// plugins/ollama-chat/src/api.ts
var DEFAULT_BASE_URL = "http://localhost:11434";
function base(url) {
  return url.trim().replace(/\/+$/, "") || DEFAULT_BASE_URL;
}
async function request(url, init) {
  const response = await fetch(url, init);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response;
}
async function fetchModels(url) {
  const data = await (await request(`${base(url)}/api/tags`)).json();
  return Array.isArray(data.models) ? data.models : [];
}
async function fetchRunning(url) {
  const data = await (await request(`${base(url)}/api/ps`)).json();
  return Array.isArray(data.models) ? data.models : [];
}
async function startModel(url, model) {
  await request(`${base(url)}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, keep_alive: "5m", stream: false })
  });
}
async function stopModel(url, model) {
  await request(`${base(url)}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, keep_alive: 0, stream: false })
  });
}
async function pullModel(url, model, onProgress, signal) {
  const response = await request(`${base(url)}/api/pull`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model, stream: true }),
    signal
  });
  const consume = (line) => {
    const text = line.trim();
    if (!text) return;
    let chunk;
    try {
      chunk = JSON.parse(text);
    } catch {
      return;
    }
    if (chunk.error) throw new Error(chunk.error);
    onProgress(chunk);
  };
  if (!response.body) {
    consume(await response.text());
    return;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let index = buffer.indexOf("\n");
    while (index >= 0) {
      consume(buffer.slice(0, index));
      buffer = buffer.slice(index + 1);
      index = buffer.indexOf("\n");
    }
  }
  consume(buffer);
}
async function streamChat(url, payload, onChunk, signal) {
  const response = await request(`${base(url)}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, stream: true }),
    signal
  });
  if (!response.body) {
    onChunk(await response.json());
    return;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  const consume = (line) => {
    const text = line.trim();
    if (!text) return;
    try {
      onChunk(JSON.parse(text));
    } catch {
    }
  };
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let index = buffer.indexOf("\n");
    while (index >= 0) {
      consume(buffer.slice(0, index));
      buffer = buffer.slice(index + 1);
      index = buffer.indexOf("\n");
    }
  }
  consume(buffer);
}
function formatSize(bytes) {
  if (!bytes || bytes <= 0) return "";
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(1)} GB`;
  return `${Math.round(bytes / 1024 ** 2)} MB`;
}

// plugins/ollama-chat/src/recommendedModels.ts
function localizedText(value, locale) {
  return value?.[locale] ?? value?.["zh-CN"] ?? value?.en ?? "";
}
function stringList(value) {
  return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
}
function localizedMap(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const source = value;
  const result = {};
  ["zh-CN", "zh-TW", "en"].forEach((key) => {
    if (typeof source[key] === "string") result[key] = source[key];
  });
  return result;
}
async function fetchRecommendedModels(url) {
  if (!url) return [];
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return [];
    const parsed = JSON.parse(await response.text());
    if (!parsed || typeof parsed !== "object") return [];
    const raw = parsed.models;
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const source = item;
      if (typeof source.tag !== "string" || !source.tag.trim()) return [];
      return [
        {
          tag: source.tag.trim(),
          size: typeof source.size === "string" ? source.size : void 0,
          ram: typeof source.ram === "string" ? source.ram : void 0,
          langs: stringList(source.langs),
          caps: stringList(source.caps),
          label: localizedMap(source.label),
          hint: localizedMap(source.hint)
        }
      ];
    });
  } catch {
    return [];
  }
}

// plugins/ollama-chat/src/quickPrompts.ts
var STORAGE_KEY = "openedu-ollama-chat.quick-prompts.v1";
var DEFAULTS = {
  "zh-CN": [
    "\u7528\u4E00\u53E5\u8BDD\u89E3\u91CA\u4EC0\u4E48\u662F\u5927\u8BED\u8A00\u6A21\u578B",
    "\u628A\u8FD9\u6BB5\u8BDD\u6539\u5199\u5F97\u7B80\u6D01\u6E05\u695A",
    "\u7ED9\u6211\u4E09\u4E2A\u5B66\u4E60\u82F1\u6587\u77ED\u53E5\u7684\u65B9\u6CD5",
    "\u603B\u7ED3\u4E0B\u9762\u8FD9\u6BB5\u6587\u5B57\u7684\u8981\u70B9"
  ],
  "zh-TW": [
    "\u7528\u4E00\u53E5\u8A71\u89E3\u91CB\u4EC0\u9EBC\u662F\u5927\u578B\u8A9E\u8A00\u6A21\u578B",
    "\u628A\u9019\u6BB5\u8A71\u6539\u5BEB\u5F97\u7C21\u6F54\u6E05\u695A",
    "\u7D66\u6211\u4E09\u500B\u5B78\u7FD2\u82F1\u6587\u77ED\u53E5\u7684\u65B9\u6CD5",
    "\u7E3D\u7D50\u4E0B\u9762\u9019\u6BB5\u6587\u5B57\u7684\u91CD\u9EDE"
  ],
  en: [
    "Explain what a large language model is in one sentence",
    "Rewrite this paragraph to be concise and clear",
    "Give me three ways to practise everyday English phrases",
    "Summarise the key points of the text below"
  ]
};
function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
function toTexts(value) {
  if (!Array.isArray(value)) return null;
  const texts = value.map(
    (item) => typeof item === "string" ? item : item?.text
  ).filter((text) => typeof text === "string" && Boolean(text.trim())).map((text) => text.trim());
  return texts.length ? texts : null;
}
function pickLocaleTexts(parsed, locale) {
  if (!parsed || typeof parsed !== "object") return null;
  const root = parsed;
  const source = root.prompts && typeof root.prompts === "object" ? root.prompts : root;
  if (Array.isArray(source)) return toTexts(source);
  const byLocale = source;
  return toTexts(byLocale[locale]) ?? toTexts(byLocale["zh-CN"]) ?? null;
}
async function fetchPromptDefaults(url, locale) {
  if (url) {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (response.ok) {
        const parsed = JSON.parse(await response.text());
        const texts = pickLocaleTexts(parsed, locale);
        if (texts) return { texts, fromFile: true };
      }
    } catch {
    }
  }
  return { texts: DEFAULTS[locale], fromFile: false };
}
function defaultQuickPrompts(locale) {
  return DEFAULTS[locale].map((text) => ({ id: makeId(), text }));
}
function hasSavedQuickPrompts() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}
function clearQuickPrompts() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
  }
}
function loadQuickPrompts(locale) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultQuickPrompts(locale);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultQuickPrompts(locale);
    return parsed.filter((item) => Boolean(item && typeof item === "object")).map((item) => ({
      id: typeof item.id === "string" && item.id ? item.id : makeId(),
      text: typeof item.text === "string" ? item.text : ""
    })).filter((item) => item.text.trim());
  } catch {
    return defaultQuickPrompts(locale);
  }
}
function saveQuickPrompts(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
  }
}

// plugins/ollama-chat/src/OllamaChatPage.css
var style = document.createElement("style");
style.textContent = "/* \u672C\u5730 AI \u5BF9\u8BDD\u63D2\u4EF6\u6837\u5F0F\uFF1A\u968F bundle \u6CE8\u5165 <style>\uFF0C\u4E0D\u5F71\u54CD\u5E73\u53F0\u5176\u5B83\u9875\u9762\u3002 */\n\n.ollama-chat {\n  --oc-primary: #6366f1;\n  --oc-primary-2: #8b5cf6;\n  --oc-ink: #1f2937;\n  --oc-muted: #8a94a6;\n  --oc-line: #e9edf5;\n  /* \u5DE6\u53F3\u4E24\u680F\u5171\u7528\u540C\u4E00\u9AD8\u5EA6\uFF0C\u5E95\u90E8\u5BF9\u9F50\uFF1B\u6309\u89C6\u53E3\u6536\u655B\u907F\u514D\u6491\u51FA\u6574\u9875\u6EDA\u52A8\u3002 */\n  --oc-panel-height: clamp(320px, calc(100vh - 270px), 540px);\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 4px 0 12px;\n  color: var(--oc-ink);\n  font-family: inherit;\n  box-sizing: border-box;\n}\n.ollama-chat *,\n.ollama-chat *::before,\n.ollama-chat *::after {\n  box-sizing: border-box;\n}\n\n.ollama-chat__header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 14px;\n  padding: 14px 20px;\n  margin-bottom: 10px;\n  border-radius: 18px;\n  background: linear-gradient(120deg, #4f46e5 0%, #7c3aed 55%, #a855f7 100%);\n  box-shadow: 0 10px 26px rgba(99, 102, 241, 0.24);\n  color: #fff;\n}\n.ollama-chat__brand {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.ollama-chat__logo {\n  display: grid;\n  place-items: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.18);\n  font-size: 26px;\n}\n.ollama-chat__brand h2 {\n  margin: 0 0 3px;\n  font-size: 19px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n}\n.ollama-chat__brand p {\n  margin: 0;\n  font-size: 12px;\n  opacity: 0.82;\n}\n.ollama-chat__server {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n.ollama-chat__server label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  opacity: 0.9;\n}\n.ollama-chat__url {\n  width: 210px;\n  padding: 7px 10px;\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  border-radius: 9px;\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n  font: inherit;\n  font-size: 12px;\n  outline: none;\n}\n.ollama-chat__url:focus {\n  background: rgba(255, 255, 255, 0.24);\n  border-color: #fff;\n}\n.ollama-chat__header .ollama-btn {\n  background: rgba(255, 255, 255, 0.18);\n  border-color: rgba(255, 255, 255, 0.35);\n  color: #fff;\n}\n.ollama-chat__header .ollama-btn:hover {\n  background: rgba(255, 255, 255, 0.3);\n}\n.ollama-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 5px 11px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.18);\n  font-size: 12px;\n  white-space: nowrap;\n}\n.ollama-badge i {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #fb7185;\n}\n.ollama-badge.is-online i {\n  background: #4ade80;\n  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.24);\n}\n\n.ollama-chat__error {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 14px;\n  margin-bottom: 12px;\n  border: 1px solid #fecaca;\n  border-radius: 12px;\n  background: #fff5f5;\n  color: #b91c1c;\n  font-size: 12px;\n}\n.ollama-chat__error button {\n  border: 0;\n  background: transparent;\n  color: #b91c1c;\n  text-decoration: underline;\n  cursor: pointer;\n  font: inherit;\n}\n\n.ollama-chat__layout {\n  display: grid;\n  grid-template-columns: minmax(300px, 400px) minmax(0, 1fr);\n  gap: 14px;\n  align-items: start;\n}\n.ollama-chat__side {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n  /* \u9AD8\u5EA6\u4E0E\u53F3\u4FA7\u5BF9\u8BDD\u6846\u4E00\u81F4\uFF1B\u5185\u5BB9\u8D85\u51FA\u65F6\u53EA\u5728\u8FD9\u680F\u5185\u6EDA\uFF0C\u4E0D\u628A\u6574\u9875\u6491\u957F\u3002 */\n  height: var(--oc-panel-height);\n  overflow-y: auto;\n}\n.ollama-card {\n  padding: 16px;\n  border: 1px solid var(--oc-line);\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 3px 14px rgba(31, 41, 55, 0.05);\n  min-width: 0;\n}\n.ollama-card__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.ollama-card__head h3 {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 700;\n}\n/* \u5DE6\u4FA7\u4E24\u5F20\u7EF4\u62A4\u5361\u7D27\u51D1\u6392\u5E03\uFF0C\u914D\u5408\u4E00\u5C4F\u9AD8\u5EA6 */\n.ollama-chat__side .ollama-card {\n  padding: 12px;\n}\n.ollama-chat__side .ollama-card__head {\n  margin-bottom: 8px;\n}\n.ollama-check,\n.ollama-select {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  color: var(--oc-muted);\n  white-space: nowrap;\n}\n.ollama-check input {\n  accent-color: var(--oc-primary);\n}\n.ollama-select select {\n  padding: 5px 8px;\n  border: 1px solid var(--oc-line);\n  border-radius: 8px;\n  background: #f8f9fd;\n  color: var(--oc-ink);\n  font: inherit;\n  font-size: 12px;\n  max-width: 160px;\n}\n.ollama-btn {\n  padding: 6px 11px;\n  border: 1px solid var(--oc-line);\n  border-radius: 9px;\n  background: #fff;\n  color: #4b5563;\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background 0.15s, box-shadow 0.15s, transform 0.15s;\n}\n.ollama-btn:hover:not(:disabled) {\n  background: #f4f5ff;\n  border-color: #c7d2fe;\n  transform: translateY(-1px);\n}\n.ollama-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.ollama-btn--primary {\n  border-color: transparent;\n  background: linear-gradient(120deg, var(--oc-primary), var(--oc-primary-2));\n  color: #fff;\n  box-shadow: 0 3px 10px rgba(99, 102, 241, 0.24);\n}\n.ollama-btn--primary:hover:not(:disabled) {\n  background: linear-gradient(120deg, #5457e8, #7c3aed);\n}\n.ollama-btn--text {\n  border-color: transparent;\n  background: transparent;\n  color: var(--oc-primary);\n  padding: 5px 7px;\n}\n.ollama-btn--stop {\n  border-color: #fecaca;\n  background: #fff1f2;\n  color: #e11d48;\n}\n.ollama-empty {\n  padding: 22px 12px;\n  text-align: center;\n  color: var(--oc-muted);\n  font-size: 12px;\n}\n\n.ollama-models__batch {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 6px;\n  margin-bottom: 8px;\n  border-radius: 11px;\n  background: #f7f8ff;\n}\n.ollama-models__count {\n  margin-right: auto;\n  font-size: 11px;\n  color: var(--oc-muted);\n}\n.ollama-models__list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.ollama-model {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 7px;\n  border: 1px solid var(--oc-line);\n  border-left: 3px solid #e5e7eb;\n  border-radius: 11px;\n  background: #fff;\n  transition: border-color 0.15s, background 0.15s;\n}\n.ollama-model.is-running {\n  border-left-color: #22c55e;\n  background: #f7fefa;\n}\n.ollama-model.is-selected {\n  border-color: #c7d2fe;\n  background: #f5f6ff;\n}\n.ollama-model__check input {\n  accent-color: var(--oc-primary);\n}\n.ollama-model__info {\n  flex: 1;\n  min-width: 0;\n}\n.ollama-model__name {\n  font-size: 13px;\n  font-weight: 600;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ollama-model__meta {\n  margin-top: 3px;\n  font-size: 10px;\n  color: var(--oc-muted);\n}\n.ollama-model__state {\n  padding: 3px 7px;\n  border-radius: 999px;\n  background: #f1f3f8;\n  color: var(--oc-muted);\n  font-size: 10px;\n  white-space: nowrap;\n}\n.ollama-model__state.is-on {\n  background: #dcfce7;\n  color: #15803d;\n}\n\n.ollama-prompts__hint {\n  margin: -2px 0 6px;\n  font-size: 11px;\n  color: var(--oc-muted);\n}\n.ollama-prompts__source {\n  display: block;\n  margin-top: 2px;\n  opacity: 0.75;\n  font-size: 10px;\n}\n.ollama-prompts__list {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.ollama-prompts__row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 8px;\n  border-radius: 9px;\n  background: #f8f9fd;\n  font-size: 11px;\n}\n.ollama-prompts__row span {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ollama-prompts__row button {\n  border: 0;\n  background: transparent;\n  color: var(--oc-primary);\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n.ollama-prompts__row button.is-danger {\n  color: #e11d48;\n}\n.ollama-prompts__form {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  margin-top: 6px;\n}\n.ollama-prompts__form input {\n  flex: 1 1 140px;\n  min-width: 0;\n  padding: 5px 9px;\n  border: 1px solid var(--oc-line);\n  border-radius: 9px;\n  font: inherit;\n  font-size: 12px;\n  outline: none;\n}\n.ollama-prompts__form input:focus {\n  border-color: #a5b4fc;\n}\n\n.ollama-dialog {\n  display: flex;\n  flex-direction: column;\n  /* \u51CF\u6389\u9876\u680F\u3001\u6807\u7B7E\u680F\u3001\u63D2\u4EF6\u6807\u9898\u4E0E\u9875\u811A\u7559\u767D\uFF0C\u5E76\u4E0E\u5DE6\u680F\u5E95\u90E8\u5BF9\u9F50\u3002 */\n  height: var(--oc-panel-height);\n  min-height: 0;\n  padding: 0;\n  overflow: hidden;\n}\n.ollama-dialog__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 10px 14px;\n  border-bottom: 1px solid var(--oc-line);\n  background: #fff;\n}\n.ollama-dialog__title {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 700;\n}\n.ollama-dialog__dot {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: linear-gradient(120deg, var(--oc-primary), var(--oc-primary-2));\n  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.14);\n}\n.ollama-dialog__tools {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.ollama-dialog__body {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 12px 14px;\n  background: radial-gradient(circle at 12% 8%, #f5f6ff 0%, #fbfcff 45%, #fff 100%);\n  scroll-behavior: smooth;\n}\n.ollama-dialog__body::-webkit-scrollbar,\n.ollama-prompts__list::-webkit-scrollbar {\n  width: 8px;\n}\n.ollama-dialog__body::-webkit-scrollbar-thumb,\n.ollama-prompts__list::-webkit-scrollbar-thumb {\n  border-radius: 999px;\n  background: #dfe3f0;\n}\n.ollama-dialog__welcome {\n  display: grid;\n  place-items: center;\n  align-content: center;\n  gap: 10px;\n  height: 100%;\n  color: var(--oc-muted);\n  font-size: 13px;\n  text-align: center;\n}\n.ollama-dialog__welcome span {\n  font-size: 42px;\n}\n.ollama-dialog__welcome p {\n  margin: 0;\n}\n.ollama-msg {\n  display: flex;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.ollama-msg.is-user {\n  flex-direction: row-reverse;\n}\n.ollama-msg__avatar {\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  width: 32px;\n  height: 32px;\n  border-radius: 10px;\n  background: #eef0ff;\n  font-size: 17px;\n}\n.ollama-msg.is-user .ollama-msg__avatar {\n  background: #e9fbe9;\n}\n.ollama-msg__main {\n  max-width: min(78%, 720px);\n  min-width: 0;\n}\n.ollama-msg__who {\n  margin-bottom: 5px;\n  font-size: 11px;\n  color: var(--oc-muted);\n}\n.ollama-msg.is-user .ollama-msg__who {\n  text-align: right;\n}\n.ollama-msg__bubble {\n  padding: 9px 12px;\n  border: 1px solid var(--oc-line);\n  border-radius: 14px 14px 14px 4px;\n  background: #fff;\n  box-shadow: 0 2px 8px rgba(31, 41, 55, 0.04);\n  font-size: 13px;\n  line-height: 1.6;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n.ollama-msg.is-user .ollama-msg__bubble {\n  border-color: transparent;\n  border-radius: 14px 14px 4px 14px;\n  background: linear-gradient(120deg, var(--oc-primary), var(--oc-primary-2));\n  color: #fff;\n}\n.ollama-msg__bubble.is-error {\n  border-color: #fecaca;\n  background: #fff5f5;\n  color: #b91c1c;\n}\n.ollama-msg__thinking {\n  margin-bottom: 7px;\n  border: 1px dashed #d8dcf0;\n  border-radius: 10px;\n  background: #fafaff;\n  font-size: 11px;\n  color: var(--oc-muted);\n}\n.ollama-msg__thinking summary {\n  padding: 7px 10px;\n  cursor: pointer;\n}\n.ollama-msg__thinking pre {\n  max-height: 180px;\n  overflow: auto;\n  margin: 0;\n  padding: 0 10px 10px;\n  font: inherit;\n  white-space: pre-wrap;\n}\n.ollama-msg__cursor {\n  animation: oc-blink 1s steps(2, start) infinite;\n  color: var(--oc-primary);\n}\n@keyframes oc-blink {\n  to {\n    visibility: hidden;\n  }\n}\n.ollama-dialog__foot {\n  padding: 8px 12px 12px;\n  border-top: 1px solid var(--oc-line);\n  background: #fff;\n}\n.ollama-dialog__notice {\n  padding: 7px 10px;\n  margin-bottom: 9px;\n  border: 1px solid #fde68a;\n  border-radius: 9px;\n  background: #fffbeb;\n  color: #92400e;\n  font-size: 11px;\n}\n.ollama-dialog__chips {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n  max-height: 76px;\n  overflow-y: auto;\n  margin-bottom: 9px;\n}\n.ollama-chip {\n  max-width: 260px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding: 5px 10px;\n  border: 1px solid #e0e3ff;\n  border-radius: 999px;\n  background: #f7f8ff;\n  color: #5457b1;\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n.ollama-chip:hover {\n  background: #eceeff;\n}\n.ollama-dialog__input {\n  display: flex;\n  align-items: flex-end;\n  gap: 8px;\n}\n.ollama-dialog__input textarea {\n  flex: 1;\n  min-width: 0;\n  min-height: 44px;\n  max-height: 120px;\n  padding: 11px 12px;\n  border: 1px solid var(--oc-line);\n  border-radius: 12px;\n  background: #fbfcff;\n  color: var(--oc-ink);\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  resize: vertical;\n  outline: none;\n}\n.ollama-dialog__input textarea:focus {\n  border-color: #a5b4fc;\n  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);\n}\n.ollama-dialog__input .ollama-btn {\n  padding: 11px 16px;\n}\n\n/* \u53EF\u9009\u6A21\u578B\u5F39\u5C42\uFF1A\u4E0D\u5360\u9875\u9762\u9AD8\u5EA6\uFF0C\u6E05\u5355\u7531 AI/models.json \u63D0\u4F9B */\n.ollama-modal {\n  position: fixed;\n  inset: 0;\n  z-index: 1200;\n  display: grid;\n  place-items: center;\n  padding: 24px;\n  background: rgba(17, 24, 39, 0.45);\n}\n.ollama-modal__panel {\n  display: flex;\n  flex-direction: column;\n  width: min(780px, 100%);\n  max-height: min(82vh, 720px);\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.28);\n  overflow: hidden;\n}\n.ollama-modal__head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 14px 18px;\n  border-bottom: 1px solid var(--oc-line);\n}\n.ollama-modal__head h3 {\n  margin: 0 0 4px;\n  font-size: 16px;\n}\n.ollama-modal__head p {\n  margin: 0;\n  font-size: 11px;\n  color: var(--oc-muted);\n}\n.ollama-modal__list {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 10px;\n  overflow-y: auto;\n  padding: 12px 16px 16px;\n}\n.ollama-modal__item {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 11px 12px;\n  border: 1px solid var(--oc-line);\n  border-radius: 12px;\n  background: #fcfdff;\n}\n.ollama-modal__item.is-installed {\n  border-color: #c7d2fe;\n  background: #f7f8ff;\n}\n.ollama-modal__top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.ollama-modal__tag {\n  font-size: 13px;\n  font-family: ui-monospace, Consolas, monospace;\n}\n.ollama-modal__state {\n  font-size: 10px;\n  color: var(--oc-muted);\n  white-space: nowrap;\n}\n.ollama-modal__item.is-installed .ollama-modal__state {\n  color: #15803d;\n}\n.ollama-modal__label {\n  font-size: 12px;\n  font-weight: 600;\n}\n.ollama-modal__meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px;\n}\n.ollama-modal__meta span {\n  padding: 2px 6px;\n  border-radius: 6px;\n  background: #eef0f8;\n  color: #6b7280;\n  font-size: 10px;\n}\n.ollama-modal__hint {\n  margin: 2px 0 0;\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--oc-muted);\n}\n.ollama-modal__progress {\n  margin: 4px 0 2px;\n}\n.ollama-modal__progress-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 4px;\n  font-size: 10px;\n  color: var(--oc-primary);\n}\n.ollama-modal__progress-top span {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.ollama-modal__progress-top span:last-child {\n  flex-shrink: 0;\n  color: var(--oc-muted);\n}\n.ollama-modal__progress-track {\n  height: 6px;\n  border-radius: 999px;\n  background: #e9ecf7;\n  overflow: hidden;\n}\n.ollama-modal__progress-fill {\n  height: 100%;\n  border-radius: 999px;\n  background: linear-gradient(90deg, var(--oc-primary), var(--oc-primary-2));\n  transition: width 0.2s ease;\n}\n.ollama-modal__progress-track.is-indeterminate .ollama-modal__progress-fill {\n  animation: oc-pull-indeterminate 1.2s ease-in-out infinite;\n}\n@keyframes oc-pull-indeterminate {\n  0% { transform: translateX(-100%); }\n  100% { transform: translateX(600%); }\n}\n.ollama-modal__actions {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: auto;\n  padding-top: 4px;\n}\n\n@media (max-width: 980px) {\n  .ollama-chat__layout {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .ollama-chat__side {\n    height: auto;\n  }\n  .ollama-dialog {\n    height: clamp(300px, calc(100vh - 420px), 440px);\n  }\n}\n";
style.dataset.openeduPlugin = "ollama-chat";
document.head.appendChild(style);

// plugins/ollama-chat/src/OllamaChatPage.tsx
var BASE_URL_KEY = "openedu-ollama-chat.base-url.v1";
var CHAT_MODEL_KEY = "openedu-ollama-chat.chat-model.v1";
var THINK_KEY = "openedu-ollama-chat.think.v1";
function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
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
function parameterScale(item) {
  const raw = item.details?.parameter_size ?? "";
  const match = raw.match(/([\d.]+)\s*B/i);
  return match ? Number.parseFloat(match[1]) || 0 : 0;
}
function preferredModel(list) {
  const best = list.reduce(
    (current, item) => !current || parameterScale(item) > parameterScale(current) ? item : current,
    null
  );
  return best?.name ?? list[0]?.name ?? "";
}
function stageLabel(status, t) {
  if (!status) return t("ollama.models.pulling");
  if (status === "pulling manifest") return t("ollama.models.stage.manifest");
  if (/verifying/i.test(status)) return t("ollama.models.stage.verify");
  if (/writing/i.test(status)) return t("ollama.models.stage.write");
  if (status === "success") return t("ollama.models.stage.done");
  if (status.startsWith("pulling ")) {
    return `${t("ollama.models.stage.download")} ${status.slice(8, 18)}`;
  }
  return status;
}
function langLabel(code, t) {
  const key = `ollama.models.lang.${code}`;
  const value = t(key);
  return value === key ? code : value;
}
function describeError(cause, t) {
  const text = cause instanceof Error ? cause.message : String(cause ?? "");
  if (/^HTTP \d+/.test(text)) return `${t("ollama.error.http")} (${text})`;
  const hint = typeof window !== "undefined" && window.location.protocol === "file:" ? ` \xB7 ${t("ollama.error.cors")}` : "";
  return `${t("ollama.error.connection")}${hint}`;
}
function OllamaChatPage({ t, locale, promptUrl, modelsUrl }) {
  const [baseUrl, setBaseUrl] = useState(() => readSetting(BASE_URL_KEY, DEFAULT_BASE_URL));
  const [models, setModels] = useState([]);
  const [running, setRunning] = useState([]);
  const [online, setOnline] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState({});
  const [selected, setSelected] = useState([]);
  const [activeModel, setActiveModel] = useState(() => readSetting(CHAT_MODEL_KEY, ""));
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [messages2, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [think, setThink] = useState(() => readSetting(THINK_KEY, "") !== "0");
  const [prompts, setPrompts] = useState(() => loadQuickPrompts(locale));
  const [promptDefaults, setPromptDefaults] = useState(
    () => defaultQuickPrompts(locale).map((item) => item.text)
  );
  const [promptFromFile, setPromptFromFile] = useState(false);
  const [draft, setDraft] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [showModels, setShowModels] = useState(false);
  const [pulling, setPulling] = useState(null);
  const [pullProgress, setPullProgress] = useState(null);
  const [pullError, setPullError] = useState("");
  const abortRef = useRef(null);
  const pullAbortRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const draftRef = useRef(null);
  useEffect(() => writeSetting(BASE_URL_KEY, baseUrl), [baseUrl]);
  useEffect(() => writeSetting(CHAT_MODEL_KEY, activeModel), [activeModel]);
  useEffect(() => writeSetting(THINK_KEY, think ? "1" : "0"), [think]);
  useEffect(() => {
    let cancelled = false;
    void fetchPromptDefaults(promptUrl, locale).then(({ texts, fromFile }) => {
      if (cancelled) return;
      setPromptDefaults(texts);
      setPromptFromFile(fromFile);
      if (!hasSavedQuickPrompts()) {
        setPrompts(texts.map((text) => ({ id: uid(), text })));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [promptUrl, locale]);
  useEffect(() => {
    let cancelled = false;
    void fetchRecommendedModels(modelsUrl).then((list) => {
      if (!cancelled) setRecommended(list);
    });
    return () => {
      cancelled = true;
    };
  }, [modelsUrl]);
  const refresh = useCallback(async () => {
    try {
      const [list, active] = await Promise.all([fetchModels(baseUrl), fetchRunning(baseUrl)]);
      setModels(list);
      setRunning(active.map((item) => item.name));
      setOnline(true);
      setError("");
      setActiveModel(
        (previous) => previous && list.some((item) => item.name === previous) ? previous : preferredModel(list)
      );
      setSelected((previous) => previous.filter((name) => list.some((item) => item.name === name)));
    } catch (cause) {
      setOnline(false);
      setModels([]);
      setRunning([]);
      setError(describeError(cause, t));
    }
  }, [baseUrl, t]);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  useEffect(() => {
    if (!autoRefresh) return;
    const timer = window.setInterval(() => {
      if (!abortRef.current) void refresh();
    }, 5e3);
    return () => window.clearInterval(timer);
  }, [autoRefresh, refresh]);
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages2]);
  useEffect(
    () => () => {
      abortRef.current?.abort();
      pullAbortRef.current?.abort();
    },
    []
  );
  const actOnModels = useCallback(
    async (names, action) => {
      const pending = names.filter((name) => !busy[name]);
      if (!pending.length) return;
      setBusy((previous) => {
        const next = { ...previous };
        pending.forEach((name) => {
          next[name] = true;
        });
        return next;
      });
      await Promise.all(
        pending.map(async (name) => {
          try {
            if (action === "start") await startModel(baseUrl, name);
            else await stopModel(baseUrl, name);
          } catch (cause) {
            setError(describeError(cause, t));
          } finally {
            setBusy((previous) => {
              const next = { ...previous };
              delete next[name];
              return next;
            });
          }
        })
      );
      await refresh();
    },
    [busy, baseUrl, refresh, t]
  );
  const toggleSelected = (name) => {
    setSelected(
      (previous) => previous.includes(name) ? previous.filter((item) => item !== name) : [...previous, name]
    );
  };
  const sendMessage = async (text) => {
    const content = (text ?? input).trim();
    if (!content || streaming) return;
    if (!activeModel) {
      setError(t("ollama.chat.noModel"));
      return;
    }
    const history = messages2.filter((message) => !message.error && message.content).map((message) => ({ role: message.role, content: message.content }));
    const assistantId = uid();
    setMessages((previous) => [
      ...previous,
      { id: uid(), role: "user", content },
      { id: assistantId, role: "assistant", content: "", thinking: "" }
    ]);
    setInput("");
    setStreaming(true);
    setError("");
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      await streamChat(
        baseUrl,
        {
          model: activeModel,
          messages: [...history, { role: "user", content }],
          system: t("ollama.chat.system"),
          // 只有声明 thinking 能力的模型才接受 think 参数，避免不支持的模型报 400。
          think: think && (models.find((item) => item.name === activeModel)?.capabilities?.includes("thinking") ?? false)
        },
        (chunk) => {
          if (chunk.error) throw new Error(chunk.error);
          const contentPart = chunk.message?.content ?? "";
          const thinkingPart = chunk.message?.thinking ?? chunk.thinking ?? "";
          setMessages(
            (previous) => previous.map(
              (message) => message.id === assistantId ? {
                ...message,
                content: message.content + contentPart,
                thinking: (message.thinking ?? "") + thinkingPart
              } : message
            )
          );
        },
        controller.signal
      );
    } catch (cause) {
      if (controller.signal.aborted) {
        setMessages(
          (previous) => previous.map(
            (message) => message.id === assistantId && !message.content ? { ...message, content: t("ollama.chat.stopped") } : message
          )
        );
      } else {
        const text2 = describeError(cause, t);
        setMessages(
          (previous) => previous.map(
            (message) => message.id === assistantId ? { ...message, content: text2, error: true } : message
          )
        );
      }
    } finally {
      setStreaming(false);
      abortRef.current = null;
      void refresh();
    }
  };
  const stopGeneration = () => {
    abortRef.current?.abort();
  };
  const commitPrompts = (next) => {
    setPrompts(next);
    saveQuickPrompts(next);
  };
  const saveDraft = () => {
    const text = draft.trim();
    if (!text) return;
    if (editingId) {
      commitPrompts(prompts.map((item) => item.id === editingId ? { ...item, text } : item));
    } else {
      commitPrompts([...prompts, { id: uid(), text }]);
    }
    setDraft("");
    setEditingId(null);
  };
  const startEditing = (item) => {
    setEditingId(item.id);
    setDraft(item.text);
    draftRef.current?.focus();
  };
  const chooseRecommended = (tag) => {
    setActiveModel(tag);
    setShowModels(false);
  };
  const startPull = async (tag) => {
    if (pulling) return;
    const controller = new AbortController();
    pullAbortRef.current = controller;
    setPulling(tag);
    setPullProgress(null);
    setPullError("");
    try {
      await pullModel(baseUrl, tag, (progress) => setPullProgress(progress), controller.signal);
      await refresh();
      setActiveModel(tag);
    } catch (cause) {
      if (!controller.signal.aborted) setPullError(describeError(cause, t));
    } finally {
      pullAbortRef.current = null;
      setPulling(null);
      setPullProgress(null);
    }
  };
  const selectedLabel = useMemo(() => `${t("ollama.model.selected")} ${selected.length}`, [selected.length, t]);
  const activeInfo = useMemo(
    () => models.find((item) => item.name === activeModel),
    [models, activeModel]
  );
  const smallModel = Boolean(activeInfo && parameterScale(activeInfo) > 0 && parameterScale(activeInfo) < 2);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-chat" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("header", { className: "ollama-chat__header" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-chat__brand" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ollama-chat__logo" }, "\u{1F916}"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", null, t("ollama.menu.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("ollama.menu.desc")))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-chat__server" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: `ollama-badge ${online ? "is-online" : "is-offline"}` }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("i", null), " ", online ? t("ollama.online") : t("ollama.offline")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("ollama.server"), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      className: "ollama-chat__url",
      value: baseUrl,
      onChange: (event) => setBaseUrl(event.target.value),
      onBlur: () => void refresh(),
      onKeyDown: (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          void refresh();
        }
      },
      spellCheck: false
    }
  )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ollama-btn", onClick: () => void refresh() }, "\u21BB ", t("ollama.refresh")))), error ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-chat__error" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, "\u26A0\uFE0F ", error), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => void refresh() }, t("ollama.error.check"))) : null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-chat__layout" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("aside", { className: "ollama-chat__side" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ollama-card ollama-models" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-card__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("ollama.model.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { className: "ollama-check" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      type: "checkbox",
      checked: autoRefresh,
      onChange: (event) => setAutoRefresh(event.target.checked)
    }
  ), t("ollama.model.autoRefresh")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--text",
      onClick: () => setShowModels(true)
    },
    "\u{1F4CB} ",
    t("ollama.models.open")
  )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-models__batch" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ollama-models__count" }, selectedLabel), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--primary",
      disabled: !selected.length,
      onClick: () => void actOnModels(selected, "start")
    },
    "\u25B6 ",
    t("ollama.model.batchStart")
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn",
      disabled: !selected.length,
      onClick: () => void actOnModels(selected, "stop")
    },
    "\u25A0 ",
    t("ollama.model.batchStop")
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--text",
      onClick: () => setSelected(models.map((item) => item.name))
    },
    t("ollama.model.selectAll")
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--text",
      onClick: () => setSelected([])
    },
    t("ollama.model.clearSelection")
  )), !models.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-empty" }, online ? t("ollama.model.empty") : t("ollama.error.connection")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-models__list" }, models.map((item) => {
    const isRunning = running.includes(item.name);
    const isBusy = Boolean(busy[item.name]);
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: item.name,
        className: `ollama-model ${isRunning ? "is-running" : ""} ${selected.includes(item.name) ? "is-selected" : ""}`
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { className: "ollama-model__check" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "input",
        {
          type: "checkbox",
          checked: selected.includes(item.name),
          onChange: () => toggleSelected(item.name)
        }
      )),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-model__info" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-model__name" }, item.name), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-model__meta" }, formatSize(item.size), item.details?.parameter_size ? ` \xB7 ${item.details.parameter_size}` : "", item.details?.quantization_level ? ` \xB7 ${item.details.quantization_level}` : "")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: `ollama-model__state ${isRunning ? "is-on" : ""}` }, isRunning ? t("ollama.model.running") : t("ollama.model.stopped")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          className: `ollama-btn ${isRunning ? "" : "ollama-btn--primary"}`,
          disabled: isBusy,
          onClick: () => void actOnModels([item.name], isRunning ? "stop" : "start")
        },
        isBusy ? "\u2026" : isRunning ? t("ollama.model.stop") : t("ollama.model.start")
      )
    );
  }))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ollama-card ollama-prompts" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-card__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("ollama.prompts.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--text",
      onClick: () => {
        clearQuickPrompts();
        setPrompts(promptDefaults.map((text) => ({ id: uid(), text })));
      }
    },
    t("ollama.prompts.reset")
  )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ollama-prompts__hint" }, t("ollama.prompts.hint"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ollama-prompts__source" }, promptFromFile ? t("ollama.prompts.source") : t("ollama.prompts.sourceBuiltin"))), !prompts.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-empty" }, t("ollama.prompts.empty")) : null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-prompts__list" }, prompts.map((item) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: item.id, className: "ollama-prompts__row" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { title: item.text }, item.text), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => startEditing(item) }, t("ollama.prompts.edit")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "is-danger",
      onClick: () => commitPrompts(prompts.filter((p) => p.id !== item.id))
    },
    t("ollama.prompts.delete")
  )))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-prompts__form" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      ref: draftRef,
      value: draft,
      placeholder: t("ollama.prompts.placeholder"),
      onChange: (event) => setDraft(event.target.value),
      onKeyDown: (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          saveDraft();
        }
      }
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ollama-btn ollama-btn--primary", onClick: saveDraft }, editingId ? t("ollama.prompts.save") : t("ollama.prompts.add")), editingId ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--text",
      onClick: () => {
        setEditingId(null);
        setDraft("");
      }
    },
    t("ollama.prompts.cancel")
  ) : null))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ollama-card ollama-dialog" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__title" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ollama-dialog__dot" }), t("ollama.chat.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__tools" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { className: "ollama-select" }, t("ollama.chat.model"), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "select",
    {
      value: activeModel,
      onChange: (event) => setActiveModel(event.target.value),
      disabled: !models.length
    },
    !models.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "" }, "-") : null,
    models.map((item) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: item.name, value: item.name }, item.name, item.details?.parameter_size ? ` (${item.details.parameter_size})` : ""))
  )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { className: "ollama-check" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      type: "checkbox",
      checked: think,
      onChange: (event) => setThink(event.target.checked)
    }
  ), t("ollama.chat.thinkToggle")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--text",
      onClick: () => setMessages([]),
      disabled: !messages2.length
    },
    t("ollama.chat.clear")
  ))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__body", ref: scrollRef }, !messages2.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__welcome" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, "\u{1F4AC}"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("ollama.chat.empty"))) : messages2.map((message) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: message.id, className: `ollama-msg is-${message.role}` }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-msg__avatar" }, message.role === "user" ? "\u{1F9D1}" : "\u{1F916}"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-msg__main" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-msg__who" }, message.role === "user" ? t("ollama.chat.you") : t("ollama.chat.ai"), message.role === "assistant" && activeModel ? ` \xB7 ${activeModel}` : ""), message.thinking ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("details", { className: "ollama-msg__thinking" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("summary", null, t("ollama.chat.thinking")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("pre", null, message.thinking)) : null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: `ollama-msg__bubble ${message.error ? "is-error" : ""}` }, message.content || (streaming && message.role === "assistant" ? "\u258D" : ""), streaming && message.role === "assistant" && message.content ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ollama-msg__cursor" }, "\u258D") : null))))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__foot" }, smallModel ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__notice" }, "\u26A0\uFE0F ", t("ollama.chat.smallModel")) : null, prompts.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__chips" }, prompts.map((item) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      key: item.id,
      type: "button",
      className: "ollama-chip",
      title: t("ollama.chat.quickHint"),
      onClick: () => {
        setInput(item.text);
        inputRef.current?.focus();
      }
    },
    item.text
  ))) : null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-dialog__input" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "textarea",
    {
      ref: inputRef,
      value: input,
      placeholder: t("ollama.chat.placeholder"),
      onChange: (event) => setInput(event.target.value),
      onKeyDown: (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          void sendMessage();
        }
      }
    }
  ), streaming ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--stop",
      onClick: stopGeneration
    },
    "\u25A0 ",
    t("ollama.chat.stop")
  ) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: "ollama-btn ollama-btn--primary",
      disabled: !input.trim(),
      onClick: () => void sendMessage()
    },
    "\u27A4 ",
    t("ollama.chat.send")
  ))))), showModels ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      className: "ollama-modal",
      onClick: () => {
        if (!pulling) setShowModels(false);
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__panel", onClick: (event) => event.stopPropagation() }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("ollama.models.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("ollama.models.hint"), " \xB7 AI/models.json")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ollama-btn", onClick: () => setShowModels(false) }, "\u2715 ", t("ollama.models.close"))), pullError ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-chat__error" }, "\u26A0\uFE0F ", pullError) : null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__list" }, !recommended.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-empty" }, t("ollama.models.emptyFile")) : recommended.map((item) => {
      const installed = models.some((model) => model.name === item.tag);
      const isPulling = pulling === item.tag;
      const hasBytes = Boolean(pullProgress?.total) && typeof pullProgress?.completed === "number";
      const percent = hasBytes ? Math.min(
        100,
        Math.round((pullProgress?.completed ?? 0) / (pullProgress?.total ?? 1) * 100)
      ) : null;
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          key: item.tag,
          className: `ollama-modal__item ${installed ? "is-installed" : ""}`
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__top" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { className: "ollama-modal__tag" }, item.tag), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ollama-modal__state" }, installed ? t("ollama.models.installed") : item.size ?? "")),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__label" }, localizedText(item.label, locale)),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__meta" }, item.ram ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("ollama.models.ram"), " ", item.ram) : null, item.langs?.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("ollama.models.langs"), " ", item.langs.map((code) => langLabel(code, t)).join(" / ")) : null, item.caps?.map((cap) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { key: cap }, cap))),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ollama-modal__hint" }, localizedText(item.hint, locale)),
        isPulling ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__progress" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__progress-top" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, stageLabel(pullProgress?.status, t)), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, hasBytes ? `${formatSize(pullProgress?.completed)} / ${formatSize(pullProgress?.total)} \xB7 ${percent}%` : t("ollama.models.pulling"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            className: `ollama-modal__progress-track ${percent === null ? "is-indeterminate" : ""}`
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            "div",
            {
              className: "ollama-modal__progress-fill",
              style: { width: `${percent ?? 15}%` }
            }
          )
        )) : null,
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ollama-modal__actions" }, installed ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            className: "ollama-btn ollama-btn--primary",
            onClick: () => chooseRecommended(item.tag)
          },
          t("ollama.models.choose")
        ) : isPulling ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            className: "ollama-btn ollama-btn--stop",
            onClick: () => pullAbortRef.current?.abort()
          },
          "\u25A0 ",
          t("ollama.models.stopPull")
        ) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            className: "ollama-btn",
            disabled: Boolean(pulling),
            onClick: () => void startPull(item.tag)
          },
          "\u2B07 ",
          t("ollama.models.pull")
        ))
      );
    })))
  ) : null);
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

// plugins/ollama-chat/src/i18n.ts
var messages = {
  "zh-CN": {
    "ollama.menu.title": "\u672C\u5730 AI \u5BF9\u8BDD",
    "ollama.menu.desc": "\u7BA1\u7406\u672C\u673A Ollama \u6A21\u578B\uFF0C\u9009\u62E9\u6A21\u578B\u804A\u5929\uFF0C\u7EF4\u62A4\u5E38\u95EE\u8BCD",
    "ollama.server": "\u670D\u52A1\u5730\u5740",
    "ollama.refresh": "\u5237\u65B0",
    "ollama.online": "\u5DF2\u8FDE\u63A5",
    "ollama.offline": "\u672A\u8FDE\u63A5",
    "ollama.model.title": "\u6A21\u578B\u7BA1\u7406",
    "ollama.model.empty": "\u8FD8\u6CA1\u6709\u672C\u5730\u6A21\u578B\uFF0C\u8BF7\u5148\u7528 ollama pull \u62C9\u53D6\u6A21\u578B",
    "ollama.model.start": "\u542F\u52A8",
    "ollama.model.stop": "\u505C\u6B62",
    "ollama.model.running": "\u8FD0\u884C\u4E2D",
    "ollama.model.stopped": "\u5DF2\u505C\u6B62",
    "ollama.model.batchStart": "\u542F\u52A8\u6240\u9009",
    "ollama.model.batchStop": "\u505C\u6B62\u6240\u9009",
    "ollama.model.selectAll": "\u5168\u9009",
    "ollama.model.clearSelection": "\u53D6\u6D88\u9009\u62E9",
    "ollama.model.selected": "\u5DF2\u9009",
    "ollama.model.autoRefresh": "\u6BCF 5 \u79D2\u81EA\u52A8\u5237\u65B0\u72B6\u6001",
    "ollama.models.open": "\u53EF\u9009\u6A21\u578B",
    "ollama.models.title": "\u53EF\u9009\u6A21\u578B\u6E05\u5355",
    "ollama.models.hint": "\u6309\u4F60\u81EA\u5DF1\u7684\u673A\u5668\u5185\u5B58\u4E0E\u8BED\u8A00\u6311\u9009\uFF0C\u6E05\u5355\u53EF\u81EA\u884C\u7EF4\u62A4",
    "ollama.models.installed": "\u5DF2\u5B89\u88C5",
    "ollama.models.choose": "\u9009\u7528",
    "ollama.models.pull": "\u62C9\u53D6",
    "ollama.models.stopPull": "\u505C\u6B62\u62C9\u53D6",
    "ollama.models.pulling": "\u51C6\u5907\u62C9\u53D6\u2026",
    "ollama.models.stage.manifest": "\u8BFB\u53D6\u6E05\u5355",
    "ollama.models.stage.download": "\u4E0B\u8F7D\u4E2D",
    "ollama.models.stage.verify": "\u6821\u9A8C\u4E2D",
    "ollama.models.stage.write": "\u5199\u5165\u4E2D",
    "ollama.models.stage.done": "\u5B8C\u6210",
    "ollama.models.close": "\u5173\u95ED",
    "ollama.models.ram": "\u5185\u5B58",
    "ollama.models.langs": "\u8BED\u8A00",
    "ollama.models.emptyFile": "\u6E05\u5355\u4E3A\u7A7A\u6216\u4E0D\u53EF\u8BFB\uFF0C\u8BF7\u68C0\u67E5 AI/models.json",
    "ollama.models.lang.zh": "\u4E2D\u6587",
    "ollama.models.lang.en": "\u82F1\u6587",
    "ollama.models.lang.multi": "\u591A\u8BED",
    "ollama.models.lang.code": "\u4EE3\u7801",
    "ollama.chat.title": "\u5BF9\u8BDD",
    "ollama.chat.model": "\u6A21\u578B",
    "ollama.chat.placeholder": "\u8F93\u5165\u6D88\u606F\uFF0C\u6309 Enter \u53D1\u9001\u2026",
    "ollama.chat.send": "\u53D1\u9001",
    "ollama.chat.stop": "\u505C\u6B62\u751F\u6210",
    "ollama.chat.clear": "\u6E05\u7A7A\u5BF9\u8BDD",
    "ollama.chat.empty": "\u9009\u597D\u6A21\u578B\uFF0C\u53D1\u4E00\u6761\u6D88\u606F\u5F00\u59CB\u804A\u5929",
    "ollama.chat.thinking": "\u601D\u8003\u8FC7\u7A0B",
    "ollama.chat.thinkToggle": "\u663E\u793A\u601D\u8003\u8FC7\u7A0B",
    "ollama.chat.you": "\u4F60",
    "ollama.chat.ai": "AI",
    "ollama.chat.noModel": "\u8BF7\u5148\u9009\u62E9\u6A21\u578B",
    "ollama.chat.system": "\u4F60\u662F OpenEDU \u7684\u5B66\u4E60\u52A9\u624B\u3002\u53EA\u56DE\u7B54\u6709\u628A\u63E1\u7684\u5185\u5BB9\uFF0C\u7B80\u6D01\u51C6\u786E\uFF1B\u4E0D\u786E\u5B9A\u7684\u4E8B\u5B9E\u8981\u660E\u786E\u8BF4\u300C\u4E0D\u786E\u5B9A\u300D\uFF0C\u7EDD\u4E0D\u7F16\u9020\u6216\u731C\u6D4B\u5355\u8BCD\u3001\u7FFB\u8BD1\u3001\u6570\u5B57\u4E0E\u51FA\u5904\u3002",
    "ollama.chat.smallModel": "\u5F53\u524D\u6A21\u578B\u8F83\u5C0F\uFF0C\u4E8B\u5B9E\u95EE\u7B54\u53EF\u80FD\u4E0D\u51C6\u786E\uFF1B\u5EFA\u8BAE\u5728\u4E0A\u65B9\u5207\u6362\u5230\u66F4\u5927\u7684\u6A21\u578B\u3002",
    "ollama.chat.stopped": "\u5DF2\u505C\u6B62\u751F\u6210",
    "ollama.chat.quickHint": "\u70B9\u51FB\u5E38\u95EE\u8BCD\u586B\u5165\u8F93\u5165\u6846",
    "ollama.prompts.title": "\u5E38\u95EE\u8BCD\u7EF4\u62A4",
    "ollama.prompts.add": "\u65B0\u589E",
    "ollama.prompts.edit": "\u7F16\u8F91",
    "ollama.prompts.delete": "\u5220\u9664",
    "ollama.prompts.save": "\u4FDD\u5B58",
    "ollama.prompts.cancel": "\u53D6\u6D88",
    "ollama.prompts.reset": "\u6062\u590D\u9ED8\u8BA4",
    "ollama.prompts.placeholder": "\u8F93\u5165\u5E38\u95EE\u8BCD\u2026",
    "ollama.prompts.empty": "\u8FD8\u6CA1\u6709\u5E38\u95EE\u8BCD",
    "ollama.prompts.hint": "\u5E38\u95EE\u8BCD\u4F1A\u663E\u793A\u5728\u5BF9\u8BDD\u6846\u4E0A\u65B9\uFF0C\u53EF\u968F\u65F6\u589E\u5220\u6539",
    "ollama.prompts.source": "\u9ED8\u8BA4\u6E05\u5355\uFF1AAI/prompt.json",
    "ollama.prompts.sourceBuiltin": "\u9ED8\u8BA4\u6E05\u5355\uFF1A\u5185\u7F6E\uFF08AI/prompt.json \u6682\u4E0D\u53EF\u7528\uFF09",
    "ollama.error.connection": "\u65E0\u6CD5\u8FDE\u63A5 Ollama\uFF0C\u8BF7\u786E\u8BA4\u670D\u52A1\u5DF2\u542F\u52A8\u4E14\u5730\u5740\u6B63\u786E",
    "ollama.error.cors": "\u6253\u5305\u7248\u4ECE file:// \u8BBF\u95EE\u65F6\uFF0C\u8BF7\u7ED9 Ollama \u8BBE\u7F6E OLLAMA_ORIGINS=* \u5E76\u91CD\u542F\u670D\u52A1",
    "ollama.error.http": "\u8BF7\u6C42\u5931\u8D25",
    "ollama.error.check": "\u68C0\u67E5\u670D\u52A1\u5730\u5740"
  },
  "zh-TW": {
    "ollama.menu.title": "\u672C\u5730 AI \u5C0D\u8A71",
    "ollama.menu.desc": "\u7BA1\u7406\u672C\u6A5F Ollama \u6A21\u578B\uFF0C\u9078\u64C7\u6A21\u578B\u804A\u5929\uFF0C\u7DAD\u8B77\u5E38\u554F\u8A5E",
    "ollama.server": "\u670D\u52D9\u4F4D\u5740",
    "ollama.refresh": "\u91CD\u65B0\u6574\u7406",
    "ollama.online": "\u5DF2\u9023\u7DDA",
    "ollama.offline": "\u672A\u9023\u7DDA",
    "ollama.model.title": "\u6A21\u578B\u7BA1\u7406",
    "ollama.model.empty": "\u9084\u6C92\u6709\u672C\u5730\u6A21\u578B\uFF0C\u8ACB\u5148\u7528 ollama pull \u62C9\u53D6\u6A21\u578B",
    "ollama.model.start": "\u555F\u52D5",
    "ollama.model.stop": "\u505C\u6B62",
    "ollama.model.running": "\u57F7\u884C\u4E2D",
    "ollama.model.stopped": "\u5DF2\u505C\u6B62",
    "ollama.model.batchStart": "\u555F\u52D5\u6240\u9078",
    "ollama.model.batchStop": "\u505C\u6B62\u6240\u9078",
    "ollama.model.selectAll": "\u5168\u9078",
    "ollama.model.clearSelection": "\u53D6\u6D88\u9078\u64C7",
    "ollama.model.selected": "\u5DF2\u9078",
    "ollama.model.autoRefresh": "\u6BCF 5 \u79D2\u81EA\u52D5\u66F4\u65B0\u72C0\u614B",
    "ollama.models.open": "\u53EF\u9078\u6A21\u578B",
    "ollama.models.title": "\u53EF\u9078\u6A21\u578B\u6E05\u55AE",
    "ollama.models.hint": "\u4F9D\u4F60\u81EA\u5DF1\u7684\u6A5F\u5668\u8A18\u61B6\u9AD4\u8207\u8A9E\u8A00\u6311\u9078\uFF0C\u6E05\u55AE\u53EF\u81EA\u884C\u7DAD\u8B77",
    "ollama.models.installed": "\u5DF2\u5B89\u88DD",
    "ollama.models.choose": "\u9078\u7528",
    "ollama.models.pull": "\u62C9\u53D6",
    "ollama.models.stopPull": "\u505C\u6B62\u62C9\u53D6",
    "ollama.models.pulling": "\u6E96\u5099\u62C9\u53D6\u2026",
    "ollama.models.stage.manifest": "\u8B80\u53D6\u6E05\u55AE",
    "ollama.models.stage.download": "\u4E0B\u8F09\u4E2D",
    "ollama.models.stage.verify": "\u6821\u9A57\u4E2D",
    "ollama.models.stage.write": "\u5BEB\u5165\u4E2D",
    "ollama.models.stage.done": "\u5B8C\u6210",
    "ollama.models.close": "\u95DC\u9589",
    "ollama.models.ram": "\u8A18\u61B6\u9AD4",
    "ollama.models.langs": "\u8A9E\u8A00",
    "ollama.models.emptyFile": "\u6E05\u55AE\u70BA\u7A7A\u6216\u4E0D\u53EF\u8B80\uFF0C\u8ACB\u6AA2\u67E5 AI/models.json",
    "ollama.models.lang.zh": "\u4E2D\u6587",
    "ollama.models.lang.en": "\u82F1\u6587",
    "ollama.models.lang.multi": "\u591A\u8A9E",
    "ollama.models.lang.code": "\u7A0B\u5F0F\u78BC",
    "ollama.chat.title": "\u5C0D\u8A71",
    "ollama.chat.model": "\u6A21\u578B",
    "ollama.chat.placeholder": "\u8F38\u5165\u8A0A\u606F\uFF0C\u6309 Enter \u50B3\u9001\u2026",
    "ollama.chat.send": "\u50B3\u9001",
    "ollama.chat.stop": "\u505C\u6B62\u751F\u6210",
    "ollama.chat.clear": "\u6E05\u7A7A\u5C0D\u8A71",
    "ollama.chat.empty": "\u9078\u597D\u6A21\u578B\uFF0C\u767C\u4E00\u5247\u8A0A\u606F\u958B\u59CB\u804A\u5929",
    "ollama.chat.thinking": "\u601D\u8003\u904E\u7A0B",
    "ollama.chat.thinkToggle": "\u986F\u793A\u601D\u8003\u904E\u7A0B",
    "ollama.chat.you": "\u4F60",
    "ollama.chat.ai": "AI",
    "ollama.chat.noModel": "\u8ACB\u5148\u9078\u64C7\u6A21\u578B",
    "ollama.chat.system": "\u4F60\u662F OpenEDU \u7684\u5B78\u7FD2\u52A9\u7406\u3002\u53EA\u56DE\u7B54\u6709\u628A\u63E1\u7684\u5167\u5BB9\uFF0C\u7C21\u6F54\u6E96\u78BA\uFF1B\u4E0D\u78BA\u5B9A\u7684\u4E8B\u5BE6\u8981\u660E\u78BA\u8AAA\u300C\u4E0D\u78BA\u5B9A\u300D\uFF0C\u7D55\u4E0D\u7DE8\u9020\u6216\u731C\u6E2C\u55AE\u5B57\u3001\u7FFB\u8B6F\u3001\u6578\u5B57\u8207\u51FA\u8655\u3002",
    "ollama.chat.smallModel": "\u76EE\u524D\u6A21\u578B\u8F03\u5C0F\uFF0C\u4E8B\u5BE6\u554F\u7B54\u53EF\u80FD\u4E0D\u6E96\u78BA\uFF1B\u5EFA\u8B70\u5728\u4E0A\u65B9\u5207\u63DB\u5230\u66F4\u5927\u7684\u6A21\u578B\u3002",
    "ollama.chat.stopped": "\u5DF2\u505C\u6B62\u751F\u6210",
    "ollama.chat.quickHint": "\u9EDE\u64CA\u5E38\u554F\u8A5E\u586B\u5165\u8F38\u5165\u6846",
    "ollama.prompts.title": "\u5E38\u554F\u8A5E\u7DAD\u8B77",
    "ollama.prompts.add": "\u65B0\u589E",
    "ollama.prompts.edit": "\u7DE8\u8F2F",
    "ollama.prompts.delete": "\u522A\u9664",
    "ollama.prompts.save": "\u5132\u5B58",
    "ollama.prompts.cancel": "\u53D6\u6D88",
    "ollama.prompts.reset": "\u6062\u5FA9\u9810\u8A2D",
    "ollama.prompts.placeholder": "\u8F38\u5165\u5E38\u554F\u8A5E\u2026",
    "ollama.prompts.empty": "\u9084\u6C92\u6709\u5E38\u554F\u8A5E",
    "ollama.prompts.hint": "\u5E38\u554F\u8A5E\u6703\u986F\u793A\u5728\u5C0D\u8A71\u6846\u4E0A\u65B9\uFF0C\u53EF\u96A8\u6642\u589E\u522A\u6539",
    "ollama.prompts.source": "\u9810\u8A2D\u6E05\u55AE\uFF1AAI/prompt.json",
    "ollama.prompts.sourceBuiltin": "\u9810\u8A2D\u6E05\u55AE\uFF1A\u5167\u5EFA\uFF08AI/prompt.json \u66AB\u4E0D\u53EF\u7528\uFF09",
    "ollama.error.connection": "\u7121\u6CD5\u9023\u7DDA Ollama\uFF0C\u8ACB\u78BA\u8A8D\u670D\u52D9\u5DF2\u555F\u52D5\u4E14\u4F4D\u5740\u6B63\u78BA",
    "ollama.error.cors": "\u6253\u5305\u7248\u5F9E file:// \u5B58\u53D6\u6642\uFF0C\u8ACB\u7D66 Ollama \u8A2D\u5B9A OLLAMA_ORIGINS=* \u4E26\u91CD\u555F\u670D\u52D9",
    "ollama.error.http": "\u8ACB\u6C42\u5931\u6557",
    "ollama.error.check": "\u6AA2\u67E5\u670D\u52D9\u4F4D\u5740"
  },
  en: {
    "ollama.menu.title": "Local AI Chat",
    "ollama.menu.desc": "Manage local Ollama models, pick a model to chat, and maintain frequent prompts",
    "ollama.server": "Server URL",
    "ollama.refresh": "Refresh",
    "ollama.online": "Connected",
    "ollama.offline": "Offline",
    "ollama.model.title": "Models",
    "ollama.model.empty": "No local models yet \u2014 pull one with ollama pull first",
    "ollama.model.start": "Start",
    "ollama.model.stop": "Stop",
    "ollama.model.running": "Running",
    "ollama.model.stopped": "Stopped",
    "ollama.model.batchStart": "Start selected",
    "ollama.model.batchStop": "Stop selected",
    "ollama.model.selectAll": "Select all",
    "ollama.model.clearSelection": "Clear selection",
    "ollama.model.selected": "Selected",
    "ollama.model.autoRefresh": "Auto-refresh every 5s",
    "ollama.models.open": "Model list",
    "ollama.models.title": "Recommended models",
    "ollama.models.hint": "Pick by your own hardware and language; this list is maintained separately",
    "ollama.models.installed": "Installed",
    "ollama.models.choose": "Use",
    "ollama.models.pull": "Pull",
    "ollama.models.stopPull": "Stop pull",
    "ollama.models.pulling": "Preparing pull\u2026",
    "ollama.models.stage.manifest": "Fetching manifest",
    "ollama.models.stage.download": "Downloading",
    "ollama.models.stage.verify": "Verifying",
    "ollama.models.stage.write": "Writing",
    "ollama.models.stage.done": "Done",
    "ollama.models.close": "Close",
    "ollama.models.ram": "RAM",
    "ollama.models.langs": "Languages",
    "ollama.models.emptyFile": "List is empty or unreadable \u2014 check AI/models.json",
    "ollama.models.lang.zh": "Chinese",
    "ollama.models.lang.en": "English",
    "ollama.models.lang.multi": "Multilingual",
    "ollama.models.lang.code": "Code",
    "ollama.chat.title": "Chat",
    "ollama.chat.model": "Model",
    "ollama.chat.placeholder": "Type a message, press Enter to send\u2026",
    "ollama.chat.send": "Send",
    "ollama.chat.stop": "Stop",
    "ollama.chat.clear": "Clear chat",
    "ollama.chat.empty": "Pick a model and send a message to start chatting",
    "ollama.chat.thinking": "Thinking",
    "ollama.chat.thinkToggle": "Show thinking",
    "ollama.chat.you": "You",
    "ollama.chat.ai": "AI",
    "ollama.chat.noModel": "Select a model first",
    "ollama.chat.system": "You are the OpenEDU study assistant. Answer concisely and only with facts you are confident about; if unsure, say so explicitly and never invent words, translations, numbers, or sources.",
    "ollama.chat.smallModel": "This is a small model and may give unreliable factual answers; switch to a larger model above.",
    "ollama.chat.stopped": "Generation stopped",
    "ollama.chat.quickHint": "Click a frequent prompt to fill the input",
    "ollama.prompts.title": "Frequent prompts",
    "ollama.prompts.add": "Add",
    "ollama.prompts.edit": "Edit",
    "ollama.prompts.delete": "Delete",
    "ollama.prompts.save": "Save",
    "ollama.prompts.cancel": "Cancel",
    "ollama.prompts.reset": "Reset defaults",
    "ollama.prompts.placeholder": "Enter a frequent prompt\u2026",
    "ollama.prompts.empty": "No frequent prompts yet",
    "ollama.prompts.hint": "Frequent prompts appear above the chat input; add, edit or remove them anytime",
    "ollama.prompts.source": "Defaults: AI/prompt.json",
    "ollama.prompts.sourceBuiltin": "Defaults: built-in (AI/prompt.json unavailable)",
    "ollama.error.connection": "Cannot reach Ollama \u2014 check that the server is running and the URL is correct",
    "ollama.error.cors": "For the packaged app (file://), set OLLAMA_ORIGINS=* on Ollama and restart it",
    "ollama.error.http": "Request failed",
    "ollama.error.check": "Check server URL"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/ollama-chat/src/index.tsx
var ENTRY_ID = "ollama-chat";
var ROUTE = "/dashboard/ollama-chat";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dashboardApi = ctx.getApi("dashboard-core");
    if (!dashboardApi) throw new Error("ollama-chat requires the platform dashboard API");
    const contentApi = ctx.getApi("content-core");
    const promptUrl = contentApi?.assetUrl("AI", "prompt.json") ?? null;
    const modelsUrl = contentApi?.assetUrl("AI", "models.json") ?? null;
    const t = createT(ctx);
    const title = t("ollama.menu.title");
    dashboardApi.registerDashboard({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: "\u{1F916}",
      description: t("ollama.menu.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        OllamaChatPage,
        {
          t: createT(routeCtx),
          locale: routeCtx.locale,
          promptUrl,
          modelsUrl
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
