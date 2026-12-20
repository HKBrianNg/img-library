// plugins/image-gen/manifest.json
var manifest_default = {
  id: "image-gen",
  name: "Local Text to Image",
  nameI18n: {
    "zh-CN": "\u672C\u5730\u6587\u751F\u56FE",
    "zh-TW": "\u672C\u5730\u6587\u751F\u5716",
    en: "Local Text to Image"
  },
  version: "1.0.0",
  entitlement: "dashboard",
  publisher: "OpenEDU Labs",
  description: "\u8F93\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u7528\u672C\u673A ComfyUI \u670D\u52A1\u751F\u6210\u56FE\u7247\uFF1B\u6A21\u578B\u4E0E\u914D\u7F6E\u6765\u81EA\u53EF\u9009\u6E05\u5355\uFF0C\u7531\u7528\u6237\u81EA\u5DF1\u6311\u9009\u3002",
  descriptionI18n: {
    "zh-CN": "\u8F93\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u7528\u672C\u673A ComfyUI \u670D\u52A1\u751F\u6210\u56FE\u7247\uFF1B\u6A21\u578B\u4E0E\u914D\u7F6E\u6765\u81EA\u53EF\u9009\u6E05\u5355\uFF0C\u7531\u7528\u6237\u81EA\u5DF1\u6311\u9009\u3002",
    "zh-TW": "\u8F38\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u7528\u672C\u6A5F ComfyUI \u670D\u52D9\u7522\u751F\u5716\u7247\uFF1B\u6A21\u578B\u8207\u8A2D\u5B9A\u4F86\u81EA\u53EF\u9078\u6E05\u55AE\uFF0C\u7531\u4F7F\u7528\u8005\u81EA\u5DF1\u6311\u9078\u3002",
    en: "Turn a piece of text into an image using a local ComfyUI server. Models and settings come from an optional, user-maintained list."
  },
  icon: "\u{1F5BC}\uFE0F",
  downloads: 0,
  rating: 4.8,
  ratingCount: 1,
  publishedAt: "2026-12-21",
  lastUpdated: "2026-12-21",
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

// plugins/image-gen/src/comfyApi.ts
var DEFAULT_BASE_URL = "http://localhost:8188";
var ComfyError = class extends Error {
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
async function getJson(url, signal) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ComfyError("connection", error instanceof Error ? error.message : String(error));
  }
  if (!response.ok) throw new ComfyError("http", `HTTP ${response.status}`);
  try {
    return await response.json();
  } catch {
    throw new ComfyError("http", `HTTP ${response.status}`);
  }
}
async function postJson(url, body, signal) {
  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ComfyError("connection", error instanceof Error ? error.message : String(error));
  }
  const text = await response.text();
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = void 0;
  }
  if (!response.ok) {
    const detail = asDict(parsed)?.error;
    throw new ComfyError("http", typeof detail === "string" ? `HTTP ${response.status}: ${detail}` : `HTTP ${response.status}`);
  }
  return parsed;
}
function optionList(raw, key) {
  const root = asDict(raw);
  const node = root ? asDict(Object.values(root)[0]) : void 0;
  const input = node ? asDict(node.input) : void 0;
  const required = input ? asDict(input.required) : void 0;
  const entry = required ? required[key] : void 0;
  if (Array.isArray(entry) && Array.isArray(entry[0])) {
    return entry[0].filter((item) => typeof item === "string");
  }
  return [];
}
async function fetchServerInfo(url, signal) {
  const data = await getJson(`${base(url)}/system_stats`, signal);
  const root = asDict(data);
  const system = root ? asDict(root.system) : void 0;
  const devices = root && Array.isArray(root.devices) ? root.devices : [];
  const first = devices.map(asDict).find((item) => item !== void 0);
  return {
    version: system && typeof system.comfyui_version === "string" ? system.comfyui_version : "",
    device: first && typeof first.name === "string" ? first.name : void 0
  };
}
async function fetchNodeOptions(url, signal) {
  const [checkpoint, sampler] = await Promise.all([
    getJson(`${base(url)}/object_info/CheckpointLoaderSimple`, signal),
    getJson(`${base(url)}/object_info/KSampler`, signal)
  ]);
  return {
    checkpoints: optionList(checkpoint, "ckpt_name"),
    samplers: optionList(sampler, "sampler_name"),
    schedulers: optionList(sampler, "scheduler")
  };
}
function buildCheckpointWorkflow(o) {
  return {
    "4": { class_type: "CheckpointLoaderSimple", inputs: { ckpt_name: o.checkpoint } },
    "6": { class_type: "CLIPTextEncode", inputs: { text: o.prompt, clip: ["4", 1] } },
    "7": { class_type: "CLIPTextEncode", inputs: { text: o.negative, clip: ["4", 1] } },
    "5": { class_type: "EmptyLatentImage", inputs: { width: o.width, height: o.height, batch_size: 1 } },
    "3": {
      class_type: "KSampler",
      inputs: {
        seed: o.seed,
        steps: o.steps,
        cfg: o.cfg,
        sampler_name: o.sampler,
        scheduler: o.scheduler,
        denoise: 1,
        model: ["4", 0],
        positive: ["6", 0],
        negative: ["7", 0],
        latent_image: ["5", 0]
      }
    },
    "8": { class_type: "VAEDecode", inputs: { samples: ["3", 0], vae: ["4", 2] } },
    "9": { class_type: "SaveImage", inputs: { filename_prefix: "OpenEDU", images: ["8", 0] } }
  };
}
function parseWorkflow(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  const root = asDict(raw);
  if (!root || Object.keys(root).length === 0) return null;
  const workflow = {};
  for (const [id, value] of Object.entries(root)) {
    const node = asDict(value);
    if (!node || typeof node.class_type !== "string") return null;
    const inputs = asDict(node.inputs);
    if (!inputs) return null;
    workflow[id] = { class_type: node.class_type, inputs };
  }
  return workflow;
}
function listTextNodes(workflow) {
  if (!workflow) return [];
  return Object.entries(workflow).filter(([, node]) => node.class_type === "CLIPTextEncode").map(([id, node]) => ({
    id,
    text: typeof node.inputs.text === "string" ? node.inputs.text : ""
  }));
}
function injectWorkflow(workflow, o) {
  const next = JSON.parse(JSON.stringify(workflow));
  const positive = o.positiveNode ? next[o.positiveNode] : void 0;
  if (positive) positive.inputs.text = o.prompt;
  const negative = o.negativeNode ? next[o.negativeNode] : void 0;
  if (negative) negative.inputs.text = o.negative;
  for (const node of Object.values(next)) {
    if ("seed" in node.inputs && typeof o.seed === "number") node.inputs.seed = o.seed;
    if (o.overrideSize && node.class_type === "EmptyLatentImage") {
      if (typeof o.width === "number") node.inputs.width = o.width;
      if (typeof o.height === "number") node.inputs.height = o.height;
    }
  }
  return next;
}
async function submitWorkflow(url, workflow, clientId, signal) {
  const data = await postJson(`${base(url)}/prompt`, { prompt: workflow, client_id: clientId }, signal);
  const root = asDict(data);
  if (root && (typeof root.error === "string" || root.node_errors && Object.keys(asDict(root.node_errors) ?? {}).length)) {
    const detail = typeof root.error === "string" ? root.error : "node_errors";
    throw new ComfyError("node", detail);
  }
  if (!root || typeof root.prompt_id !== "string") {
    throw new ComfyError("check", "missing prompt_id");
  }
  return {
    promptId: root.prompt_id,
    number: typeof root.number === "number" ? root.number : void 0
  };
}
function imageUrl(url, ref) {
  const params = new URLSearchParams({
    filename: ref.filename,
    subfolder: ref.subfolder || "",
    type: ref.type || "output"
  });
  return `${base(url)}/view?${params.toString()}`;
}
function findImage(outputs) {
  if (!outputs) return void 0;
  for (const value of Object.values(outputs)) {
    const node = asDict(value);
    const images = node && Array.isArray(node.images) ? node.images : [];
    for (const item of images) {
      const ref = asDict(item);
      if (ref && typeof ref.filename === "string") {
        return {
          filename: ref.filename,
          subfolder: typeof ref.subfolder === "string" ? ref.subfolder : "",
          type: typeof ref.type === "string" ? ref.type : "output"
        };
      }
    }
  }
  return void 0;
}
function delay(ms, signal) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      resolve();
    }, { once: true });
  });
}
async function waitForImage(url, promptId, signal, onTick) {
  const started = Date.now();
  const deadline = started + 10 * 60 * 1e3;
  while (!signal.aborted) {
    await delay(800, signal);
    if (signal.aborted) break;
    if (Date.now() > deadline) throw new ComfyError("timeout", "timeout");
    onTick?.(Date.now() - started);
    const history = await getJson(`${base(url)}/history/${encodeURIComponent(promptId)}`, signal);
    const entry = asDict(asDict(history)?.[promptId]);
    if (!entry) continue;
    const status = asDict(entry.status);
    if (status && status.status_str === "error") {
      const messages2 = Array.isArray(status.messages) ? JSON.stringify(status.messages) : "";
      throw new ComfyError("execution", messages2.slice(0, 400) || "execution error");
    }
    const ref = findImage(asDict(entry.outputs));
    if (ref) return { ...ref, url: imageUrl(url, ref) };
  }
  if (signal.aborted) throw new ComfyError("execution", "cancelled");
  throw new ComfyError("timeout", "timeout");
}
async function interrupt(url) {
  await postJson(`${base(url)}/interrupt`, {});
}
function randomSeed() {
  return Math.floor(Math.random() * 2 ** 31);
}

// plugins/image-gen/src/imageModels.ts
function localizedText(value, locale) {
  return value?.[locale] ?? value?.["zh-CN"] ?? value?.en ?? "";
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
async function fetchImageModels(url) {
  if (!url) return [];
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return [];
    const parsed = JSON.parse(await response.text());
    const raw = parsed?.models;
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((item) => {
      if (!item || typeof item !== "object" || Array.isArray(item)) return [];
      const source = item;
      if (typeof source.tag !== "string" || !source.tag.trim()) return [];
      const num = (key) => typeof source[key] === "number" && Number.isFinite(source[key]) ? source[key] : void 0;
      return [{
        tag: source.tag.trim(),
        checkpoint: typeof source.checkpoint === "string" ? source.checkpoint : void 0,
        mode: source.mode === "workflow" ? "workflow" : "checkpoint",
        license: typeof source.license === "string" ? source.license : void 0,
        vram: typeof source.vram === "string" ? source.vram : void 0,
        steps: num("steps"),
        cfg: num("cfg"),
        width: num("width"),
        height: num("height"),
        label: localizedMap(source.label),
        hint: localizedMap(source.hint)
      }];
    });
  } catch {
    return [];
  }
}

// plugins/image-gen/src/ImageGenPage.css
var style = document.createElement("style");
style.textContent = "/* \u672C\u5730\u6587\u751F\u56FE\u63D2\u4EF6\u6837\u5F0F\uFF1A\u968F bundle \u6CE8\u5165 <style>\uFF0C\u4E0D\u5F71\u54CD\u5E73\u53F0\u5176\u5B83\u9875\u9762\u3002 */\n\n.image-gen {\n  --ig-primary: #6366f1;\n  --ig-primary-2: #a855f7;\n  --ig-ink: #1f2937;\n  --ig-muted: #8a94a6;\n  --ig-line: #e9edf5;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 4px 0 16px;\n  color: var(--ig-ink);\n  font-family: inherit;\n  box-sizing: border-box;\n}\n.image-gen *,\n.image-gen *::before,\n.image-gen *::after {\n  box-sizing: border-box;\n}\n\n.ig-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 14px;\n  padding: 14px 20px;\n  border-radius: 18px;\n  background: linear-gradient(120deg, #4f46e5 0%, #7c3aed 55%, #a855f7 100%);\n  box-shadow: 0 10px 26px rgba(99, 102, 241, 0.24);\n  color: #fff;\n}\n.ig-head__brand {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.ig-head__logo {\n  display: grid;\n  place-items: center;\n  width: 46px;\n  height: 46px;\n  border-radius: 14px;\n  background: rgba(255, 255, 255, 0.18);\n  font-size: 26px;\n}\n.ig-head__brand h2 {\n  margin: 0 0 3px;\n  font-size: 19px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n}\n.ig-head__brand p {\n  margin: 0;\n  font-size: 12px;\n  opacity: 0.82;\n}\n.ig-head__server {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  font-size: 12px;\n}\n.ig-head__server label {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.ig-head__server input {\n  width: 210px;\n  padding: 7px 10px;\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  border-radius: 9px;\n  background: rgba(255, 255, 255, 0.16);\n  color: #fff;\n  font-size: 12px;\n  outline: none;\n}\n.ig-head__server input::placeholder {\n  color: rgba(255, 255, 255, 0.7);\n}\n.ig-status {\n  padding: 6px 10px;\n  border-radius: 99px;\n  background: rgba(255, 255, 255, 0.16);\n  white-space: nowrap;\n}\n.ig-status--on {\n  background: rgba(16, 185, 129, 0.28);\n}\n.ig-status--off {\n  background: rgba(255, 255, 255, 0.16);\n}\n.ig-local-hint {\n  margin: 10px 4px 12px;\n  font-size: 12px;\n  color: var(--ig-muted);\n}\n\n.ig-layout {\n  display: grid;\n  grid-template-columns: minmax(320px, 400px) minmax(0, 1fr);\n  gap: 14px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .ig-layout {\n    grid-template-columns: 1fr;\n  }\n}\n.ig-panel,\n.ig-main {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  min-width: 0;\n}\n.ig-card {\n  padding: 16px 18px;\n  border: 1px solid var(--ig-line);\n  border-radius: 16px;\n  background: #fff;\n  box-shadow: 0 4px 14px rgba(31, 41, 55, 0.04);\n}\n.ig-card h3 {\n  margin: 0 0 12px;\n  font-size: 14px;\n  font-weight: 700;\n  color: #374151;\n}\n\n.ig-btn {\n  border: 1px solid var(--ig-line);\n  border-radius: 9px;\n  background: #fff;\n  color: #374151;\n  font-size: 12px;\n  font-family: inherit;\n  padding: 7px 14px;\n  cursor: pointer;\n  transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease;\n}\n.ig-btn:hover:not(:disabled) {\n  border-color: #c7d2fe;\n  background: #f5f6ff;\n}\n.ig-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n.ig-btn--ghost {\n  background: rgba(255, 255, 255, 0.18);\n  border-color: rgba(255, 255, 255, 0.35);\n  color: #fff;\n}\n.ig-head__server .ig-btn--ghost:hover:not(:disabled) {\n  background: rgba(255, 255, 255, 0.3);\n}\n.ig-result .ig-btn--ghost,\n.ig-workflow .ig-btn--ghost,\n.ig-modal .ig-btn--ghost {\n  background: #fff;\n  border-color: var(--ig-line);\n  color: #374151;\n}\n.ig-btn--primary {\n  border: none;\n  background: linear-gradient(120deg, var(--ig-primary), var(--ig-primary-2));\n  color: #fff;\n  font-size: 14px;\n  font-weight: 600;\n  padding: 11px 30px;\n  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.26);\n}\n.ig-btn--primary:hover:not(:disabled) {\n  background: linear-gradient(120deg, #5457e5, #9333ea);\n}\n.ig-btn--stop {\n  border: none;\n  background: #ef4444;\n  color: #fff;\n  font-size: 14px;\n  font-weight: 600;\n  padding: 11px 30px;\n}\n.ig-btn--small {\n  padding: 5px 12px;\n  font-size: 11px;\n}\n.ig-link {\n  border: none;\n  background: none;\n  padding: 0;\n  color: var(--ig-primary);\n  font-size: 12px;\n  font-family: inherit;\n  cursor: pointer;\n}\n.ig-link:hover {\n  text-decoration: underline;\n}\n\n.ig-modes {\n  display: flex;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n.ig-tab {\n  flex: 1;\n  padding: 8px 6px;\n  border: 1px solid var(--ig-line);\n  border-radius: 9px;\n  background: #fafbff;\n  color: #6b7280;\n  font-size: 11px;\n  font-family: inherit;\n  cursor: pointer;\n}\n.ig-tab.is-active {\n  border-color: #c7d2fe;\n  background: #eef0ff;\n  color: #4338ca;\n  font-weight: 600;\n}\n\n.ig-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n  margin-bottom: 10px;\n}\n.ig-field:last-child {\n  margin-bottom: 0;\n}\n.ig-field label {\n  font-size: 11px;\n  color: var(--ig-muted);\n}\n.ig-field input,\n.ig-field select,\n.ig-textarea {\n  width: 100%;\n  padding: 8px 10px;\n  border: 1px solid var(--ig-line);\n  border-radius: 9px;\n  background: #fff;\n  color: var(--ig-ink);\n  font-size: 12px;\n  font-family: inherit;\n  outline: none;\n}\n.ig-field input:focus,\n.ig-field select:focus,\n.ig-textarea:focus {\n  border-color: #a5b4fc;\n  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);\n}\n.ig-field input:disabled {\n  background: #f6f7fb;\n  color: #9ca3af;\n}\n.ig-textarea {\n  resize: vertical;\n  line-height: 1.6;\n  margin-bottom: 10px;\n}\n.ig-textarea--json {\n  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;\n  font-size: 11px;\n  min-height: 96px;\n}\n.ig-grid {\n  display: grid;\n  gap: 10px;\n}\n.ig-grid--2 {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.ig-grid .ig-field {\n  margin-bottom: 0;\n}\n.ig-seed {\n  display: flex;\n  align-items: flex-end;\n  gap: 12px;\n  margin-top: 10px;\n}\n.ig-seed .ig-field {\n  flex: 1;\n  margin-bottom: 0;\n}\n.ig-check {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding-bottom: 8px;\n  font-size: 11px;\n  color: #6b7280;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.ig-note {\n  margin: 0 0 10px;\n  font-size: 11px;\n  line-height: 1.65;\n  color: var(--ig-muted);\n}\n.ig-note--field {\n  margin: 4px 0 0;\n  color: #92400e;\n}\n.ig-workflow__actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n.ig-chip {\n  padding: 5px 10px;\n  border-radius: 99px;\n  background: #eef0ff;\n  color: #4338ca;\n  font-size: 11px;\n}\n.ig-chip--status {\n  background: #f3f4f6;\n  color: #4b5563;\n}\n.ig-error-inline {\n  margin: 6px 0;\n  font-size: 11px;\n  color: #dc2626;\n}\n.ig-selection {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin: 0 0 12px;\n  padding: 10px 14px;\n  border: 1px solid #c7d2fe;\n  border-radius: 12px;\n  background: #f2f3ff;\n  color: #4338ca;\n  font-size: 11px;\n  line-height: 1.6;\n}\n.ig-selection > span:last-child {\n  flex: 1;\n  min-width: 200px;\n}\n.ig-chip--selected {\n  background: #dfe2ff;\n  font-weight: 600;\n  white-space: nowrap;\n}\n.ig-notice {\n  margin: 0;\n  padding: 10px 12px;\n  border: 1px solid #fde68a;\n  border-radius: 10px;\n  background: #fffbeb;\n  color: #92400e;\n  font-size: 11px;\n  line-height: 1.65;\n}\n.ig-notice--modal {\n  margin-bottom: 10px;\n}\n.ig-error {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 10px 12px;\n  border: 1px solid #fecaca;\n  border-radius: 10px;\n  background: #fef2f2;\n  color: #b91c1c;\n  font-size: 12px;\n  word-break: break-word;\n}\n.ig-error small {\n  font-size: 11px;\n  opacity: 0.8;\n}\n\n.ig-result__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.ig-result__head h3 {\n  margin: 0;\n}\n.ig-result__actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.ig-result__image {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  padding: 10px;\n  border: 1px solid var(--ig-line);\n  border-radius: 14px;\n  background: #fafbff;\n}\n.ig-result__image img {\n  max-width: 100%;\n  max-height: min(58vh, 560px);\n  object-fit: contain;\n  border-radius: 10px;\n}\n.ig-result__image p {\n  margin: 0;\n  font-size: 11px;\n  color: var(--ig-muted);\n}\n.ig-result__empty {\n  display: grid;\n  place-items: center;\n  gap: 10px;\n  min-height: 260px;\n  padding: 24px;\n  border: 1px dashed #d7dceb;\n  border-radius: 14px;\n  background: #fafbff;\n  text-align: center;\n}\n.ig-result__empty span {\n  font-size: 44px;\n  opacity: 0.55;\n}\n.ig-result__empty p {\n  margin: 0;\n  font-size: 12px;\n  color: var(--ig-muted);\n}\n.ig-generate {\n  display: flex;\n  justify-content: center;\n  margin-top: 14px;\n}\n.ig-thumbs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.ig-thumb {\n  width: 84px;\n  height: 84px;\n  padding: 0;\n  overflow: hidden;\n  border: 2px solid transparent;\n  border-radius: 10px;\n  background: #f3f4f6;\n  cursor: pointer;\n}\n.ig-thumb.is-active {\n  border-color: var(--ig-primary);\n}\n.ig-thumb img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.ig-modal {\n  position: fixed;\n  inset: 0;\n  z-index: 1000;\n  display: grid;\n  place-items: center;\n  padding: 20px;\n  background: rgba(15, 23, 42, 0.5);\n}\n.ig-modal__box {\n  width: min(760px, 96vw);\n  max-height: 84vh;\n  overflow-y: auto;\n  padding: 20px 22px;\n  border-radius: 18px;\n  background: #fff;\n  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.24);\n}\n.ig-modal__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 10px;\n}\n.ig-modal__head h3 {\n  margin: 0;\n  font-size: 16px;\n}\n.ig-model-list {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));\n  gap: 12px;\n  margin-top: 12px;\n}\n.ig-model {\n  padding: 14px;\n  border: 1px solid var(--ig-line);\n  border-radius: 14px;\n  background: #fafbff;\n}\n.ig-model.is-active {\n  border-color: #a5b4fc;\n  background: #f2f3ff;\n}\n.ig-model__head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.ig-model__head strong {\n  font-size: 13px;\n}\n.ig-model__meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin: 8px 0;\n}\n.ig-model__meta span {\n  padding: 3px 8px;\n  border-radius: 6px;\n  background: #eef0f6;\n  font-size: 10px;\n  color: #4b5563;\n}\n.ig-model p {\n  margin: 0;\n  font-size: 11px;\n  line-height: 1.65;\n  color: #6b7280;\n}\n.ig-model__source {\n  margin: 14px 0 0;\n  font-size: 11px;\n  color: var(--ig-muted);\n}\n";
style.dataset.openeduPlugin = "image-gen";
document.head.appendChild(style);

// plugins/image-gen/src/ImageGenPage.tsx
var BASE_URL_KEY = "openedu-image-gen.base-url.v1";
var CHECKPOINT_KEY = "openedu-image-gen.checkpoint.v1";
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
function describeError(error, t) {
  if (error instanceof ComfyError) {
    const message = t(`image.error.${error.code}`);
    if (error.code === "node" || error.code === "execution" || error.code === "http") {
      return error.message ? `${message} \xB7 ${error.message.slice(0, 220)}` : message;
    }
    return message;
  }
  return t("image.error.http");
}
function formatElapsed(ms) {
  const seconds = ms / 1e3;
  return seconds < 60 ? `${seconds.toFixed(1)}s` : `${Math.floor(seconds / 60)}m${Math.round(seconds % 60)}s`;
}
function ImageGenPage({ t, locale, modelsUrl }) {
  const [baseUrl, setBaseUrl] = useState(() => readSetting(BASE_URL_KEY, DEFAULT_BASE_URL));
  const [server, setServer] = useState(null);
  const [checking, setChecking] = useState(false);
  const [options, setOptions] = useState({ checkpoints: [], samplers: [], schedulers: [] });
  const [nodeWarning, setNodeWarning] = useState("");
  const [mode, setMode] = useState("checkpoint");
  const [checkpoint, setCheckpoint] = useState(() => readSetting(CHECKPOINT_KEY, ""));
  const [sampler, setSampler] = useState("euler");
  const [scheduler, setScheduler] = useState("normal");
  const [workflowText, setWorkflowText] = useState("");
  const [workflowError, setWorkflowError] = useState("");
  const [positiveNode, setPositiveNode] = useState("");
  const [negativeNode, setNegativeNode] = useState("");
  const [prompt, setPrompt] = useState("");
  const [negative, setNegative] = useState("");
  const [sizePreset, setSizePreset] = useState("1024x1024");
  const [width, setWidth] = useState(1024);
  const [height, setHeight] = useState(1024);
  const [steps, setSteps] = useState(20);
  const [cfg, setCfg] = useState(7);
  const [seedText, setSeedText] = useState("");
  const [randomize, setRandomize] = useState(true);
  const [models, setModels] = useState([]);
  const [modelsOpen, setModelsOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const [errorHint, setErrorHint] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const abortRef = useRef(null);
  const fileRef = useRef(null);
  const workflow = useMemo(() => parseWorkflow(workflowText), [workflowText]);
  const textNodes = useMemo(() => listTextNodes(workflow), [workflow]);
  useEffect(() => writeSetting(BASE_URL_KEY, baseUrl), [baseUrl]);
  useEffect(() => writeSetting(CHECKPOINT_KEY, checkpoint), [checkpoint]);
  const refresh = useCallback(async () => {
    setChecking(true);
    const controller = new AbortController();
    let online = false;
    try {
      const info = await fetchServerInfo(baseUrl, controller.signal);
      setServer(info);
      setError("");
      setErrorHint("");
      online = true;
    } catch (err) {
      setServer(null);
      setOptions({ checkpoints: [], samplers: [], schedulers: [] });
      setNodeWarning("");
      setError(describeError(err, t));
      setErrorHint(err instanceof ComfyError && err.code === "connection" ? t("image.error.cors") : "");
    }
    if (online) {
      try {
        const nodeOptions = await fetchNodeOptions(baseUrl, controller.signal);
        setOptions(nodeOptions);
        setNodeWarning("");
        setCheckpoint(
          (current) => nodeOptions.checkpoints.includes(current) ? current : nodeOptions.checkpoints[0] ?? ""
        );
        setSampler((current) => nodeOptions.samplers.includes(current) ? current : nodeOptions.samplers[0] ?? "euler");
        setScheduler((current) => nodeOptions.schedulers.includes(current) ? current : nodeOptions.schedulers[0] ?? "normal");
      } catch (err) {
        setOptions({ checkpoints: [], samplers: [], schedulers: [] });
        setNodeWarning(`${t("image.model.infoUnavailable")} \xB7 ${describeError(err, t)}`);
      }
    }
    setChecking(false);
  }, [baseUrl, t]);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  useEffect(() => {
    void fetchImageModels(modelsUrl).then(setModels);
  }, [modelsUrl]);
  useEffect(() => {
    if (!workflowText.trim()) {
      setWorkflowError("");
      return;
    }
    if (!workflow) {
      setWorkflowError(t("image.workflow.invalid"));
      return;
    }
    setWorkflowError("");
    setPositiveNode((current) => textNodes.some((n) => n.id === current) ? current : textNodes[0]?.id ?? "");
    setNegativeNode((current) => textNodes.some((n) => n.id === current) ? current : "");
  }, [workflow, workflowText, textNodes, t]);
  useEffect(() => () => abortRef.current?.abort(), []);
  const handleSizePreset = (value) => {
    setSizePreset(value);
    if (value === "custom") return;
    const [w, h] = value.split("x").map(Number);
    if (Number.isFinite(w) && Number.isFinite(h)) {
      setWidth(w);
      setHeight(h);
    }
  };
  const handleNumber = (setter) => (value) => {
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed > 0) setter(Math.round(parsed));
  };
  const applyModel = (model) => {
    setSelectedModel(model.tag);
    setNotice("");
    setError("");
    setErrorHint("");
    if (typeof model.steps === "number") setSteps(model.steps);
    if (typeof model.cfg === "number") setCfg(model.cfg);
    if (typeof model.width === "number") {
      setWidth(model.width);
      setSizePreset(`${model.width}x${model.height ?? model.width}`);
    }
    if (typeof model.height === "number") setHeight(model.height);
    if (model.mode === "workflow") {
      setMode("workflow");
      setNotice(t("image.model.workflowNeeded").replace("{tag}", model.tag));
    } else {
      setMode("checkpoint");
      if (model.checkpoint && options.checkpoints.includes(model.checkpoint)) {
        setCheckpoint(model.checkpoint);
      } else {
        setNotice(t("image.model.notInstalled"));
      }
    }
    setModelsOpen(false);
  };
  const handleImportFile = async (file) => {
    if (!file) return;
    setWorkflowText(await file.text());
    setMode("workflow");
  };
  const handleGenerate = async () => {
    if (busy) return;
    setError("");
    setErrorHint("");
    setNotice("");
    if (!prompt.trim()) {
      setError(t("image.error.prompt"));
      return;
    }
    let job;
    if (mode === "checkpoint") {
      if (!checkpoint) {
        setError(t("image.error.checkpoint"));
        return;
      }
      job = buildCheckpointWorkflow({
        checkpoint,
        prompt: prompt.trim(),
        negative: negative.trim(),
        width,
        height,
        steps,
        cfg,
        seed: randomize ? randomSeed() : Number(seedText) || 0,
        sampler,
        scheduler
      });
    } else {
      if (!workflow || !positiveNode) {
        setError(t("image.error.workflow"));
        return;
      }
      job = injectWorkflow(workflow, {
        prompt: prompt.trim(),
        negative: negative.trim(),
        positiveNode,
        negativeNode: negativeNode || void 0,
        width,
        height,
        seed: randomize ? randomSeed() : Number(seedText) || void 0,
        overrideSize: true
      });
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true);
    setStatus("queued");
    setElapsed(0);
    try {
      const submitted = await submitWorkflow(baseUrl, job, uid(), controller.signal);
      setStatus("running");
      const image = await waitForImage(baseUrl, submitted.promptId, controller.signal, setElapsed);
      if (controller.signal.aborted) return;
      setResult(image);
      setStatus("done");
      setHistory((items) => [
        { id: uid(), url: image.url, filename: image.filename, prompt: prompt.trim() },
        ...items
      ].slice(0, 12));
    } catch (err) {
      if (!controller.signal.aborted) {
        setStatus(null);
        setError(describeError(err, t));
        setErrorHint(err instanceof ComfyError && err.code === "connection" ? t("image.error.cors") : "");
      }
    } finally {
      abortRef.current = null;
      setBusy(false);
    }
  };
  const handleCancel = () => {
    abortRef.current?.abort();
    void interrupt(baseUrl).catch(() => void 0);
    setStatus(null);
    setBusy(false);
  };
  const handleDownload = async () => {
    if (!result) return;
    try {
      const response = await fetch(result.url);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = result.filename;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1e3);
    } catch {
      setError(t("image.error.http"));
    }
  };
  const statusText = status === "queued" ? t("image.status.queued") : status === "running" ? `${t("image.status.running")} \xB7 ${formatElapsed(elapsed)}` : status === "done" ? `${t("image.status.done")} \xB7 ${t("image.status.elapsed")} ${formatElapsed(elapsed)}` : "";
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "image-gen" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("header", { className: "ig-head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-head__brand" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ig-head__logo" }, "\u{1F5BC}\uFE0F"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", null, t("image.menu.title")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("image.menu.desc")))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-head__server" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("image.server")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      value: baseUrl,
      onChange: (e) => setBaseUrl(e.target.value),
      spellCheck: false,
      "aria-label": t("image.server")
    }
  )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-btn ig-btn--ghost", onClick: () => void refresh(), disabled: checking }, checking ? t("image.checking") : t("image.refresh")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: `ig-status ${server ? "ig-status--on" : "ig-status--off"}` }, checking ? t("image.checking") : server ? `${t("image.online")}${server.version ? ` \xB7 ${t("image.server.version")} ${server.version}` : ""}` : t("image.offline")))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-local-hint" }, t("image.hint.local")), (selectedModel || notice) && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-selection" }, selectedModel && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ig-chip ig-chip--selected" }, selectedModel), notice && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, notice)), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-layout" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("aside", { className: "ig-panel" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ig-card" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("image.section.model")), nodeWarning && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-error-inline" }, nodeWarning), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-modes" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: `ig-tab ${mode === "checkpoint" ? "is-active" : ""}`,
      onClick: () => setMode("checkpoint")
    },
    t("image.mode.checkpoint")
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      className: `ig-tab ${mode === "workflow" ? "is-active" : ""}`,
      onClick: () => setMode("workflow")
    },
    t("image.mode.workflow")
  )), mode === "checkpoint" ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.model.checkpoint"), " \xB7 ", options.checkpoints.length, " ", t("image.model.installed")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("select", { value: checkpoint, onChange: (e) => setCheckpoint(e.target.value) }, options.checkpoints.length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "" }, "\u2014"), options.checkpoints.map((name) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: name, value: name }, name))), options.checkpoints.length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-note ig-note--field" }, t("image.model.empty"))) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-workflow" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-note" }, t("image.workflow.hint")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-workflow__actions" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-btn ig-btn--ghost", onClick: () => fileRef.current?.click() }, t("image.workflow.import")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      ref: fileRef,
      type: "file",
      accept: ".json,application/json",
      hidden: true,
      onChange: (e) => {
        void handleImportFile(e.target.files?.[0]);
        e.target.value = "";
      }
    }
  ), workflow && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ig-chip" }, t("image.workflow.loaded"), " \xB7 ", Object.keys(workflow).length, " ", t("image.workflow.nodes"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "textarea",
    {
      className: "ig-textarea ig-textarea--json",
      value: workflowText,
      onChange: (e) => setWorkflowText(e.target.value),
      placeholder: t("image.workflow.placeholder"),
      spellCheck: false,
      rows: 5
    }
  ), workflowError && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-error-inline" }, workflowError), workflow && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-grid ig-grid--2" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.workflow.positive")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("select", { value: positiveNode, onChange: (e) => setPositiveNode(e.target.value) }, textNodes.map((node) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: node.id, value: node.id }, node.id, " \xB7 ", node.text.slice(0, 30))))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.workflow.negative")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("select", { value: negativeNode, onChange: (e) => setNegativeNode(e.target.value) }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { value: "" }, t("image.workflow.none")), textNodes.map((node) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: node.id, value: node.id }, node.id, " \xB7 ", node.text.slice(0, 30))))))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-link", onClick: () => setModelsOpen(true) }, t("image.model.recommended"), " \u2192")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ig-card" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("image.section.prompt")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "textarea",
    {
      className: "ig-textarea",
      value: prompt,
      onChange: (e) => setPrompt(e.target.value),
      placeholder: t("image.prompt.placeholder"),
      rows: 5
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.prompt.negative")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { value: negative, onChange: (e) => setNegative(e.target.value) }))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ig-card" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("image.section.params")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.size")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("select", { value: sizePreset, onChange: (e) => handleSizePreset(e.target.value) }, ["512x512", "768x768", "1024x1024", "1024x768", "768x1024", "1328x1328", "custom"].map((value) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: value, value }, value === "custom" ? t("image.params.size") + " \u2026" : value)))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-grid ig-grid--2" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.width")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { type: "number", min: 64, max: 4096, step: 64, value: width, onChange: (e) => handleNumber((v) => {
    setWidth(v);
    setSizePreset("custom");
  })(e.target.value) })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.height")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { type: "number", min: 64, max: 4096, step: 64, value: height, onChange: (e) => handleNumber((v) => {
    setHeight(v);
    setSizePreset("custom");
  })(e.target.value) })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.steps")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { type: "number", min: 1, max: 150, value: steps, onChange: (e) => handleNumber(setSteps)(e.target.value) })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.cfg")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { type: "number", min: 0, max: 30, step: 0.5, value: cfg, onChange: (e) => {
    const parsed = Number(e.target.value);
    if (Number.isFinite(parsed) && parsed >= 0) setCfg(parsed);
  } })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.sampler")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("select", { value: sampler, onChange: (e) => setSampler(e.target.value) }, (options.samplers.length ? options.samplers : ["euler"]).map((name) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: name, value: name }, name)))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.scheduler")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("select", { value: scheduler, onChange: (e) => setScheduler(e.target.value) }, (options.schedulers.length ? options.schedulers : ["normal"]).map((name) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: name, value: name }, name))))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-seed" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-field" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", null, t("image.params.seed")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      value: randomize ? "" : seedText,
      onChange: (e) => setSeedText(e.target.value.replace(/[^0-9]/g, "")),
      disabled: randomize,
      placeholder: randomize ? t("image.params.random") : ""
    }
  )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { className: "ig-check" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { type: "checkbox", checked: randomize, onChange: (e) => setRandomize(e.target.checked) }), t("image.params.random")))), error && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-error" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, error), errorHint && /* @__PURE__ */ __OPENEDU_REACT__.createElement("small", null, errorHint))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("main", { className: "ig-main" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ig-card ig-result" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-result__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("image.section.result")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-result__actions" }, statusText && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ig-chip ig-chip--status" }, statusText), result && /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-btn ig-btn--ghost", onClick: () => void handleDownload() }, t("image.action.download")))), result ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-result__image" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("img", { src: result.url, alt: prompt }), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, result.filename)) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-result__empty" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, "\u{1F5BC}\uFE0F"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("image.status.empty"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-generate" }, busy ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-btn ig-btn--stop", onClick: handleCancel }, t("image.action.cancel")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-btn ig-btn--primary", onClick: () => void handleGenerate() }, t("image.action.generate")))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { className: "ig-card ig-history" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-result__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("image.history.title")), history.length > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-link", onClick: () => setHistory([]) }, t("image.action.clear"))), history.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-note" }, t("image.history.empty")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-thumbs" }, history.map((item) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      key: item.id,
      className: `ig-thumb ${result?.url === item.url ? "is-active" : ""}`,
      onClick: () => setResult({ url: item.url, filename: item.filename, subfolder: "", type: "output" }),
      title: item.prompt
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("img", { src: item.url, alt: item.prompt })
  )))))), modelsOpen && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-modal", onClick: () => setModelsOpen(false), role: "presentation" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-modal__box", onClick: (e) => e.stopPropagation(), role: "dialog", "aria-modal": "true" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-modal__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", null, t("image.model.recommended")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-btn ig-btn--ghost", onClick: () => setModelsOpen(false) }, "\xD7")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-note" }, t("image.model.listHint")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-notice ig-notice--modal" }, t("image.model.needInstall")), models.length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-error-inline" }, t("image.model.listEmpty")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-model-list" }, models.map((model) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: model.tag, className: `ig-model ${selectedModel === model.tag ? "is-active" : ""}` }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-model__head" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", null, localizedText(model.label, locale) || model.tag), selectedModel === model.tag && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "ig-chip" }, t("image.model.chosen")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", className: "ig-btn ig-btn--small", onClick: () => applyModel(model) }, t("image.model.choose"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "ig-model__meta" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, model.tag), model.license && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("image.model.license"), ": ", model.license), model.vram && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("image.model.vram"), ": ", model.vram), typeof model.steps === "number" && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("image.model.steps"), ": ", model.steps)), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, localizedText(model.hint, locale))))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { className: "ig-model__source" }, t("image.model.source"), ": AI/image-models.json"))));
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

// plugins/image-gen/src/i18n.ts
var messages = {
  "zh-CN": {
    "image.menu.title": "\u672C\u5730\u6587\u751F\u56FE",
    "image.menu.desc": "\u8F93\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u7528\u672C\u673A\u6A21\u578B\u751F\u6210\u56FE\u7247",
    "image.hint.local": "\u6587\u5B57\u4E0E\u56FE\u7247\u53EA\u5728\u672C\u673A\u5904\u7406\uFF0C\u4E0D\u4F1A\u4E0A\u4F20\u5230\u4EFB\u4F55\u670D\u52A1\uFF1B\u670D\u52A1\u5730\u5740\u7531\u4F60\u81EA\u5DF1\u8BBE\u5B9A\u3002",
    "image.section.server": "\u672C\u673A\u670D\u52A1",
    "image.section.model": "\u6A21\u578B\u4E0E\u5DE5\u4F5C\u6D41",
    "image.section.prompt": "\u6587\u5B57\u5185\u5BB9",
    "image.section.params": "\u751F\u6210\u53C2\u6570",
    "image.section.result": "\u751F\u6210\u7ED3\u679C",
    "image.server": "ComfyUI \u670D\u52A1\u5730\u5740",
    "image.refresh": "\u5237\u65B0",
    "image.online": "\u5DF2\u8FDE\u63A5",
    "image.offline": "\u672A\u8FDE\u63A5",
    "image.checking": "\u68C0\u67E5\u4E2D\u2026",
    "image.server.version": "\u7248\u672C",
    "image.mode.checkpoint": "\u7B80\u6613\u6A21\u5F0F\uFF08\u5355\u6587\u4EF6 checkpoint\uFF09",
    "image.mode.workflow": "\u81EA\u5B9A\u4E49 API \u5DE5\u4F5C\u6D41",
    "image.model.checkpoint": "ComfyUI \u5355\u6587\u4EF6 checkpoint",
    "image.model.installed": "\u4E2A\u6587\u4EF6",
    "image.model.empty": "\u8FD9\u91CC\u53EA\u5217\u51FA ComfyUI/models/checkpoints/ \u91CC\u7684\u5355\u6587\u4EF6\u6743\u91CD\u3002\u8BF7\u653E\u5165 .safetensors \u540E\u70B9\u300C\u5237\u65B0\u300D\uFF1BFLUX\uFF0FZ-Image \u7B49\u62C6\u6863\u6A21\u578B\u4E0D\u4F1A\u51FA\u73B0\u5728\u4E0B\u62C9\uFF0C\u987B\u6539\u7528\u300C\u81EA\u5B9A\u4E49 API \u5DE5\u4F5C\u6D41\u300D\u3002",
    "image.model.recommended": "\u53EF\u9009\u6A21\u578B\u6E05\u5355",
    "image.model.listHint": "\u6309\u4F60\u81EA\u5DF1\u7684\u673A\u5668\u914D\u7F6E\u4E0E\u7528\u9014\u6311\u9009\uFF0C\u6E05\u5355\u53EF\u72EC\u7ACB\u66F4\u65B0\uFF1B\u70B9\u300C\u9009\u7528\u300D\u5957\u7528\u8BE5\u6A21\u578B\u7684\u53C2\u6570\u3002",
    "image.model.listEmpty": "\u6E05\u5355\u4E3A\u7A7A\u6216\u4E0D\u53EF\u8BFB\uFF0C\u8BF7\u68C0\u67E5 AI/image-models.json",
    "image.model.source": "\u6570\u636E\u6E90",
    "image.model.choose": "\u9009\u7528",
    "image.model.chosen": "\u5DF2\u9009\u7528",
    "image.model.needInstall": "\u6E05\u5355\u53EA\u662F\u53C2\u6570\u5EFA\u8BAE\uFF0C\u4E0D\u4F1A\u66FF\u4F60\u4E0B\u8F7D\u6216\u5B89\u88C5\u6A21\u578B\u3002\u8BF7\u5148\u628A\u6743\u91CD\u653E\u8FDB ComfyUI \u7684 models \u76EE\u5F55\uFF1B\u7B80\u6613\u6A21\u5F0F\u53EA\u5217\u51FA\u5DF2\u5B89\u88C5\u7684 checkpoint\uFF0C\u5DE5\u4F5C\u6D41\u6A21\u5F0F\u8FD8\u9700\u5BFC\u5165\u5BF9\u5E94\u7684 API \u683C\u5F0F\u5DE5\u4F5C\u6D41\u3002\u9009\u7528\u6A21\u578B\u4E0D\u4F1A\u542F\u52A8\u6216\u8FDE\u7EBF\uFF0CComfyUI \u5728\u6267\u884C\u5DE5\u4F5C\u6D41\u65F6\u624D\u8F7D\u5165\u6743\u91CD\u3002",
    "image.model.workflowNeeded": "\u5DF2\u9009\u7528\u300C{tag}\u300D\u5E76\u5207\u6362\u5230\u81EA\u5B9A\u4E49 API \u5DE5\u4F5C\u6D41\u6A21\u5F0F\uFF0C\u8BF7\u5BFC\u5165\u5BF9\u5E94\u7684 API \u683C\u5F0F\u5DE5\u4F5C\u6D41\u3002",
    "image.model.infoUnavailable": "\u5DF2\u8FDE\u4E0A ComfyUI\uFF0C\u4F46\u8BFB\u4E0D\u5230\u8282\u70B9\uFF0F\u6A21\u578B\u6E05\u5355",
    "image.model.license": "\u8BB8\u53EF",
    "image.model.vram": "\u663E\u5B58",
    "image.model.steps": "\u6B65\u6570",
    "image.model.notInstalled": "\u672C\u673A\u672A\u5B89\u88C5\u8BE5 checkpoint\uFF0C\u8BF7\u5148\u5728 ComfyUI \u653E\u7F6E\u6743\u91CD\uFF0C\u6216\u6539\u7528\u81EA\u5B9A\u4E49 API \u5DE5\u4F5C\u6D41\u3002",
    "image.workflow.hint": "\u5728 ComfyUI \u91CC\u4EE5\u300C\u5BFC\u51FA\uFF08API \u683C\u5F0F\uFF09\u300D\u5F97\u5230 JSON\uFF0C\u7C98\u8D34\u6216\u5BFC\u5165\u540E\u7531\u672C\u5DE5\u5177\u5199\u5165\u6587\u5B57\u3002\u652F\u6301 FLUX\u3001Z-Image\u3001Qwen-Image \u7B49\u975E checkpoint \u5DE5\u4F5C\u6D41\u3002",
    "image.workflow.import": "\u5BFC\u5165 JSON \u6587\u4EF6",
    "image.workflow.placeholder": "\u5728\u6B64\u7C98\u8D34 API \u683C\u5F0F\u5DE5\u4F5C\u6D41 JSON\u2026",
    "image.workflow.loaded": "\u5DF2\u8F7D\u5165\u5DE5\u4F5C\u6D41",
    "image.workflow.invalid": '\u4E0D\u662F\u6709\u6548\u7684 API \u683C\u5F0F\u5DE5\u4F5C\u6D41\uFF08\u5E94\u4E3A { "\u8282\u70B9ID": { "class_type": \u2026, "inputs": \u2026 } }\uFF09',
    "image.workflow.positive": "\u6B63\u5411\u6587\u5B57\u8282\u70B9",
    "image.workflow.negative": "\u8D1F\u5411\u6587\u5B57\u8282\u70B9",
    "image.workflow.none": "\u4E0D\u8BBE\u7F6E",
    "image.workflow.nodes": "\u4E2A\u8282\u70B9",
    "image.prompt.placeholder": "\u63CF\u8FF0\u4F60\u60F3\u751F\u6210\u7684\u56FE\u7247\uFF0C\u4F8B\u5982\uFF1Aa watercolor illustration of a sunny kindergarten playground\u2026",
    "image.prompt.negative": "\u8D1F\u5411\u63D0\u793A\u8BCD\uFF08\u53EF\u9009\uFF09",
    "image.params.size": "\u5C3A\u5BF8",
    "image.params.width": "\u5BBD",
    "image.params.height": "\u9AD8",
    "image.params.steps": "\u6B65\u6570",
    "image.params.cfg": "CFG",
    "image.params.seed": "\u968F\u673A\u79CD\u5B50",
    "image.params.random": "\u6BCF\u6B21\u968F\u673A",
    "image.params.sampler": "\u91C7\u6837\u5668",
    "image.params.scheduler": "\u8C03\u5EA6\u5668",
    "image.action.generate": "\u751F\u6210\u56FE\u7247",
    "image.action.cancel": "\u505C\u6B62\u751F\u6210",
    "image.action.download": "\u4E0B\u8F7D\u56FE\u7247",
    "image.action.clear": "\u6E05\u7A7A\u5386\u53F2",
    "image.status.queued": "\u5DF2\u6392\u961F",
    "image.status.running": "\u751F\u6210\u4E2D",
    "image.status.done": "\u5DF2\u5B8C\u6210",
    "image.status.empty": "\u8F93\u5165\u6587\u5B57\u540E\u70B9\u51FB\u300C\u751F\u6210\u56FE\u7247\u300D\uFF0C\u7ED3\u679C\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\u3002",
    "image.status.elapsed": "\u8017\u65F6",
    "image.history.title": "\u672C\u6B21\u751F\u6210",
    "image.history.empty": "\u8FD8\u6CA1\u6709\u751F\u6210\u8BB0\u5F55",
    "image.error.connection": "\u8FDE\u4E0D\u4E0A\u672C\u673A ComfyUI \u2014 \u8BF7\u786E\u8BA4\u670D\u52A1\u5DF2\u542F\u52A8\u3001\u5730\u5740\u4E0E\u7AEF\u53E3\u6B63\u786E",
    "image.error.cors": "\u6253\u5305\u7248\uFF08file://\uFF09\u9700\u8981\u4EE5 --enable-cors-header \u542F\u52A8 ComfyUI",
    "image.error.http": "\u8BF7\u6C42\u5931\u8D25",
    "image.error.prompt": "\u8BF7\u5148\u8F93\u5165\u8981\u751F\u6210\u56FE\u7247\u7684\u6587\u5B57",
    "image.error.checkpoint": "\u8BF7\u5148\u9009\u62E9\u672C\u673A\u5DF2\u5B89\u88C5\u7684\u6A21\u578B",
    "image.error.workflow": "\u8BF7\u5148\u8F7D\u5165\u6709\u6548\u7684 API \u5DE5\u4F5C\u6D41",
    "image.error.node": "\u5DE5\u4F5C\u6D41\u6821\u9A8C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8282\u70B9\u4E0E\u6A21\u578B\u6587\u4EF6",
    "image.error.execution": "\u6267\u884C\u5931\u8D25",
    "image.error.timeout": "\u7B49\u5F85\u7ED3\u679C\u8D85\u65F6\uFF0C\u8BF7\u5230 ComfyUI \u67E5\u770B\u4EFB\u52A1\u72B6\u6001",
    "image.error.check": "\u68C0\u67E5\u670D\u52A1\u5730\u5740"
  },
  "zh-TW": {
    "image.menu.title": "\u672C\u5730\u6587\u751F\u5716",
    "image.menu.desc": "\u8F38\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u7528\u672C\u6A5F\u6A21\u578B\u7522\u751F\u5716\u7247",
    "image.hint.local": "\u6587\u5B57\u8207\u5716\u7247\u53EA\u5728\u672C\u6A5F\u8655\u7406\uFF0C\u4E0D\u6703\u4E0A\u50B3\u5230\u4EFB\u4F55\u670D\u52D9\uFF1B\u670D\u52D9\u4F4D\u5740\u7531\u4F60\u81EA\u5DF1\u8A2D\u5B9A\u3002",
    "image.section.server": "\u672C\u6A5F\u670D\u52D9",
    "image.section.model": "\u6A21\u578B\u8207\u5DE5\u4F5C\u6D41",
    "image.section.prompt": "\u6587\u5B57\u5167\u5BB9",
    "image.section.params": "\u7522\u751F\u53C3\u6578",
    "image.section.result": "\u7522\u751F\u7D50\u679C",
    "image.server": "ComfyUI \u670D\u52D9\u4F4D\u5740",
    "image.refresh": "\u91CD\u65B0\u6574\u7406",
    "image.online": "\u5DF2\u9023\u7DDA",
    "image.offline": "\u672A\u9023\u7DDA",
    "image.checking": "\u6AA2\u67E5\u4E2D\u2026",
    "image.server.version": "\u7248\u672C",
    "image.mode.checkpoint": "\u7C21\u6613\u6A21\u5F0F\uFF08\u55AE\u6A94 checkpoint\uFF09",
    "image.mode.workflow": "\u81EA\u8A02 API \u5DE5\u4F5C\u6D41",
    "image.model.checkpoint": "ComfyUI \u55AE\u6A94 checkpoint",
    "image.model.installed": "\u500B\u6A94\u6848",
    "image.model.empty": "\u9019\u88E1\u53EA\u5217\u51FA ComfyUI/models/checkpoints/ \u88E1\u7684\u55AE\u6A94\u6B0A\u91CD\u3002\u8ACB\u653E\u5165 .safetensors \u5F8C\u9EDE\u300C\u91CD\u65B0\u6574\u7406\u300D\uFF1BFLUX\uFF0FZ-Image \u7B49\u62C6\u6A94\u6A21\u578B\u4E0D\u6703\u51FA\u73FE\u5728\u4E0B\u62C9\uFF0C\u9808\u6539\u7528\u300C\u81EA\u8A02 API \u5DE5\u4F5C\u6D41\u300D\u3002",
    "image.model.recommended": "\u53EF\u9078\u6A21\u578B\u6E05\u55AE",
    "image.model.listHint": "\u6309\u4F60\u81EA\u5DF1\u7684\u6A5F\u5668\u914D\u7F6E\u8207\u7528\u9014\u6311\u9078\uFF0C\u6E05\u55AE\u53EF\u7368\u7ACB\u66F4\u65B0\uFF1B\u9EDE\u300C\u9078\u7528\u300D\u5957\u7528\u8A72\u6A21\u578B\u7684\u53C3\u6578\u3002",
    "image.model.listEmpty": "\u6E05\u55AE\u70BA\u7A7A\u6216\u4E0D\u53EF\u8B80\uFF0C\u8ACB\u6AA2\u67E5 AI/image-models.json",
    "image.model.source": "\u8CC7\u6599\u4F86\u6E90",
    "image.model.choose": "\u9078\u7528",
    "image.model.chosen": "\u5DF2\u9078\u7528",
    "image.model.needInstall": "\u6E05\u55AE\u53EA\u662F\u53C3\u6578\u5EFA\u8B70\uFF0C\u4E0D\u6703\u66FF\u4F60\u4E0B\u8F09\u6216\u5B89\u88DD\u6A21\u578B\u3002\u8ACB\u5148\u628A\u6B0A\u91CD\u653E\u9032 ComfyUI \u7684 models \u76EE\u9304\uFF1B\u7C21\u6613\u6A21\u5F0F\u53EA\u5217\u51FA\u5DF2\u5B89\u88DD\u7684 checkpoint\uFF0C\u5DE5\u4F5C\u6D41\u6A21\u5F0F\u9084\u9700\u532F\u5165\u5C0D\u61C9\u7684 API \u683C\u5F0F\u5DE5\u4F5C\u6D41\u3002\u9078\u7528\u6A21\u578B\u4E0D\u6703\u555F\u52D5\u6216\u9023\u7DDA\uFF0CComfyUI \u5728\u57F7\u884C\u5DE5\u4F5C\u6D41\u6642\u624D\u8F09\u5165\u6B0A\u91CD\u3002",
    "image.model.workflowNeeded": "\u5DF2\u9078\u7528\u300C{tag}\u300D\u4E26\u5207\u63DB\u5230\u81EA\u8A02 API \u5DE5\u4F5C\u6D41\u6A21\u5F0F\uFF0C\u8ACB\u532F\u5165\u5C0D\u61C9\u7684 API \u683C\u5F0F\u5DE5\u4F5C\u6D41\u3002",
    "image.model.infoUnavailable": "\u5DF2\u9023\u4E0A ComfyUI\uFF0C\u4F46\u8B80\u4E0D\u5230\u7BC0\u9EDE\uFF0F\u6A21\u578B\u6E05\u55AE",
    "image.model.license": "\u6388\u6B0A",
    "image.model.vram": "\u986F\u793A\u8A18\u61B6\u9AD4",
    "image.model.steps": "\u6B65\u6578",
    "image.model.notInstalled": "\u672C\u6A5F\u672A\u5B89\u88DD\u8A72 checkpoint\uFF0C\u8ACB\u5148\u5728 ComfyUI \u653E\u7F6E\u6B0A\u91CD\uFF0C\u6216\u6539\u7528\u81EA\u8A02 API \u5DE5\u4F5C\u6D41\u3002",
    "image.workflow.hint": "\u5728 ComfyUI \u4EE5\u300C\u532F\u51FA\uFF08API \u683C\u5F0F\uFF09\u300D\u53D6\u5F97 JSON\uFF0C\u8CBC\u4E0A\u6216\u532F\u5165\u5F8C\u7531\u672C\u5DE5\u5177\u5BEB\u5165\u6587\u5B57\u3002\u652F\u63F4 FLUX\u3001Z-Image\u3001Qwen-Image \u7B49\u975E checkpoint \u5DE5\u4F5C\u6D41\u3002",
    "image.workflow.import": "\u532F\u5165 JSON \u6A94",
    "image.workflow.placeholder": "\u5728\u6B64\u8CBC\u4E0A API \u683C\u5F0F\u5DE5\u4F5C\u6D41 JSON\u2026",
    "image.workflow.loaded": "\u5DF2\u8F09\u5165\u5DE5\u4F5C\u6D41",
    "image.workflow.invalid": '\u4E0D\u662F\u6709\u6548\u7684 API \u683C\u5F0F\u5DE5\u4F5C\u6D41\uFF08\u61C9\u70BA { "\u7BC0\u9EDEID": { "class_type": \u2026, "inputs": \u2026 } }\uFF09',
    "image.workflow.positive": "\u6B63\u5411\u6587\u5B57\u7BC0\u9EDE",
    "image.workflow.negative": "\u8CA0\u5411\u6587\u5B57\u7BC0\u9EDE",
    "image.workflow.none": "\u4E0D\u8A2D\u5B9A",
    "image.workflow.nodes": "\u500B\u7BC0\u9EDE",
    "image.prompt.placeholder": "\u63CF\u8FF0\u4F60\u60F3\u7522\u751F\u7684\u5716\u7247\uFF0C\u4F8B\u5982\uFF1Aa watercolor illustration of a sunny kindergarten playground\u2026",
    "image.prompt.negative": "\u8CA0\u5411\u63D0\u793A\u8A5E\uFF08\u53EF\u9078\uFF09",
    "image.params.size": "\u5C3A\u5BF8",
    "image.params.width": "\u5BEC",
    "image.params.height": "\u9AD8",
    "image.params.steps": "\u6B65\u6578",
    "image.params.cfg": "CFG",
    "image.params.seed": "\u96A8\u6A5F\u7A2E\u5B50",
    "image.params.random": "\u6BCF\u6B21\u96A8\u6A5F",
    "image.params.sampler": "\u53D6\u6A23\u5668",
    "image.params.scheduler": "\u8ABF\u5EA6\u5668",
    "image.action.generate": "\u7522\u751F\u5716\u7247",
    "image.action.cancel": "\u505C\u6B62\u7522\u751F",
    "image.action.download": "\u4E0B\u8F09\u5716\u7247",
    "image.action.clear": "\u6E05\u7A7A\u6B77\u53F2",
    "image.status.queued": "\u5DF2\u6392\u968A",
    "image.status.running": "\u7522\u751F\u4E2D",
    "image.status.done": "\u5DF2\u5B8C\u6210",
    "image.status.empty": "\u8F38\u5165\u6587\u5B57\u5F8C\u9EDE\u64CA\u300C\u7522\u751F\u5716\u7247\u300D\uFF0C\u7D50\u679C\u6703\u986F\u793A\u5728\u9019\u88E1\u3002",
    "image.status.elapsed": "\u8017\u6642",
    "image.history.title": "\u672C\u6B21\u7522\u751F",
    "image.history.empty": "\u9084\u6C92\u6709\u7522\u751F\u8A18\u9304",
    "image.error.connection": "\u9023\u4E0D\u4E0A\u672C\u6A5F ComfyUI \u2014 \u8ACB\u78BA\u8A8D\u670D\u52D9\u5DF2\u555F\u52D5\u3001\u4F4D\u5740\u8207\u57E0\u865F\u6B63\u78BA",
    "image.error.cors": "\u6253\u5305\u7248\uFF08file://\uFF09\u9700\u8981\u4EE5 --enable-cors-header \u555F\u52D5 ComfyUI",
    "image.error.http": "\u8ACB\u6C42\u5931\u6557",
    "image.error.prompt": "\u8ACB\u5148\u8F38\u5165\u8981\u7522\u751F\u5716\u7247\u7684\u6587\u5B57",
    "image.error.checkpoint": "\u8ACB\u5148\u9078\u64C7\u672C\u6A5F\u5DF2\u5B89\u88DD\u7684\u6A21\u578B",
    "image.error.workflow": "\u8ACB\u5148\u8F09\u5165\u6709\u6548\u7684 API \u5DE5\u4F5C\u6D41",
    "image.error.node": "\u5DE5\u4F5C\u6D41\u9A57\u8B49\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7BC0\u9EDE\u8207\u6A21\u578B\u6A94\u6848",
    "image.error.execution": "\u57F7\u884C\u5931\u6557",
    "image.error.timeout": "\u7B49\u5F85\u7D50\u679C\u903E\u6642\uFF0C\u8ACB\u5230 ComfyUI \u67E5\u770B\u4EFB\u52D9\u72C0\u614B",
    "image.error.check": "\u6AA2\u67E5\u670D\u52D9\u4F4D\u5740"
  },
  en: {
    "image.menu.title": "Local Text to Image",
    "image.menu.desc": "Turn a piece of text into an image with a local model",
    "image.hint.local": "Text and images stay on this machine. Nothing is uploaded; you set the server address yourself.",
    "image.section.server": "Local server",
    "image.section.model": "Model & workflow",
    "image.section.prompt": "Your text",
    "image.section.params": "Settings",
    "image.section.result": "Result",
    "image.server": "ComfyUI server URL",
    "image.refresh": "Refresh",
    "image.online": "Connected",
    "image.offline": "Offline",
    "image.checking": "Checking\u2026",
    "image.server.version": "Version",
    "image.mode.checkpoint": "Simple (single-file checkpoint)",
    "image.mode.workflow": "Custom API workflow",
    "image.model.checkpoint": "ComfyUI single-file checkpoints",
    "image.model.installed": "files",
    "image.model.empty": 'This lists single-file weights in ComfyUI/models/checkpoints/ only. Add a .safetensors file and click "Refresh"; split models such as FLUX/Z-Image never appear here \u2014 use a custom API workflow instead.',
    "image.model.recommended": "Optional model list",
    "image.model.listHint": 'Pick by your own hardware and use case; the list is maintained independently. "Use" applies that model settings.',
    "image.model.listEmpty": "List is empty or unreadable \u2014 check AI/image-models.json",
    "image.model.source": "Source",
    "image.model.choose": "Use",
    "image.model.chosen": "Selected",
    "image.model.needInstall": "This list only suggests settings; it does not download or install models. Put the weights in your ComfyUI models folder first. Simple mode lists installed checkpoints only, and workflow mode also needs the matching API-format workflow. Selecting a model does not start or connect anything \u2014 ComfyUI loads weights when a workflow runs.",
    "image.model.workflowNeeded": 'Selected "{tag}" and switched to custom API workflow mode. Import the matching API-format workflow.',
    "image.model.infoUnavailable": "Connected to ComfyUI, but node/model info is unavailable",
    "image.model.license": "License",
    "image.model.vram": "VRAM",
    "image.model.steps": "Steps",
    "image.model.notInstalled": "This checkpoint is not installed locally. Put the weights in ComfyUI first, or use a custom API workflow.",
    "image.workflow.hint": "Export your ComfyUI workflow in API format, then paste or import the JSON. This tool injects the text. Works with FLUX, Z-Image, Qwen-Image and other non-checkpoint workflows.",
    "image.workflow.import": "Import JSON file",
    "image.workflow.placeholder": "Paste API-format workflow JSON here\u2026",
    "image.workflow.loaded": "Workflow loaded",
    "image.workflow.invalid": 'Not a valid API-format workflow (expected { "nodeId": { "class_type": \u2026, "inputs": \u2026 } })',
    "image.workflow.positive": "Positive text node",
    "image.workflow.negative": "Negative text node",
    "image.workflow.none": "None",
    "image.workflow.nodes": "nodes",
    "image.prompt.placeholder": "Describe the image you want, e.g. a watercolor illustration of a sunny kindergarten playground\u2026",
    "image.prompt.negative": "Negative prompt (optional)",
    "image.params.size": "Size",
    "image.params.width": "Width",
    "image.params.height": "Height",
    "image.params.steps": "Steps",
    "image.params.cfg": "CFG",
    "image.params.seed": "Seed",
    "image.params.random": "Random each time",
    "image.params.sampler": "Sampler",
    "image.params.scheduler": "Scheduler",
    "image.action.generate": "Generate",
    "image.action.cancel": "Stop",
    "image.action.download": "Download image",
    "image.action.clear": "Clear history",
    "image.status.queued": "Queued",
    "image.status.running": "Generating",
    "image.status.done": "Done",
    "image.status.empty": 'Enter some text and click "Generate"; the result appears here.',
    "image.status.elapsed": "Elapsed",
    "image.history.title": "This session",
    "image.history.empty": "No images yet",
    "image.error.connection": "Cannot reach local ComfyUI \u2014 check that the server is running and the URL is correct",
    "image.error.cors": "For the packaged app (file://), start ComfyUI with --enable-cors-header",
    "image.error.http": "Request failed",
    "image.error.prompt": "Enter the text for your image first",
    "image.error.checkpoint": "Select an installed checkpoint first",
    "image.error.workflow": "Load a valid API workflow first",
    "image.error.node": "Workflow validation failed \u2014 check node types and model files",
    "image.error.execution": "Execution failed",
    "image.error.timeout": "Timed out waiting for the result \u2014 check the task in ComfyUI",
    "image.error.check": "Check server URL"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/image-gen/src/index.tsx
var ENTRY_ID = "image-gen";
var ROUTE = "/dashboard/image-gen";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dashboardApi = ctx.getApi("dashboard-core");
    if (!dashboardApi) throw new Error("image-gen requires the platform dashboard API");
    const contentApi = ctx.getApi("content-core");
    const modelsUrl = contentApi?.assetUrl("AI", "image-models.json") ?? null;
    const t = createT(ctx);
    const title = t("image.menu.title");
    dashboardApi.registerDashboard({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: "\u{1F5BC}\uFE0F",
      description: t("image.menu.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(ImageGenPage, { t: createT(routeCtx), locale: routeCtx.locale, modelsUrl })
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
