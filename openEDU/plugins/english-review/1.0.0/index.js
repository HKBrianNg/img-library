// plugins/english-review/manifest.json
var manifest_default = {
  id: "english-review",
  name: "English Review",
  nameI18n: {
    "zh-CN": "\u82F1\u6587\u590D\u4E60",
    "zh-TW": "\u82F1\u6587\u8907\u7FD2",
    en: "English Review"
  },
  version: "1.0.0",
  entitlement: "dashboard",
  publisher: "OpenEDU Labs",
  description: "\u4ECE\u5DF2\u5B66\u5355\u5B57\u62BD 10 \u9898\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u586B\u5B8C\u518D\u63D0\u4EA4\u6253\u5206\uFF0C\u9519\u9898\u6807\u7EA2\u5E76\u663E\u793A\u6B63\u786E\u7B54\u6848\u3002",
  descriptionI18n: {
    "zh-CN": "\u4ECE\u5DF2\u5B66\u5355\u5B57\u62BD 10 \u9898\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u586B\u5B8C\u518D\u63D0\u4EA4\u6253\u5206\uFF0C\u9519\u9898\u6807\u7EA2\u5E76\u663E\u793A\u6B63\u786E\u7B54\u6848\u3002",
    "zh-TW": "\u5F9E\u5DF2\u5B78\u55AE\u5B57\u62BD 10 \u984C\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u586B\u5B8C\u518D\u63D0\u4EA4\u6279\u6539\u6253\u5206\uFF0C\u932F\u984C\u6A19\u7D05\u4E26\u986F\u793A\u6B63\u78BA\u7B54\u6848\u3002",
    en: "Ten questions drawn from learned words: read Chinese, type English, submit once for a score, with wrong answers highlighted and the correct word shown beside them."
  },
  icon: "\u{1F4DD}",
  downloads: 900,
  rating: 4.7,
  ratingCount: 8,
  publishedAt: "2026-12-18",
  lastUpdated: "2026-12-18",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/EnglishWord/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/EnglishWord",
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

// plugins/english-review/src/EnglishReviewPage.tsx
var COURSE = "EnglishWord";
var PER_ROUND = 10;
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
function toWords(map) {
  const result = [];
  Object.entries(map).forEach(([key, entry]) => {
    if (entry.status !== "mastered" || (entry.course || COURSE) !== COURSE) return;
    const [group = "", fromKey = ""] = key.split("|");
    const en = entry.en || fromKey;
    if (!en) return;
    result.push({
      key,
      en,
      zh: entry.zh || "",
      group: group === "__ungrouped__" ? "" : group,
      chapter: entry.chapter || ""
    });
  });
  return result;
}
async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}
function pickQuestions(pool, previousKeys) {
  if (pool.length <= PER_ROUND) return shuffle(pool);
  const previous = new Set(previousKeys);
  let picked = shuffle(pool).slice(0, PER_ROUND);
  for (let i = 0; i < 5 && picked.every((word) => previous.has(word.key)); i += 1) {
    picked = shuffle(pool).slice(0, PER_ROUND);
  }
  return picked;
}
function normalizeAnswer(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}
function EnglishReviewPage({ progressApi, contentApi, t }) {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [lookupDone, setLookupDone] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [graded, setGraded] = useState(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const inputRefs = useRef([]);
  const lookupStarted = useRef(false);
  const needsLookup = useRef(false);
  useEffect(() => {
    let cancelled = false;
    void progressApi.readProgress().then((map) => {
      if (cancelled) return;
      const list = toWords(map);
      needsLookup.current = list.some((word) => !word.zh);
      setWords(list);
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
    if (loading || lookupStarted.current) return;
    lookupStarted.current = true;
    setLookupDone(true);
    if (!needsLookup.current) return;
    let cancelled = false;
    void (async () => {
      try {
        const index = await fetchJson(contentApi.assetUrl("EnglishWord", "data.json"));
        const zhByEn = /* @__PURE__ */ new Map();
        await Promise.all(
          (index?.chapters ?? []).map(async (chapter) => {
            if (!chapter.contentLink) return;
            try {
              const items = await fetchJson(
                contentApi.assetUrl("EnglishWord", chapter.contentLink)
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
            (previous) => previous.map((word) => word.zh ? word : { ...word, zh: zhByEn.get(word.en) ?? "" })
          );
        }
      } catch {
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [contentApi, loading]);
  const readyWords = useMemo(() => words.filter((word) => word.zh), [words]);
  useEffect(() => {
    if (loading || !lookupDone || questions.length || !readyWords.length) return;
    setQuestions(pickQuestions(readyWords, []));
  }, [loading, lookupDone, questions.length, readyWords]);
  const startNewRound = useCallback(() => {
    const picked = pickQuestions(readyWords, questions.map((word) => word.key));
    setQuestions(picked);
    setAnswers({});
    setGraded(null);
    setScore(0);
    setRound((value) => value + 1);
  }, [readyWords, questions]);
  useEffect(() => {
    if (questions.length && !graded) inputRefs.current[0]?.focus();
  }, [questions, graded]);
  const handleSubmit = () => {
    if (graded || !questions.length) return;
    const result = {};
    let correct = 0;
    questions.forEach((word) => {
      const ok = normalizeAnswer(answers[word.key] ?? "") === normalizeAnswer(word.en);
      result[word.key] = ok;
      if (ok) correct += 1;
    });
    setGraded(result);
    setScore(correct);
  };
  if (loadFailed) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#cf1322", fontSize: 14 } }, t("review.loadFailed"));
  }
  if (loading) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("review.loading"));
  }
  if (!readyWords.length) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 15, marginBottom: 6 } }, t("review.empty")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 13 } }, t("review.emptyHint")));
  }
  const percent = questions.length ? Math.round(score / questions.length * 100) : 0;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 1080, margin: "0 auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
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
        marginBottom: 10
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#666" } }, t("review.learnedCount"), " ", readyWords.length, " \xB7 ", t("review.round"), " ", round, " \xB7", " ", questions.length, " ", t("review.questionCount")),
    graded ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 15, fontWeight: 700, color: percent === 100 ? "#389e0d" : "#ff4d4f" } }, t("review.score"), " ", score, " / ", questions.length, " (", percent, "%)"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#999" } }, percent === 100 ? t("review.allCorrect") : t("review.resultHint")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: startNewRound, style: { ...primaryButton, marginLeft: "auto" } }, t("review.nextRound"))) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: startNewRound, style: buttonBase }, t("review.newRound")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: handleSubmit,
        disabled: !questions.length,
        style: { ...primaryButton, marginLeft: "auto" }
      },
      t("review.submit")
    ))
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 12, marginBottom: 14 } }, t("review.hint")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: 10
      }
    },
    questions.map((word, index) => {
      const correct = graded ? graded[word.key] : void 0;
      const wrong = correct === false;
      const value = answers[word.key] ?? "";
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          key: word.key,
          style: {
            padding: "12px 14px",
            background: wrong ? "#fff1f0" : correct ? "#f6ffed" : "#fff",
            border: wrong ? "2px solid #ff4d4f" : correct ? "1px solid #b7eb8f" : "1px solid #eee",
            borderRadius: 10,
            boxShadow: wrong ? "0 0 0 3px rgba(255,77,79,0.12)" : "0 1px 3px rgba(0,0,0,0.05)"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "span",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 22,
              height: 22,
              borderRadius: 999,
              background: "#f7f8fa",
              color: "#888",
              fontSize: 12,
              flexShrink: 0
            }
          },
          index + 1
        ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 18, fontWeight: 600, color: "#222" } }, word.zh), word.group ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "span",
          {
            style: {
              marginLeft: "auto",
              fontSize: 11,
              color: "#aaa",
              background: "#f7f8fa",
              borderRadius: 4,
              padding: "1px 6px",
              whiteSpace: "nowrap"
            }
          },
          word.group
        ) : null),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "input",
          {
            ref: (el) => {
              inputRefs.current[index] = el;
            },
            type: "text",
            value,
            disabled: !!graded,
            placeholder: t("review.inputPlaceholder"),
            onChange: (event) => setAnswers((previous) => ({ ...previous, [word.key]: event.target.value })),
            onKeyDown: (event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              const next = inputRefs.current[index + 1];
              if (next) next.focus();
              else handleSubmit();
            },
            style: {
              ...buttonBase,
              flex: "1 1 160px",
              minWidth: 0,
              outline: "none",
              cursor: graded ? "default" : "text",
              border: `1px solid ${wrong ? "#ff4d4f" : correct ? "#52c41a" : "#d9d9d9"}`,
              color: wrong ? "#cf1322" : "#333"
            }
          }
        ), wrong ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#cf1322", whiteSpace: "nowrap" } }, t("review.wrong"), " \xB7 ", t("review.answerLabel"), "\uFF1A", /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { style: { color: "#389e0d", fontSize: 15 } }, word.en)) : correct ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#389e0d", whiteSpace: "nowrap" } }, "\u2713 ", t("review.correct")) : null)
      );
    })
  ));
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

// plugins/english-review/src/i18n.ts
var messages = {
  "zh-CN": {
    "review.menu.title": "\u82F1\u6587\u590D\u4E60",
    "review.menu.desc": "\u4ECE\u5DF2\u5B66\u5355\u5B57\u62BD 10 \u9898\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u63D0\u4EA4\u6253\u5206",
    "review.loading": "\u6B63\u5728\u8BFB\u53D6\u5DF2\u5B66\u5355\u5B57\u2026",
    "review.loadFailed": "\u8BFB\u53D6\u5B66\u4E60\u8FDB\u5EA6\u5931\u8D25",
    "review.empty": "\u8FD8\u6CA1\u6709\u5DF2\u5B66\u7684\u5355\u5B57",
    "review.emptyHint": "\u5148\u5728\u82F1\u6587\u5B57\u6C47\u91CC\u628A\u5355\u5B57\u6807\u8BB0\u4E3A\u5DF2\u5B66\uFF0C\u518D\u6765\u590D\u4E60",
    "review.learnedCount": "\u5DF2\u5B66\u5355\u5B57",
    "review.round": "\u7B2C",
    "review.questionCount": "\u9898",
    "review.hint": "\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C10 \u9898\u4E00\u8D77\u586B\u5B8C\u518D\u63D0\u4EA4\uFF1B\u6309 Enter \u8DF3\u5230\u4E0B\u4E00\u9898",
    "review.newRound": "\u6362\u4E00\u7EC4",
    "review.nextRound": "\u4E0B\u4E00\u7EC4 10 \u9898",
    "review.submit": "\u63D0\u4EA4\u6279\u6539",
    "review.inputPlaceholder": "\u8F93\u5165\u82F1\u6587\u5355\u5B57",
    "review.score": "\u5F97\u5206",
    "review.correct": "\u7B54\u5BF9",
    "review.wrong": "\u7B54\u9519",
    "review.answerLabel": "\u6B63\u786E\u7B54\u6848",
    "review.resultHint": "\u7B54\u9519\u7684\u5B57\u5DF2\u6807\u7EA2\uFF0C\u65C1\u8FB9\u663E\u793A\u6B63\u786E\u7B54\u6848",
    "review.allCorrect": "\u5168\u90E8\u7B54\u5BF9\uFF01",
    "review.notAnswered": "\u672A\u4F5C\u7B54"
  },
  "zh-TW": {
    "review.menu.title": "\u82F1\u6587\u8907\u7FD2",
    "review.menu.desc": "\u5F9E\u5DF2\u5B78\u55AE\u5B57\u62BD 10 \u984C\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u63D0\u4EA4\u6279\u6539\u6253\u5206",
    "review.loading": "\u6B63\u5728\u8B80\u53D6\u5DF2\u5B78\u55AE\u5B57\u2026",
    "review.loadFailed": "\u8B80\u53D6\u5B78\u7FD2\u9032\u5EA6\u5931\u6557",
    "review.empty": "\u9084\u6C92\u6709\u5DF2\u5B78\u7684\u55AE\u5B57",
    "review.emptyHint": "\u5148\u5728\u82F1\u6587\u5B57\u5F59\u88E1\u628A\u55AE\u5B57\u6A19\u8A18\u70BA\u5DF2\u5B78\uFF0C\u518D\u4F86\u8907\u7FD2",
    "review.learnedCount": "\u5DF2\u5B78\u55AE\u5B57",
    "review.round": "\u7B2C",
    "review.questionCount": "\u984C",
    "review.hint": "\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C10 \u984C\u4E00\u8D77\u586B\u5B8C\u518D\u63D0\u4EA4\uFF1B\u6309 Enter \u8DF3\u5230\u4E0B\u4E00\u984C",
    "review.newRound": "\u63DB\u4E00\u7D44",
    "review.nextRound": "\u4E0B\u4E00\u7D44 10 \u984C",
    "review.submit": "\u63D0\u4EA4\u6279\u6539",
    "review.inputPlaceholder": "\u8F38\u5165\u82F1\u6587\u55AE\u5B57",
    "review.score": "\u5F97\u5206",
    "review.correct": "\u7B54\u5C0D",
    "review.wrong": "\u7B54\u932F",
    "review.answerLabel": "\u6B63\u78BA\u7B54\u6848",
    "review.resultHint": "\u7B54\u932F\u7684\u5B57\u5DF2\u6A19\u7D05\uFF0C\u65C1\u908A\u986F\u793A\u6B63\u78BA\u7B54\u6848",
    "review.allCorrect": "\u5168\u90E8\u7B54\u5C0D\uFF01",
    "review.notAnswered": "\u672A\u4F5C\u7B54"
  },
  en: {
    "review.menu.title": "English Review",
    "review.menu.desc": "Ten questions from learned words: read Chinese, type English, submit once",
    "review.loading": "Loading learned words\u2026",
    "review.loadFailed": "Could not load learning progress",
    "review.empty": "No learned words yet",
    "review.emptyHint": "Mark words as learned in English Vocabulary first, then come back to review",
    "review.learnedCount": "Learned words",
    "review.round": "Set",
    "review.questionCount": "questions",
    "review.hint": "Read Chinese, type English. Fill all 10 then submit; press Enter for the next question",
    "review.newRound": "New set",
    "review.nextRound": "Next 10",
    "review.submit": "Submit",
    "review.inputPlaceholder": "Type the English word",
    "review.score": "Score",
    "review.correct": "Correct",
    "review.wrong": "Wrong",
    "review.answerLabel": "Answer",
    "review.resultHint": "Wrong words are highlighted with the correct answer beside them",
    "review.allCorrect": "All correct!",
    "review.notAnswered": "Not answered"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/english-review/src/index.tsx
var ENTRY_ID = "english-review";
var ROUTE = "/dashboard/english-review";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dashboardApi = ctx.getApi("dashboard-core");
    const progressApi = ctx.getApi("progress-core");
    const contentApi = ctx.getApi("content-core");
    if (!dashboardApi) throw new Error("english-review requires the platform dashboard API");
    if (!progressApi) throw new Error("english-review requires the platform progress API");
    if (!contentApi) throw new Error("english-review requires the platform content API");
    const t = createT(ctx);
    const title = t("review.menu.title");
    dashboardApi.registerDashboard({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: "\u{1F4DD}",
      description: t("review.menu.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(EnglishReviewPage, { progressApi, contentApi, t: createT(routeCtx) })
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
