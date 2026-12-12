// plugins/games-xiangqi/manifest.json
var manifest_default = {
  id: "games-xiangqi",
  name: "Xiangqi",
  nameI18n: {
    "zh-CN": "\u4E2D\u56FD\u8C61\u68CB",
    "zh-TW": "\u4E2D\u570B\u8C61\u68CB",
    en: "Chinese Chess"
  },
  version: "1.0.0",
  entitlement: "games",
  publisher: "OpenEDU Labs",
  description: "\u4E2D\u56FD\u8C61\u68CB\u63D2\u4EF6\uFF1A\u7ECF\u5178\u68CB\u7C7B\u5BF9\u6218\uFF0C\u652F\u6301\u4EBA\u673A\u6A21\u5F0F\u548C\u6094\u68CB\u3002",
  descriptionI18n: {
    "zh-CN": "\u4E2D\u56FD\u8C61\u68CB\u63D2\u4EF6\uFF1A\u7ECF\u5178\u68CB\u7C7B\u5BF9\u6218\uFF0C\u652F\u6301\u4EBA\u673A\u6A21\u5F0F\u548C\u6094\u68CB\u3002",
    "zh-TW": "\u4E2D\u570B\u8C61\u68CB\u5916\u639B\uFF1A\u7D93\u5178\u68CB\u985E\u5C0D\u6230\uFF0C\u652F\u63F4\u4EBA\u6A5F\u6A21\u5F0F\u548C\u6094\u68CB\u3002",
    en: "Classic Chinese chess with AI opponent and undo support."
  },
  icon: "\u265E",
  downloads: 9100,
  rating: 4.8,
  ratingCount: 67,
  publishedAt: "2026-02-10",
  lastUpdated: "2026-12-09",
  categories: ["games", "strategy"],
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

// plugins/games-xiangqi/src/i18n.ts
var messages = {
  "zh-CN": {
    "xiangqi.title": "\u4E2D\u56FD\u8C61\u68CB",
    "xiangqi.desc": "\u7ECF\u5178\u4E2D\u56FD\u4F20\u7EDF\u68CB\u7C7B\uFF0C\u7EA2\u9ED1\u53CC\u65B9\u5BF9\u5F08\uFF0C\u5C06\u6B7B\u5BF9\u65B9\u5C06\u5E05\u83B7\u5F97\u80DC\u5229\u3002",
    "xiangqi.description": "\u7ECF\u5178\u4E2D\u56FD\u4F20\u7EDF\u68CB\u7C7B\uFF0C\u7EA2\u9ED1\u53CC\u65B9\u5BF9\u5F08\uFF0C\u5C06\u6B7B\u5BF9\u65B9\u5C06\u5E05\u83B7\u5F97\u80DC\u5229\u3002",
    "xiangqi.tags.chess": "\u68CB\u7C7B",
    "xiangqi.tags.strategy": "\u7B56\u7565",
    "xiangqi.tags.pvp": "\u5BF9\u6218",
    "xiangqi.status.redTurn": "\u7EA2\u65B9\u8D70\u68CB",
    "xiangqi.status.blackTurn": "\u9ED1\u65B9\u8D70\u68CB",
    "xiangqi.status.redWin": "\u7EA2\u65B9\u80DC\uFF01",
    "xiangqi.status.blackWin": "\u9ED1\u65B9\u80DC\uFF01",
    "xiangqi.status.redWinStalemate": "\u7EA2\u65B9\u80DC\uFF08\u9ED1\u65B9\u6B20\u884C\uFF09",
    "xiangqi.status.blackWinStalemate": "\u9ED1\u65B9\u80DC\uFF08\u7EA2\u65B9\u6B20\u884C\uFF09",
    "xiangqi.board.chuHe": "\u695A \u6CB3",
    "xiangqi.board.hanJie": "\u6C49 \u754C",
    "xiangqi.btn.newGame": "\u91CD\u65B0\u5F00\u59CB",
    "xiangqi.btn.undo": "\u6094\u68CB",
    "xiangqi.btn.aiToggle": "\u4EBA\u673A\u5BF9\u6218\uFF1A",
    "xiangqi.btn.aiOn": "\u5F00",
    "xiangqi.btn.aiOff": "\u5173",
    "xiangqi.btn.exitLobby": "\u8FD4\u56DE\u5927\u5385"
  },
  "zh-TW": {
    "xiangqi.title": "\u4E2D\u570B\u8C61\u68CB",
    "xiangqi.desc": "\u7D93\u5178\u4E2D\u570B\u50B3\u7D71\u68CB\u985E\uFF0C\u7D05\u9ED1\u96D9\u65B9\u5C0D\u5F08\uFF0C\u5C07\u6B7B\u5C0D\u65B9\u5C07\u5E25\u7372\u5F97\u52DD\u5229\u3002",
    "xiangqi.description": "\u7D93\u5178\u4E2D\u570B\u50B3\u7D71\u68CB\u985E\uFF0C\u7D05\u9ED1\u96D9\u65B9\u5C0D\u5F08\uFF0C\u5C07\u6B7B\u5C0D\u65B9\u5C07\u5E25\u7372\u5F97\u52DD\u5229\u3002",
    "xiangqi.tags.chess": "\u68CB\u985E",
    "xiangqi.tags.strategy": "\u7B56\u7565",
    "xiangqi.tags.pvp": "\u5C0D\u6230",
    "xiangqi.status.redTurn": "\u7D05\u65B9\u8D70\u68CB",
    "xiangqi.status.blackTurn": "\u9ED1\u65B9\u8D70\u68CB",
    "xiangqi.status.redWin": "\u7D05\u65B9\u52DD\uFF01",
    "xiangqi.status.blackWin": "\u9ED1\u65B9\u52DD\uFF01",
    "xiangqi.status.redWinStalemate": "\u7D05\u65B9\u52DD\uFF08\u9ED1\u65B9\u6B20\u884C\uFF09",
    "xiangqi.status.blackWinStalemate": "\u9ED1\u65B9\u52DD\uFF08\u7D05\u65B9\u6B20\u884C\uFF09",
    "xiangqi.board.chuHe": "\u695A \u6CB3",
    "xiangqi.board.hanJie": "\u6F22 \u754C",
    "xiangqi.btn.newGame": "\u91CD\u65B0\u958B\u59CB",
    "xiangqi.btn.undo": "\u6094\u68CB",
    "xiangqi.btn.aiToggle": "\u4EBA\u6A5F\u5C0D\u6230\uFF1A",
    "xiangqi.btn.aiOn": "\u958B",
    "xiangqi.btn.aiOff": "\u95DC",
    "xiangqi.btn.exitLobby": "\u8FD4\u56DE\u5927\u5EF3"
  },
  en: {
    "xiangqi.title": "Chinese Chess",
    "xiangqi.desc": "A classic Chinese board game. Checkmate the opposing general to win.",
    "xiangqi.description": "A classic Chinese board game. Checkmate the opposing general to win.",
    "xiangqi.tags.chess": "Chess",
    "xiangqi.tags.strategy": "Strategy",
    "xiangqi.tags.pvp": "PvP",
    "xiangqi.status.redTurn": "Red's turn",
    "xiangqi.status.blackTurn": "Black's turn",
    "xiangqi.status.redWin": "Red wins!",
    "xiangqi.status.blackWin": "Black wins!",
    "xiangqi.status.redWinStalemate": "Red wins (Black stalemated)",
    "xiangqi.status.blackWinStalemate": "Black wins (Red stalemated)",
    "xiangqi.board.chuHe": "Chu River",
    "xiangqi.board.hanJie": "Han Boundary",
    "xiangqi.btn.newGame": "New Game",
    "xiangqi.btn.undo": "Undo Move",
    "xiangqi.btn.aiToggle": "AI Opponent:",
    "xiangqi.btn.aiOn": "ON",
    "xiangqi.btn.aiOff": "OFF",
    "xiangqi.btn.exitLobby": "Back to Games"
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

// plugins/games-xiangqi/src/board.ts
var CN = {
  K: ["\u5E05", "\u5C06"],
  A: ["\u4ED5", "\u58EB"],
  B: ["\u76F8", "\u8C61"],
  N: ["\u9A6C", "\u9A6C"],
  R: ["\u8F66", "\u8F66"],
  C: ["\u70AE", "\u70AE"],
  P: ["\u5175", "\u5352"]
};
var VAL = {
  K: 1e4,
  R: 600,
  N: 270,
  C: 300,
  B: 120,
  A: 120,
  P: 60
};
function initBoard() {
  const b = Array.from({ length: 10 }, () => Array(9).fill(null));
  const put = (r, c, s, t) => {
    b[r][c] = { side: s, type: t };
  };
  put(0, 0, "b", "R");
  put(0, 1, "b", "N");
  put(0, 2, "b", "B");
  put(0, 3, "b", "A");
  put(0, 4, "b", "K");
  put(0, 5, "b", "A");
  put(0, 6, "b", "B");
  put(0, 7, "b", "N");
  put(0, 8, "b", "R");
  put(2, 1, "b", "C");
  put(2, 7, "b", "C");
  put(3, 0, "b", "P");
  put(3, 2, "b", "P");
  put(3, 4, "b", "P");
  put(3, 6, "b", "P");
  put(3, 8, "b", "P");
  put(9, 0, "r", "R");
  put(9, 1, "r", "N");
  put(9, 2, "r", "B");
  put(9, 3, "r", "A");
  put(9, 4, "r", "K");
  put(9, 5, "r", "A");
  put(9, 6, "r", "B");
  put(9, 7, "r", "N");
  put(9, 8, "r", "R");
  put(7, 1, "r", "C");
  put(7, 7, "r", "C");
  put(6, 0, "r", "P");
  put(6, 2, "r", "P");
  put(6, 4, "r", "P");
  put(6, 6, "r", "P");
  put(6, 8, "r", "P");
  return b;
}
function inPalace(side, r, c) {
  if (c < 3 || c > 5) return false;
  return side === "r" ? r >= 7 : r <= 2;
}
function genPos(bd, side) {
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 9; c++) {
      const p = bd[r][c];
      if (p && p.side === side && p.type === "K") return [r, c];
    }
  }
  return null;
}
function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
function mark(ctx, M, S, r, c) {
  const x = M + c * S;
  const y = M + r * S;
  const d = S * 0.12;
  const g = S * 0.06;
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sy]) => {
    const px = x + sx * g;
    const py = y + sy * g;
    ctx.beginPath();
    ctx.moveTo(px + sx * d, py);
    ctx.lineTo(px, py);
    ctx.lineTo(px, py + sy * d);
    ctx.stroke();
  });
}

// plugins/games-xiangqi/src/rules.ts
function pseudo(bd, r, c) {
  const p = bd[r][c];
  if (!p) return [];
  const mv = [];
  const own = p.side;
  const add = (nr, nc) => {
    const q = bd[nr][nc];
    if (!q || q.side !== own) mv.push([nr, nc]);
  };
  switch (p.type) {
    case "K":
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 10 && nc >= 0 && nc < 9 && inPalace(own, nr, nc)) add(nr, nc);
      });
      {
        const gr = own === "r" ? 0 : 9;
        let clear = true;
        for (let i = Math.min(r, gr) + 1; i < Math.max(r, gr); i++) if (bd[i][c]) clear = false;
        if (clear && r !== gr) {
          const g = bd[gr][c];
          if (g && g.type === "K" && g.side !== own) mv.push([gr, c]);
        }
      }
      break;
    case "A":
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([dr, dc]) => {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 10 && nc >= 0 && nc < 9 && inPalace(own, nr, nc)) add(nr, nc);
      });
      break;
    case "B": {
      const river = own === "r" ? 5 : 4;
      [[2, 2], [2, -2], [-2, 2], [-2, -2]].forEach(([dr, dc]) => {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr > 9 || nc < 0 || nc > 8) return;
        if (own === "r" && nr < river) return;
        if (own === "b" && nr > river) return;
        if (!bd[r + dr / 2][c + dc / 2]) add(nr, nc);
      });
      break;
    }
    case "N": {
      const legs = [[-1, 0], [-1, 0], [1, 0], [1, 0], [0, -1], [0, -1], [0, 1], [0, 1]];
      const dirs = [[-2, -1], [-2, 1], [2, -1], [2, 1], [-1, -2], [1, -2], [-1, 2], [1, 2]];
      dirs.forEach(([dr, dc], i) => {
        const nr = r + dr, nc = c + dc;
        const [lr, lc] = legs[i];
        if (nr < 0 || nr > 9 || nc < 0 || nc > 8) return;
        if (bd[r + lr][c + lc]) return;
        add(nr, nc);
      });
      break;
    }
    case "R": {
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 10 && nc >= 0 && nc < 9) {
          if (!bd[nr][nc]) {
            mv.push([nr, nc]);
          } else {
            if (bd[nr][nc].side !== own) mv.push([nr, nc]);
            break;
          }
          nr += dr;
          nc += dc;
        }
      });
      break;
    }
    case "C": {
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
        let nr = r + dr, nc = c + dc, jumped = false;
        while (nr >= 0 && nr < 10 && nc >= 0 && nc < 9) {
          if (!jumped) {
            if (!bd[nr][nc]) mv.push([nr, nc]);
            else jumped = true;
          } else if (bd[nr][nc]) {
            if (bd[nr][nc].side !== own) mv.push([nr, nc]);
            break;
          }
          nr += dr;
          nc += dc;
        }
      });
      break;
    }
    case "P": {
      const fwd = own === "r" ? -1 : 1;
      if (r + fwd >= 0 && r + fwd < 10) add(r + fwd, c);
      const crossed = own === "r" ? r <= 4 : r >= 5;
      if (crossed) {
        if (c > 0) add(r, c - 1);
        if (c < 8) add(r, c + 1);
      }
      break;
    }
  }
  return mv;
}
function inCheck(bd, side) {
  const gp = genPos(bd, side);
  if (!gp) return false;
  const foe = side === "r" ? "b" : "r";
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 9; c++) {
      const p = bd[r][c];
      if (p && p.side === foe) {
        const moves = pseudo(bd, r, c);
        if (moves.some(([nr, nc]) => nr === gp[0] && nc === gp[1])) return true;
      }
    }
  }
  return false;
}
function legalMoves(bd, side) {
  const out = [];
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 9; c++) {
      const p = bd[r][c];
      if (!p || p.side !== side) continue;
      for (const [nr, nc] of pseudo(bd, r, c)) {
        const cap = bd[nr][nc];
        bd[nr][nc] = p;
        bd[r][c] = null;
        if (!inCheck(bd, side)) {
          out.push({ fr: r, fc: c, tr: nr, tc: nc, cap });
        }
        bd[r][c] = p;
        bd[nr][nc] = cap;
      }
    }
  }
  return out;
}

// plugins/games-xiangqi/src/ai.ts
var SIDE_RED = "r";
var SIDE_BLACK = "b";
var SEARCH_DEPTH = 3;
function cloneBoard(board) {
  return board.map((row) => [...row]);
}
function applyMove(board, mv) {
  const captured = board[mv.tr][mv.tc];
  board[mv.tr][mv.tc] = board[mv.fr][mv.fc];
  board[mv.fr][mv.fc] = null;
  return captured;
}
function undoMove(board, mv, captured) {
  board[mv.fr][mv.fc] = board[mv.tr][mv.tc];
  board[mv.tr][mv.tc] = captured;
}
function getDynamicValue(piece, row, board) {
  let base = VAL[piece.type];
  const totalPieces = board.flat().filter((x) => x !== null).length;
  const isEndGame = totalPieces <= 12;
  if (piece.type === "P") {
    const crossRiver = piece.side === SIDE_RED ? row <= 4 : row >= 5;
    if (crossRiver) base += 60;
  }
  if (isEndGame) {
    if (piece.type === "C") base *= 0.75;
    if (piece.type === "N") base *= 1.25;
  }
  return base;
}
function getPositionScore(piece, row, col) {
  let score = 0;
  if (col === 4) score += 12;
  if (piece.type === "R") {
    if (col === 3 || col === 5) score += 15;
  }
  if (piece.type === "N") {
    if (row >= 2 && row <= 7 && col >= 2 && col <= 6) score += 18;
    if (row <= 1 || row >= 8 || col <= 1 || col >= 7) score -= 12;
  }
  if (piece.type === "P") {
    if (piece.side === SIDE_RED && row <= 2) score += 20;
    if (piece.side === SIDE_BLACK && row >= 7) score += 20;
  }
  return score;
}
function evaluate(board) {
  let score = 0;
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 9; c++) {
      const p = board[r][c];
      if (!p) continue;
      const val = getDynamicValue(p, r, board) + getPositionScore(p, r, c);
      score += p.side === SIDE_BLACK ? val : -val;
    }
  }
  return score;
}
function orderMoves(board, moves) {
  return moves.sort((a, b) => {
    const aCap = board[a.tr][a.tc] ? VAL[board[a.tr][a.tc].type] : 0;
    const bCap = board[b.tr][b.tc] ? VAL[board[b.tr][b.tc].type] : 0;
    return bCap - aCap;
  });
}
function minimax(board, depth, alpha, beta, maximizing, side) {
  if (depth === 0) {
    return evaluate(board);
  }
  const moves = legalMoves(board, side);
  if (moves.length === 0) {
    return maximizing ? -1e5 + (SEARCH_DEPTH - depth) : 1e5 - (SEARCH_DEPTH - depth);
  }
  const orderedMoves = orderMoves(board, moves);
  const nextSide = side === SIDE_BLACK ? SIDE_RED : SIDE_BLACK;
  if (maximizing) {
    let maxEval = -Infinity;
    for (const mv of orderedMoves) {
      const captured = applyMove(board, mv);
      const evalScore = minimax(board, depth - 1, alpha, beta, false, nextSide);
      undoMove(board, mv, captured);
      maxEval = Math.max(maxEval, evalScore);
      alpha = Math.max(alpha, evalScore);
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const mv of orderedMoves) {
      const captured = applyMove(board, mv);
      const evalScore = minimax(board, depth - 1, alpha, beta, true, nextSide);
      undoMove(board, mv, captured);
      minEval = Math.min(minEval, evalScore);
      beta = Math.min(beta, evalScore);
      if (beta <= alpha) break;
    }
    return minEval;
  }
}
function selectAiMove(board) {
  const moves = legalMoves(board, SIDE_BLACK);
  if (!moves.length) return null;
  const orderedMoves = orderMoves(board, moves);
  let bestMove = null;
  let bestScore = -Infinity;
  for (const mv of orderedMoves) {
    const simBoard = cloneBoard(board);
    applyMove(simBoard, mv);
    const score = minimax(simBoard, SEARCH_DEPTH - 1, -Infinity, Infinity, false, SIDE_RED);
    const finalScore = score + Math.random() * 2;
    if (finalScore > bestScore) {
      bestScore = finalScore;
      bestMove = mv;
    }
  }
  return bestMove;
}

// plugins/games-xiangqi/src/XiangqiGame.tsx
function XiangqiGame({ t }) {
  const m = 24;
  const s = 44;
  const w = m * 2 + s * 8 + 4;
  const h = m * 2 + s * 9 + 4;
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("");
  const [aiLabel, setAiLabel] = useState("");
  const gRef = useRef({
    bd: initBoard(),
    turn: "r",
    sel: null,
    legal: [],
    history: [],
    over: false,
    vsAI: true
  });
  const dragRef = useRef({
    active: false,
    fromR: 0,
    fromC: 0,
    hoverR: null,
    hoverC: null
  });
  const flashFrameRef = useRef(0);
  const animFrameRef = useRef(0);
  const sizeRef = useRef({ M: m, S: s, W: w, H: h });
  useEffect(() => {
    sizeRef.current = { M: m, S: s, W: w, H: h };
  }, [m, s, w, h]);
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const CX = canvas.getContext("2d");
    const g = gRef.current;
    const { M, S, W, H } = sizeRef.current;
    const { bd, sel, legal } = g;
    const drag = dragRef.current;
    CX.clearRect(0, 0, W, H);
    CX.strokeStyle = "#5a3a1a";
    CX.lineWidth = 2;
    CX.strokeRect(M, M, S * 8, S * 9);
    CX.lineWidth = 1;
    for (let r = 0; r < 10; r++) line(CX, M, M + r * S, M + S * 8, M + r * S);
    for (let c = 0; c < 9; c++) {
      if (c === 0 || c === 8) {
        line(CX, M + c * S, M, M + c * S, M + S * 9);
      } else {
        line(CX, M + c * S, M, M + c * S, M + S * 4);
        line(CX, M + c * S, M + S * 5, M + c * S, M + S * 9);
      }
    }
    CX.lineWidth = 1.5;
    line(CX, M + 3 * S, M, M + 5 * S, M + 2 * S);
    line(CX, M + 5 * S, M, M + 3 * S, M + 2 * S);
    line(CX, M + 3 * S, M + 7 * S, M + 5 * S, M + 9 * S);
    line(CX, M + 5 * S, M + 7 * S, M + 3 * S, M + 9 * S);
    CX.lineWidth = 1;
    [[2, 1], [2, 7], [7, 1], [7, 7], [3, 0], [3, 2], [3, 4], [3, 6], [3, 8], [6, 0], [6, 2], [6, 4], [6, 6], [6, 8]].forEach(([r, c]) => mark(CX, M, S, r, c));
    CX.fillStyle = "#5a3a1a";
    CX.font = `bold ${S * 0.5}px KaiTi,serif`;
    CX.textAlign = "center";
    CX.textBaseline = "middle";
    CX.fillText(t("xiangqi.board.chuHe"), M + 2 * S, M + 4.5 * S);
    CX.fillText(t("xiangqi.board.hanJie"), M + 6 * S, M + 4.5 * S);
    if (sel) {
      CX.fillStyle = "rgba(46,125,50,.35)";
      CX.beginPath();
      CX.arc(M + sel[1] * S, M + sel[0] * S, S * 0.46, 0, 7);
      CX.fill();
      legal.forEach(([r, c]) => {
        CX.fillStyle = bd[r][c] ? "rgba(198,40,40,.55)" : "rgba(46,125,50,.5)";
        CX.beginPath();
        CX.arc(M + c * S, M + r * S, S * 0.14, 0, 7);
        CX.fill();
      });
    }
    if (drag.active && drag.hoverR !== null && drag.hoverC !== null) {
      const targetPiece = bd[drag.hoverR][drag.hoverC];
      const fromPiece = bd[drag.fromR][drag.fromC];
      if (targetPiece && fromPiece && targetPiece.side !== fromPiece.side) {
        const flashAlpha = 0.3 + 0.4 * Math.abs(Math.sin(flashFrameRef.current * 0.15));
        CX.fillStyle = `rgba(245, 34, 45, ${flashAlpha})`;
        CX.beginPath();
        CX.arc(M + drag.hoverC * S, M + drag.hoverR * S, S * 0.46, 0, 7);
        CX.fill();
        CX.strokeStyle = "#f5222d";
        CX.lineWidth = 3;
        CX.stroke();
      } else {
        CX.fillStyle = "rgba(46,125,50,.25)";
        CX.beginPath();
        CX.arc(M + drag.hoverC * S, M + drag.hoverR * S, S * 0.46, 0, 7);
        CX.fill();
      }
    }
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 9; c++) {
        const isDraggingFrom = drag.active && drag.fromR === r && drag.fromC === c;
        const p = bd[r][c];
        if (!p) continue;
        const x = M + c * S, y = M + r * S;
        CX.globalAlpha = isDraggingFrom ? 0.3 : 1;
        CX.beginPath();
        CX.arc(x, y, S * 0.42, 0, 7);
        CX.fillStyle = "#fff8e7";
        CX.fill();
        CX.lineWidth = 2;
        CX.strokeStyle = "#5a3a1a";
        CX.stroke();
        CX.beginPath();
        CX.arc(x, y, S * 0.34, 0, 7);
        CX.lineWidth = 1;
        CX.stroke();
        CX.fillStyle = p.side === "r" ? "#c62828" : "#1a1a1a";
        CX.font = `bold ${S * 0.5}px KaiTi,serif`;
        CX.fillText(CN[p.type][p.side === "r" ? 0 : 1], x, y + 1);
        CX.globalAlpha = 1;
      }
    }
  };
  const animate = () => {
    if (dragRef.current.active) {
      flashFrameRef.current++;
      draw();
    }
    animFrameRef.current = requestAnimationFrame(animate);
  };
  const doMove = (mv) => {
    const g = gRef.current;
    g.history.push({ bd: g.bd.map((r) => r.slice()), turn: g.turn });
    g.bd[mv.tr][mv.tc] = g.bd[mv.fr][mv.fc];
    g.bd[mv.fr][mv.fc] = null;
    g.sel = null;
    g.legal = [];
    g.turn = g.turn === "r" ? "b" : "r";
    const moves = legalMoves(g.bd, g.turn);
    if (moves.length === 0) {
      g.over = true;
      if (g.turn === "r") {
        setStatus(t("xiangqi.status.blackWinStalemate"));
      } else {
        setStatus(t("xiangqi.status.redWinStalemate"));
      }
    } else {
      setStatus(g.turn === "r" ? t("xiangqi.status.redTurn") : t("xiangqi.status.blackTurn"));
    }
    draw();
    if (!g.over && g.vsAI && g.turn === "b") {
      setTimeout(() => {
        const aiMv = selectAiMove(g.bd);
        if (aiMv) doMove(aiMv);
      }, 300);
    }
  };
  const newGame = () => {
    const g = gRef.current;
    g.bd = initBoard();
    g.turn = "r";
    g.sel = null;
    g.legal = [];
    g.history = [];
    g.over = false;
    dragRef.current = { active: false, fromR: 0, fromC: 0, hoverR: null, hoverC: null };
    setStatus(t("xiangqi.status.redTurn"));
    setAiLabel(g.vsAI ? t("xiangqi.btn.aiOn") : t("xiangqi.btn.aiOff"));
    draw();
  };
  const getCellFromEvent = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const { M, S, W, H } = sizeRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = W / rect.width;
    const scaleY = H / rect.height;
    const c = Math.round(((e.clientX - rect.left) * scaleX - M) / S);
    const r = Math.round(((e.clientY - rect.top) * scaleY - M) / S);
    if (r < 0 || r > 9 || c < 0 || c > 8) return null;
    return { r, c };
  };
  useEffect(() => {
    setAiLabel(gRef.current.vsAI ? t("xiangqi.btn.aiOn") : t("xiangqi.btn.aiOff"));
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handleMouseDown = (e) => {
      const g = gRef.current;
      if (g.over) return;
      if (g.vsAI && g.turn === "b") return;
      const cell = getCellFromEvent(e);
      if (!cell) return;
      const p = g.bd[cell.r][cell.c];
      if (!p || p.side !== g.turn) return;
      dragRef.current = {
        active: true,
        fromR: cell.r,
        fromC: cell.c,
        hoverR: null,
        hoverC: null
      };
      g.sel = null;
      g.legal = [];
      draw();
    };
    const handleMouseMove = (e) => {
      if (!dragRef.current.active) return;
      const cell = getCellFromEvent(e);
      dragRef.current.hoverR = cell?.r ?? null;
      dragRef.current.hoverC = cell?.c ?? null;
    };
    const handleMouseUp = (e) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      const g = gRef.current;
      const cell = getCellFromEvent(e);
      if (cell) {
        const valid = legalMoves(g.bd, g.turn).some(
          (m2) => m2.fr === drag.fromR && m2.fc === drag.fromC && m2.tr === cell.r && m2.tc === cell.c
        );
        if (valid) {
          doMove({ fr: drag.fromR, fc: drag.fromC, tr: cell.r, tc: cell.c, cap: g.bd[cell.r][cell.c] });
        }
      }
      dragRef.current = { active: false, fromR: 0, fromC: 0, hoverR: null, hoverC: null };
      draw();
    };
    const handleClick = (e) => {
      if (dragRef.current.active) return;
      const g = gRef.current;
      if (g.over) return;
      if (g.vsAI && g.turn === "b") return;
      const cell = getCellFromEvent(e);
      if (!cell) return;
      const p = g.bd[cell.r][cell.c];
      if (g.sel) {
        const ok = g.legal.some((m2) => m2[0] === cell.r && m2[1] === cell.c);
        if (ok) {
          doMove({ fr: g.sel[0], fc: g.sel[1], tr: cell.r, tc: cell.c, cap: g.bd[cell.r][cell.c] });
          return;
        }
      }
      if (p && p.side === g.turn) {
        g.sel = [cell.r, cell.c];
        g.legal = legalMoves(g.bd, g.turn).filter((m2) => m2.fr === cell.r && m2.fc === cell.c).map((m2) => [m2.tr, m2.tc]);
      } else {
        g.sel = null;
      }
      draw();
    };
    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("click", handleClick);
    animFrameRef.current = requestAnimationFrame(animate);
    newGame();
    return () => {
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("click", handleClick);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);
  useEffect(() => {
    draw();
  }, []);
  const btnStyle = {
    padding: "8px 18px",
    fontSize: 15,
    border: "none",
    borderRadius: 6,
    background: "#8b4513",
    color: "#fff",
    cursor: "pointer"
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", padding: 16, background: "#f5e6c8", fontFamily: '"Microsoft YaHei",sans-serif' } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 17, margin: "4px 0 8px", color: "#5a3a1a", minHeight: 22 } }, status), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "canvas",
    {
      ref: canvasRef,
      width: w,
      height: h,
      style: { background: "#eac894", border: "3px solid #8b4513", borderRadius: 6, boxShadow: "0 4px 14px rgba(0,0,0,.25)", touchAction: "none", maxWidth: "100%", height: "auto", cursor: "grab" }
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { onClick: newGame, style: btnStyle }, t("xiangqi.btn.newGame")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { onClick: () => {
    const g = gRef.current;
    if (g.vsAI) g.history.pop();
    const hItem = g.history.pop();
    if (hItem) {
      g.bd = hItem.bd;
      g.turn = hItem.turn;
      g.over = false;
      g.sel = null;
      g.legal = [];
      setStatus(g.turn === "r" ? t("xiangqi.status.redTurn") : t("xiangqi.status.blackTurn"));
      draw();
    }
  }, style: btnStyle }, t("xiangqi.btn.undo")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { onClick: () => {
    const g = gRef.current;
    g.vsAI = !g.vsAI;
    const label = g.vsAI ? t("xiangqi.btn.aiOn") : t("xiangqi.btn.aiOff");
    setAiLabel(label);
    newGame();
  }, style: { ...btnStyle, background: "#2e7d32" } }, t("xiangqi.btn.aiToggle"), aiLabel)));
}
XiangqiGame.displayName = "XiangqiGame";

// plugins/games-xiangqi/src/index.tsx
var cleanup;
var plugin = {
  id: manifest_default.id,
  version: manifest_default.version,
  activate(ctx) {
    const gamesApi = ctx.getApi("games-core");
    if (!gamesApi) throw new Error("games-xiangqi requires the platform games API");
    const t = createT(ctx);
    const title = t("xiangqi.title");
    gamesApi.registerGame({
      id: "xiangqi",
      title,
      route: "/games/xiangqi",
      icon: "\u265E",
      description: t("xiangqi.desc")
    });
    ctx.registerRoute({
      path: "/games/xiangqi",
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(XiangqiGame, { t: createT(routeCtx) })
    });
    cleanup = () => gamesApi.unregisterGame("xiangqi");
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
