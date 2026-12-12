// plugins/games-checkers/manifest.json
var manifest_default = {
  id: "games-checkers",
  name: "Checkers",
  nameI18n: {
    "zh-CN": "\u6CE2\u5B50\u68CB",
    "zh-TW": "\u6CE2\u5B50\u68CB",
    en: "Chinese Checkers"
  },
  version: "1.0.0",
  entitlement: "games",
  publisher: "OpenEDU Labs",
  description: "\u6CE2\u5B50\u68CB\u63D2\u4EF6\uFF1A\u4E0E\u672C\u5730 AI \u5BF9\u5F08\u7684\u8DF3\u68CB\u6E38\u620F\u3002",
  descriptionI18n: {
    "zh-CN": "\u6CE2\u5B50\u68CB\u63D2\u4EF6\uFF1A\u4E0E\u672C\u5730 AI \u5BF9\u5F08\u7684\u8DF3\u68CB\u6E38\u620F\u3002",
    "zh-TW": "\u6CE2\u5B50\u68CB\u5916\u639B\uFF1A\u8207\u672C\u5730 AI \u5C0D\u5F08\u7684\u8DF3\u68CB\u904A\u6232\u3002",
    en: "A checkers game against a local AI."
  },
  icon: "\u{1F535}",
  downloads: 8600,
  rating: 4.5,
  ratingCount: 52,
  publishedAt: "2026-02-01",
  lastUpdated: "2026-12-09",
  categories: ["games", "board"],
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

// plugins/games-checkers/src/Rules.ts
var BOARD_SIZE = 9;
var isValidPos = (r, c) => {
  if (r < 0 || r >= BOARD_SIZE || c < 0 || c >= BOARD_SIZE) return false;
  const mid = 4;
  const dist = Math.abs(r - mid);
  const minC = dist;
  const maxC = 8 - dist;
  return c >= minC && c <= maxC;
};
var initBoard = () => {
  const board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));
  const positions = [
    // 蓝方 1+3+5
    { r: 0, c: 4, side: "blue" },
    { r: 1, c: 3, side: "blue" },
    { r: 1, c: 4, side: "blue" },
    { r: 1, c: 5, side: "blue" },
    { r: 2, c: 2, side: "blue" },
    { r: 2, c: 3, side: "blue" },
    { r: 2, c: 4, side: "blue" },
    { r: 2, c: 5, side: "blue" },
    { r: 2, c: 6, side: "blue" },
    // 红方 1+3+5
    { r: 8, c: 4, side: "red" },
    { r: 7, c: 3, side: "red" },
    { r: 7, c: 4, side: "red" },
    { r: 7, c: 5, side: "red" },
    { r: 6, c: 2, side: "red" },
    { r: 6, c: 3, side: "red" },
    { r: 6, c: 4, side: "red" },
    { r: 6, c: 5, side: "red" },
    { r: 6, c: 6, side: "red" }
  ];
  for (const p of positions) {
    if (isValidPos(p.r, p.c)) {
      board[p.r][p.c] = p.side;
    }
  }
  return board;
};
function checkWin(board) {
  let blueWin = true;
  let redWin = true;
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      const p = board[r][c];
      if (p === "blue") {
        if (!inRedTargetZone(r, c)) blueWin = false;
      } else if (p === "red") {
        if (!inBlueTargetZone(r, c)) redWin = false;
      }
    }
  }
  if (blueWin) return "blue";
  if (redWin) return "red";
  return null;
}
var inBlueTargetZone = (r, c) => {
  if (r === 0) return c === 4;
  if (r === 1) return c >= 3 && c <= 5;
  if (r === 2) return c >= 2 && c <= 6;
  return false;
};
var inRedTargetZone = (r, c) => {
  if (r === 8) return c === 4;
  if (r === 7) return c >= 3 && c <= 5;
  if (r === 6) return c >= 2 && c <= 6;
  return false;
};
function getValidMoves(board, pos) {
  const piece = board[pos.r][pos.c];
  if (!piece) return [];
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [1, 1],
    [1, -1],
    [-1, 1]
  ];
  const key = (r, c) => `${r},${c}`;
  const stepSet = /* @__PURE__ */ new Set();
  const jumpSet = /* @__PURE__ */ new Set();
  const tryJumpChain = (r, c) => {
    for (const [dr, dc] of directions) {
      const mr = r + dr;
      const mc = c + dc;
      const jr = r + dr * 2;
      const jc = c + dc * 2;
      if (!isValidPos(mr, mc) || !isValidPos(jr, jc)) continue;
      if (board[mr][mc] !== null && board[mr][mc] !== piece && board[jr][jc] === null) {
        if (!jumpSet.has(key(jr, jc))) {
          jumpSet.add(key(jr, jc));
          tryJumpChain(jr, jc);
        }
      }
    }
  };
  let hasEnemy = false;
  for (const [dr, dc] of directions) {
    const nr = pos.r + dr;
    const nc = pos.c + dc;
    if (!isValidPos(nr, nc)) continue;
    if (board[nr][nc] === null) {
      stepSet.add(key(nr, nc));
    } else if (board[nr][nc] !== piece) {
      hasEnemy = true;
    }
  }
  if (hasEnemy) {
    tryJumpChain(pos.r, pos.c);
  }
  const out = /* @__PURE__ */ new Set([...stepSet, ...jumpSet]);
  return Array.from(out).map((k) => {
    const [r, c] = k.split(",").map(Number);
    return { r, c };
  });
}

// plugins/games-checkers/src/ai.ts
function calculateAiMove(board) {
  const allBluePieces = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] === "blue") {
        allBluePieces.push({ r, c });
      }
    }
  }
  let bestMove = null;
  let maxScore = -9999;
  for (const piece of allBluePieces) {
    const moves = getValidMoves(board, piece);
    for (const move of moves) {
      let score = 0;
      score += (move.r - piece.r) * 10;
      const dist = Math.abs(piece.r - move.r) + Math.abs(piece.c - move.c);
      if (dist > 2) score += 50;
      score += Math.random() * 5;
      if (score > maxScore) {
        maxScore = score;
        bestMove = { from: piece, to: move };
      }
    }
  }
  return bestMove;
}

// plugins/games-checkers/src/CheckerGame.tsx
function CheckerGame({ t }) {
  const [history, setHistory] = useState([initBoard()]);
  const [board, setBoard] = useState(initBoard());
  const [turn, setTurn] = useState("red");
  const [selectedPos, setSelectedPos] = useState(null);
  const [validMoves, setValidMoves] = useState([]);
  const [winner, setWinner] = useState(null);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const handleMove = (from, to) => {
    const newBoard = board.map((row) => [...row]);
    newBoard[to.r][to.c] = newBoard[from.r][from.c];
    newBoard[from.r][from.c] = null;
    setHistory((prev) => [...prev, newBoard]);
    const winResult = checkWin(newBoard);
    if (winResult) setWinner(winResult);
    setBoard(newBoard);
    setTurn(turn === "red" ? "blue" : "red");
    setSelectedPos(null);
    setValidMoves([]);
  };
  const handleUndo = () => {
    if (history.length <= 1 || isAiThinking) return;
    const targetIndex = Math.max(0, history.length - 2);
    const previousBoard = history[targetIndex];
    setHistory(history.slice(0, targetIndex + 1));
    setBoard(previousBoard);
    setTurn("red");
    setWinner(null);
    setSelectedPos(null);
    setValidMoves([]);
  };
  useEffect(() => {
    if (turn === "blue" && !winner) {
      setIsAiThinking(true);
      const timer = setTimeout(() => {
        const move = calculateAiMove(board);
        if (move) handleMove(move.from, move.to);
        setIsAiThinking(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [turn, winner, board]);
  const handleCellClick = (r, c) => {
    if (winner || isAiThinking || turn !== "red") return;
    const piece = board[r][c];
    if (selectedPos?.r === r && selectedPos?.c === c) {
      setSelectedPos(null);
      setValidMoves([]);
      return;
    }
    if (piece === "red") {
      setSelectedPos({ r, c });
      setValidMoves(getValidMoves(board, { r, c }));
      return;
    }
    const isValidTarget = validMoves.some((m) => m.r === r && m.c === c);
    if (selectedPos && isValidTarget) {
      handleMove(selectedPos, { r, c });
    }
  };
  const handleRestart = () => {
    const newBoard = initBoard();
    setHistory([newBoard]);
    setBoard(newBoard);
    setTurn("red");
    setWinner(null);
    setSelectedPos(null);
    setValidMoves([]);
    setIsAiThinking(false);
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", padding: "20px", fontFamily: "sans-serif" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: "15px", fontSize: "18px", fontWeight: "bold" } }, winner ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: winner === "red" ? "#dc3545" : "#007bff" } }, "\u{1F3C6} ", winner === "red" ? t("checker.win.red") : t("checker.win.blue")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: turn === "red" ? "#dc3545" : "#007bff" } }, isAiThinking ? `\u{1F916} ${t("checker.status.thinking")}` : `${t("checker.turn." + turn)}`)), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: {
    display: "inline-block",
    border: "5px solid #8d6e63",
    padding: "10px",
    backgroundColor: "#fff3e0",
    borderRadius: "8px"
  } }, board.map((row, r) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: r, style: { display: "flex", justifyContent: "center" } }, row.map((cell, c) => {
    if (!isValidPos(r, c)) {
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: `${r}-${c}`, style: { width: "44px", height: "44px" } });
    }
    const isSelected = selectedPos?.r === r && selectedPos?.c === c;
    const isValidTarget = validMoves.some((m) => m.r === r && m.c === c);
    let bg = "#e0e0e0";
    if (isValidTarget) bg = "#a5d6a7";
    if (isSelected) bg = "#fff59d";
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: `${r}-${c}`,
        style: {
          width: "40px",
          height: "40px",
          margin: "2px",
          backgroundColor: bg,
          border: "1px solid #ccc",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: isValidTarget ? "pointer" : "default",
          transition: "all 0.2s"
        },
        onClick: () => handleCellClick(r, c)
      },
      cell && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: {
        width: "30px",
        height: "30px",
        borderRadius: "50%",
        backgroundColor: cell === "blue" ? "#1976d2" : "#d32f2f",
        boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
        opacity: isAiThinking && cell === "blue" ? 0.6 : 1
      } })
    );
  })))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: "30px", display: "flex", gap: "10px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { onClick: handleRestart, style: { padding: "8px 16px", cursor: "pointer" } }, "\u{1F504} ", t("checker.button.restart")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      onClick: handleUndo,
      disabled: history.length <= 1 || isAiThinking,
      style: {
        padding: "8px 16px",
        cursor: history.length <= 1 || isAiThinking ? "not-allowed" : "pointer",
        backgroundColor: history.length <= 1 ? "#eee" : "#fff",
        border: "1px solid #ccc"
      }
    },
    "\u21A9\uFE0F ",
    t("checker.button.undo")
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      disabled: true,
      style: {
        padding: "8px 16px",
        cursor: "not-allowed",
        backgroundColor: "#eee",
        border: "1px solid #ccc",
        color: "#999"
      }
    },
    "\u{1F916} AI"
  )));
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

// plugins/games-checkers/src/i18n.ts
var messages = {
  "zh-CN": {
    "checkers.title": "\u6CE2\u5B50\u68CB",
    "checkers.desc": "\u4E0E\u672C\u5730 AI \u5BF9\u5F08\u7684\u8DF3\u68CB\u6E38\u620F",
    "checker.title": "\u6CE2\u5B50\u68CB",
    "checker.win.red": "\u7EA2\u65B9\u83B7\u80DC",
    "checker.win.blue": "\u84DD\u65B9\u83B7\u80DC",
    "checker.status.thinking": "AI \u601D\u8003\u4E2D\u2026",
    "checker.turn.red": "\u8F6E\u5230\u7EA2\u65B9",
    "checker.turn.blue": "\u8F6E\u5230\u84DD\u65B9",
    "checker.button.restart": "\u91CD\u65B0\u5F00\u59CB",
    "checker.button.undo": "\u6094\u68CB"
  },
  "zh-TW": {
    "checkers.title": "\u6CE2\u5B50\u68CB",
    "checkers.desc": "\u8207\u672C\u5730 AI \u5C0D\u5F08\u7684\u8DF3\u68CB\u904A\u6232",
    "checker.title": "\u6CE2\u5B50\u68CB",
    "checker.win.red": "\u7D05\u65B9\u7372\u52DD",
    "checker.win.blue": "\u85CD\u65B9\u7372\u52DD",
    "checker.status.thinking": "AI \u601D\u8003\u4E2D\u2026",
    "checker.turn.red": "\u8F2A\u5230\u7D05\u65B9",
    "checker.turn.blue": "\u8F2A\u5230\u85CD\u65B9",
    "checker.button.restart": "\u91CD\u65B0\u958B\u59CB",
    "checker.button.undo": "\u6094\u68CB"
  },
  en: {
    "checkers.title": "Chinese Checkers",
    "checkers.desc": "A checkers game against a local AI",
    "checker.title": "Chinese Checkers",
    "checker.win.red": "Red wins",
    "checker.win.blue": "Blue wins",
    "checker.status.thinking": "AI is thinking\u2026",
    "checker.turn.red": "Red's turn",
    "checker.turn.blue": "Blue's turn",
    "checker.button.restart": "Restart",
    "checker.button.undo": "Undo"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/games-checkers/src/index.tsx
var cleanup;
var plugin = {
  id: manifest_default.id,
  version: manifest_default.version,
  activate(ctx) {
    const gamesApi = ctx.getApi("games-core");
    if (!gamesApi) throw new Error("games-checkers requires the platform games API");
    const t = createT(ctx);
    const title = t("checkers.title");
    gamesApi.registerGame({
      id: "checkers",
      title,
      route: "/games/checkers",
      icon: "\u{1F535}",
      description: t("checkers.desc")
    });
    ctx.registerRoute({
      path: "/games/checkers",
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(CheckerGame, { t: createT(routeCtx) })
    });
    cleanup = () => gamesApi.unregisterGame("checkers");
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
