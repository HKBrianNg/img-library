// plugins/games-tictactoe/manifest.json
var manifest_default = {
  id: "games-tictactoe",
  name: "TicTacToe",
  nameI18n: {
    "zh-CN": "\u4E95\u5B57\u68CB",
    "zh-TW": "\u4E95\u5B57\u68CB",
    en: "Tic Tac Toe"
  },
  version: "1.0.0",
  entitlement: "games",
  publisher: "OpenEDU Labs",
  description: "\u4E95\u5B57\u68CB\u63D2\u4EF6\uFF1A\u652F\u6301\u5BF9\u6218 AI \u548C\u53CC\u4EBA\u672C\u5730\u5BF9\u5C40\u3002",
  descriptionI18n: {
    "zh-CN": "\u4E95\u5B57\u68CB\u63D2\u4EF6\uFF1A\u652F\u6301\u5BF9\u6218 AI \u548C\u53CC\u4EBA\u672C\u5730\u5BF9\u5C40\u3002",
    "zh-TW": "\u4E95\u5B57\u68CB\u5916\u639B\uFF1A\u652F\u63F4\u5C0D\u6230 AI \u548C\u96D9\u4EBA\u672C\u6A5F\u5C0D\u5C40\u3002",
    en: "Play Tic Tac Toe against AI or a local player."
  },
  icon: "\u274C",
  downloads: 12800,
  rating: 4.7,
  ratingCount: 83,
  publishedAt: "2026-01-01",
  lastUpdated: "2026-12-08",
  categories: ["games", "puzzle"],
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

// plugins/games-tictactoe/src/i18n.ts
var messages = {
  "zh-CN": {
    "tictactoe.title": "\u4E95\u5B57\u68CB",
    "tictactoe.desc": "\u5BF9\u6218 AI \u6216\u53CC\u4EBA\u672C\u5730\u5BF9\u5C40",
    "tictactoe.vsAI": "\u5BF9\u6218 AI",
    "tictactoe.local": "\u53CC\u4EBA\u672C\u5730",
    "tictactoe.you": "\u4F60",
    "tictactoe.ai": "AI",
    "tictactoe.draw": "\u5E73\u5C40",
    "tictactoe.youWin": "\u4F60\u8D62\u4E86",
    "tictactoe.aiWins": "AI \u8D62\u4E86",
    "tictactoe.wins": "\u83B7\u80DC",
    "tictactoe.yourTurn": "\u8F6E\u5230\u4F60",
    "tictactoe.aiThinking": "AI \u601D\u8003\u4E2D\u2026",
    "tictactoe.turn": "\u7684\u56DE\u5408",
    "tictactoe.newGame": "\u65B0\u6E38\u620F",
    "tictactoe.resetScores": "\u91CD\u7F6E\u6BD4\u5206"
  },
  "zh-TW": {
    "tictactoe.title": "\u4E95\u5B57\u68CB",
    "tictactoe.desc": "\u5C0D\u6230 AI \u6216\u96D9\u4EBA\u672C\u6A5F\u5C0D\u5C40",
    "tictactoe.vsAI": "\u5C0D\u6230 AI",
    "tictactoe.local": "\u96D9\u4EBA\u672C\u6A5F",
    "tictactoe.you": "\u4F60",
    "tictactoe.ai": "AI",
    "tictactoe.draw": "\u5E73\u624B",
    "tictactoe.youWin": "\u4F60\u8D0F\u4E86\uFF01",
    "tictactoe.aiWins": "AI \u8D0F\u4E86\uFF01",
    "tictactoe.wins": "\u7372\u52DD\uFF01",
    "tictactoe.yourTurn": "\u4F60\u7684\u56DE\u5408",
    "tictactoe.aiThinking": "AI \u601D\u8003\u4E2D\u2026",
    "tictactoe.turn": "\u7684\u56DE\u5408",
    "tictactoe.newGame": "\u65B0\u904A\u6232",
    "tictactoe.resetScores": "\u91CD\u8A2D\u6BD4\u5206"
  },
  en: {
    "tictactoe.title": "Tic Tac Toe",
    "tictactoe.desc": "Play against AI or a local player",
    "tictactoe.vsAI": "VS AI",
    "tictactoe.local": "Local 2P",
    "tictactoe.you": "You",
    "tictactoe.ai": "AI",
    "tictactoe.draw": "Draw",
    "tictactoe.youWin": "You win!",
    "tictactoe.aiWins": "AI wins!",
    "tictactoe.wins": " wins!",
    "tictactoe.yourTurn": "Your turn",
    "tictactoe.aiThinking": "AI thinking\u2026",
    "tictactoe.turn": "'s turn",
    "tictactoe.newGame": "New Game",
    "tictactoe.resetScores": "Reset Scores"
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

// plugins/games-tictactoe/src/TicTacToe.tsx
var WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];
function checkWinner(cells) {
  for (const [a, b, c] of WIN_LINES) {
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return cells[a];
    }
  }
  if (cells.every((cell) => cell !== null)) return "draw";
  return null;
}
function minimax(cells, depth, isMaximizing) {
  const result = checkWinner(cells);
  if (result === "O") return 10 - depth;
  if (result === "X") return depth - 10;
  if (result === "draw") return 0;
  if (isMaximizing) {
    let best2 = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!cells[i]) {
        cells[i] = "O";
        best2 = Math.max(best2, minimax(cells, depth + 1, false));
        cells[i] = null;
      }
    }
    return best2;
  }
  let best = Infinity;
  for (let i = 0; i < 9; i++) {
    if (!cells[i]) {
      cells[i] = "X";
      best = Math.min(best, minimax(cells, depth + 1, true));
      cells[i] = null;
    }
  }
  return best;
}
function getBestMove(cells) {
  let bestScore = -Infinity;
  let bestMove = -1;
  for (let i = 0; i < 9; i++) {
    if (!cells[i]) {
      cells[i] = "O";
      const score = minimax(cells, 0, false);
      cells[i] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  return bestMove;
}
function TicTacToe({ t }) {
  const cellSize = 90;
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0, draw: 0 });
  const [gameMode, setGameMode] = useState("ai");
  const makeMove = useCallback(
    (index) => {
      if (board[index] || winner) return;
      const newBoard = [...board];
      newBoard[index] = currentPlayer;
      setBoard(newBoard);
      const result = checkWinner(newBoard);
      if (result) {
        setWinner(result);
        setScores((prev) => {
          const key = result === "draw" ? "draw" : result;
          return { ...prev, [key]: prev[key] + 1 };
        });
      } else {
        setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
      }
    },
    [board, currentPlayer, winner]
  );
  useEffect(() => {
    if (gameMode !== "ai" || currentPlayer !== "O" || winner) return;
    const timer = setTimeout(() => {
      const move = getBestMove([...board]);
      if (move !== -1) makeMove(move);
    }, 300);
    return () => clearTimeout(timer);
  }, [currentPlayer, winner, gameMode, board, makeMove]);
  const handleClick = (index) => {
    if (gameMode === "ai" && currentPlayer === "O") return;
    makeMove(index);
  };
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
  };
  const resetAll = () => {
    resetGame();
    setScores({ X: 0, O: 0, draw: 0 });
  };
  const switchMode = (mode) => {
    setGameMode(mode);
    resetAll();
  };
  const statusText = (() => {
    if (winner === "draw") return t("tictactoe.draw");
    if (winner) {
      if (gameMode === "ai") {
        return winner === "X" ? t("tictactoe.youWin") : t("tictactoe.aiWins");
      }
      return `${winner} ${t("tictactoe.wins")}`;
    }
    if (gameMode === "ai") {
      return currentPlayer === "X" ? t("tictactoe.yourTurn") : t("tictactoe.aiThinking");
    }
    return `${currentPlayer} ${t("tictactoe.turn")}`;
  })();
  const statusColor = winner === "draw" ? "#facc15" : winner ? "#4ade80" : "#60a5fa";
  const buttonStyle = (active) => ({
    padding: "6px 16px",
    background: active ? "#2563eb" : "#6b7280",
    color: "white",
    border: "none",
    borderRadius: 8,
    fontWeight: 700,
    fontSize: 13,
    cursor: "pointer"
  });
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        padding: 16,
        background: "#f3f4f6",
        borderRadius: 12
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { onClick: () => switchMode("ai"), style: buttonStyle(gameMode === "ai") }, t("tictactoe.vsAI")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { onClick: () => switchMode("local"), style: buttonStyle(gameMode === "local") }, t("tictactoe.local"))),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          display: "flex",
          gap: 16,
          background: "#1f2937",
          padding: "10px 20px",
          borderRadius: 12,
          color: "white",
          fontSize: 14,
          fontWeight: 600
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, gameMode === "ai" ? t("tictactoe.you") : "X", ":", " ", /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#60a5fa" } }, scores.X)),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#6b7280" } }, "|"),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("tictactoe.draw"), ": ", /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#facc15" } }, scores.draw)),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#6b7280" } }, "|"),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, gameMode === "ai" ? t("tictactoe.ai") : "O", ":", " ", /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#f87171" } }, scores.O))
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: statusColor, fontSize: 18, fontWeight: 700 } }, statusText),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: `repeat(3, ${cellSize}px)`,
          gap: 6,
          background: "#1f2937",
          padding: 6,
          borderRadius: 12
        }
      },
      board.map((cell, index) => {
        const canClick = !cell && !winner && !(gameMode === "ai" && currentPlayer === "O");
        return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            key: index,
            role: "button",
            tabIndex: canClick ? 0 : -1,
            onClick: () => handleClick(index),
            onKeyDown: (event) => {
              if (canClick && (event.key === "Enter" || event.key === " ")) handleClick(index);
            },
            style: {
              width: cellSize,
              height: cellSize,
              background: "#111827",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
              color: cell === "X" ? "#60a5fa" : "#f87171",
              cursor: canClick ? "pointer" : "default",
              userSelect: "none"
            }
          },
          cell
        );
      })
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        onClick: resetGame,
        style: {
          padding: "10px 24px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 8,
          fontWeight: 700,
          cursor: "pointer"
        }
      },
      t("tictactoe.newGame")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        onClick: resetAll,
        style: {
          padding: "10px 24px",
          background: "#6b7280",
          color: "white",
          border: "none",
          borderRadius: 8,
          fontWeight: 700,
          cursor: "pointer"
        }
      },
      t("tictactoe.resetScores")
    ))
  );
}

// plugins/games-tictactoe/src/index.tsx
var cleanup;
var plugin = {
  id: manifest_default.id,
  version: manifest_default.version,
  activate(ctx) {
    const gamesApi = ctx.getApi("games-core");
    if (!gamesApi) throw new Error("games-tictactoe requires the platform games API");
    const t = createT(ctx);
    const title = t("tictactoe.title");
    gamesApi.registerGame({
      id: "tictactoe",
      title,
      route: "/games/tictactoe",
      icon: "\u274C",
      description: t("tictactoe.desc")
    });
    ctx.registerRoute({
      path: "/games/tictactoe",
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(TicTacToe, { t: createT(routeCtx) })
    });
    cleanup = () => gamesApi.unregisterGame("tictactoe");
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
