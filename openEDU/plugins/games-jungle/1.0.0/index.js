// plugins/games-jungle/manifest.json
var manifest_default = {
  id: "games-jungle",
  name: "Jungle",
  nameI18n: {
    "zh-CN": "\u6597\u517D\u68CB",
    "zh-TW": "\u9B25\u7378\u68CB",
    en: "Jungle"
  },
  version: "1.0.0",
  entitlement: "games",
  publisher: "OpenEDU Labs",
  description: "\u6597\u517D\u68CB\u63D2\u4EF6\uFF1A\u7ECF\u5178\u52A8\u7269\u68CB\uFF0C\u652F\u6301\u4E0E\u672C\u5730 AI \u5BF9\u5F08\u3002",
  descriptionI18n: {
    "zh-CN": "\u6597\u517D\u68CB\u63D2\u4EF6\uFF1A\u7ECF\u5178\u52A8\u7269\u68CB\uFF0C\u652F\u6301\u4E0E\u672C\u5730 AI \u5BF9\u5F08\u3002",
    "zh-TW": "\u9B25\u7378\u68CB\u5916\u639B\uFF1A\u7D93\u5178\u52D5\u7269\u68CB\uFF0C\u652F\u63F4\u8207\u672C\u5730 AI \u5C0D\u5F08\u3002",
    en: "Classic animal chess against a local AI."
  },
  icon: "\u{1F42F}",
  downloads: 6400,
  rating: 4.6,
  ratingCount: 41,
  publishedAt: "2026-01-20",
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

// plugins/games-jungle/src/i18n.ts
var messages = {
  "zh-CN": {
    "jungle.title": "\u6597\u517D\u68CB",
    "jungle.desc": "\u7ECF\u5178\u52A8\u7269\u68CB\uFF0C\u8001\u9F20\u5403\u5927\u8C61",
    "jungle.description": "\u7ECF\u5178\u52A8\u7269\u68CB\uFF0C\u8001\u9F20\u5403\u5927\u8C61",
    "jungle.status.redTurn": "\u7EA2\u65B9\u8D70\u68CB",
    "jungle.status.aiThinking": "AI\u601D\u8003\u4E2D...",
    "jungle.status.aiNoMove": "AI\u65E0\u68CB\u53EF\u8D70\uFF0C\u7EA2\u65B9\u80DC\u5229",
    "jungle.status.aiWin": "\u84DD\u65B9AI\u83B7\u80DC\uFF01",
    "jungle.status.redWin": "\u7EA2\u65B9\u83B7\u80DC\uFF01",
    "jungle.btn.reset": "\u91CD\u65B0\u5F00\u5C40",
    "jungle.btn.exitLobby": "\u8FD4\u56DE\u5927\u5385",
    "jungle.hint": "\u70B9\u51FB\u68CB\u5B50\u663E\u793A\u53EF\u884C\u70B9\uFF5C\u7EFF\u8272=\u7A7A\u4F4D\uFF0C\u7EA2\u8272=\u53EF\u5403\u5B50\uFF1B\u72EE\u864E\u6A2A\u8DF3\u6CB3\uFF0C\u6CB3\u91CC\u6709\u9F20\u963B\u6321\u5219\u4E0D\u80FD\u8DF3"
  },
  "zh-TW": {
    "jungle.title": "\u9B25\u7378\u68CB",
    "jungle.desc": "\u7D93\u5178\u52D5\u7269\u68CB\uFF0C\u8001\u9F20\u5403\u5927\u8C61",
    "jungle.description": "\u7D93\u5178\u52D5\u7269\u68CB\uFF0C\u8001\u9F20\u5403\u5927\u8C61",
    "jungle.status.redTurn": "\u7D05\u65B9\u8D70\u68CB",
    "jungle.status.aiThinking": "AI \u601D\u8003\u4E2D...",
    "jungle.status.aiNoMove": "AI \u7121\u68CB\u53EF\u8D70\uFF0C\u7D05\u65B9\u7372\u52DD",
    "jungle.status.aiWin": "\u85CD\u65B9 AI \u7372\u52DD\uFF01",
    "jungle.status.redWin": "\u7D05\u65B9\u7372\u52DD\uFF01",
    "jungle.btn.reset": "\u91CD\u65B0\u958B\u5C40",
    "jungle.btn.exitLobby": "\u8FD4\u56DE\u5927\u5EF3",
    "jungle.hint": "\u9EDE\u64CA\u68CB\u5B50\u986F\u793A\u53EF\u884C\u9EDE\uFF5C\u7DA0\u8272=\u7A7A\u4F4D\uFF0C\u7D05\u8272=\u53EF\u5403\u5B50\uFF1B\u7345\u864E\u53EF\u6A6B\u8DF3\u6CB3\uFF0C\u6CB3\u88E1\u6709\u9F20\u963B\u64CB\u5247\u4E0D\u80FD\u8DF3"
  },
  en: {
    "jungle.title": "Jungle",
    "jungle.desc": "Classic animal chess, rat eats elephant",
    "jungle.description": "Classic animal chess, rat eats elephant",
    "jungle.status.redTurn": "Red's turn",
    "jungle.status.aiThinking": "AI thinking\u2026",
    "jungle.status.aiNoMove": "AI has no moves, Red wins",
    "jungle.status.aiWin": "Blue AI wins!",
    "jungle.status.redWin": "Red wins!",
    "jungle.btn.reset": "New Game",
    "jungle.btn.exitLobby": "Back to Games",
    "jungle.hint": "Click a piece to see valid moves | Green=empty, Red=capture; Lion/Tiger can jump over the river unless a mouse blocks"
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

// plugins/games-jungle/src/board.ts
var RANK_MAP = {
  elephant: 8,
  lion: 7,
  tiger: 6,
  leopard: 5,
  wolf: 4,
  dog: 3,
  cat: 2,
  mouse: 1
};
var PIECE_SCORE = {
  elephant: 100,
  lion: 90,
  tiger: 85,
  leopard: 70,
  wolf: 60,
  dog: 50,
  cat: 40,
  mouse: 35
};
var ANIMAL_NAMES = {
  elephant: "\u8C61",
  lion: "\u72EE",
  tiger: "\u864E",
  leopard: "\u8C79",
  wolf: "\u72FC",
  dog: "\u72D7",
  cat: "\u732B",
  mouse: "\u9F20"
};
var createBoardCellType = () => {
  const grid = Array.from({ length: 9 }, () => Array(7).fill("normal"));
  for (let y = 3; y <= 4; y++) {
    grid[y][1] = "river";
    grid[y][2] = "river";
    grid[y][4] = "river";
    grid[y][5] = "river";
  }
  grid[0][3] = "den";
  grid[8][3] = "den";
  grid[0][2] = "trap";
  grid[0][4] = "trap";
  grid[1][3] = "trap";
  grid[8][2] = "trap";
  grid[8][4] = "trap";
  grid[7][3] = "trap";
  return grid;
};
var initPieces = () => {
  return [
    { animal: "lion", side: "red", x: 0, y: 0, inRiver: false },
    { animal: "tiger", side: "red", x: 6, y: 0, inRiver: false },
    { animal: "elephant", side: "red", x: 2, y: 1, inRiver: false },
    { animal: "leopard", side: "red", x: 4, y: 1, inRiver: false },
    { animal: "wolf", side: "red", x: 1, y: 2, inRiver: false },
    { animal: "dog", side: "red", x: 5, y: 2, inRiver: false },
    { animal: "cat", side: "red", x: 0, y: 2, inRiver: false },
    { animal: "mouse", side: "red", x: 6, y: 2, inRiver: false },
    { animal: "lion", side: "blue", x: 6, y: 8, inRiver: false },
    { animal: "tiger", side: "blue", x: 0, y: 8, inRiver: false },
    { animal: "elephant", side: "blue", x: 4, y: 7, inRiver: false },
    { animal: "leopard", side: "blue", x: 2, y: 7, inRiver: false },
    { animal: "wolf", side: "blue", x: 5, y: 6, inRiver: false },
    { animal: "dog", side: "blue", x: 1, y: 6, inRiver: false },
    { animal: "cat", side: "blue", x: 6, y: 6, inRiver: false },
    { animal: "mouse", side: "blue", x: 0, y: 6, inRiver: false }
  ];
};
var clonePieces = (list) => {
  return list.map((p) => ({ ...p }));
};
var getPieceAt = (pieces, x, y) => {
  return pieces.find((p) => p.x === x && p.y === y);
};

// plugins/games-jungle/src/rules.ts
function canEat(attacker, defender, cellType) {
  const tCell = cellType[attacker.y][attacker.x];
  const dCell = cellType[defender.y][defender.x];
  let atkRank = RANK_MAP[attacker.animal];
  let defRank = RANK_MAP[defender.animal];
  if (tCell === "trap") atkRank = 0;
  if (dCell === "trap") defRank = 0;
  if (attacker.animal === "mouse" && defender.animal === "elephant") return true;
  if (attacker.animal === "elephant" && defender.animal === "mouse") return false;
  if (defender.inRiver && !attacker.inRiver) return false;
  return atkRank >= defRank;
}
function hasMouseInRiverLine(pieces, y, xStart, xEnd) {
  return pieces.some(
    (p) => p.y === y && p.animal === "mouse" && p.x >= xStart && p.x <= xEnd && p.inRiver
  );
}
function getValidMoves(pieces, piece, cellType) {
  const moves = [];
  const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  const { x, y } = piece;
  for (const [dx, dy] of dirs) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx < 0 || nx >= 7 || ny < 0 || ny >= 9) continue;
    const targetCell = cellType[ny][nx];
    if (targetCell === "river" && piece.animal !== "mouse") continue;
    const targetPiece = getPieceAt(pieces, nx, ny);
    if (targetPiece) {
      if (targetPiece.side === piece.side) continue;
      if (!canEat(piece, targetPiece, cellType)) continue;
    }
    moves.push([nx, ny]);
  }
  if (piece.animal === "lion" || piece.animal === "tiger") {
    if ((y === 3 || y === 4) && x === 0) {
      if (!hasMouseInRiverLine(pieces, y, 1, 2)) {
        const jumpX = 3;
        const targetPiece = getPieceAt(pieces, jumpX, y);
        if (!targetPiece || targetPiece.side !== piece.side && canEat(piece, targetPiece, cellType)) {
          moves.push([jumpX, y]);
        }
      }
    }
    if ((y === 3 || y === 4) && x === 3) {
      if (!hasMouseInRiverLine(pieces, y, 1, 2)) {
        const jumpX = 0;
        const targetPiece = getPieceAt(pieces, jumpX, y);
        if (!targetPiece || targetPiece.side !== piece.side && canEat(piece, targetPiece, cellType)) {
          moves.push([jumpX, y]);
        }
      }
    }
    if ((y === 3 || y === 4) && x === 3) {
      if (!hasMouseInRiverLine(pieces, y, 4, 5)) {
        const jumpX = 6;
        const targetPiece = getPieceAt(pieces, jumpX, y);
        if (!targetPiece || targetPiece.side !== piece.side && canEat(piece, targetPiece, cellType)) {
          moves.push([jumpX, y]);
        }
      }
    }
    if ((y === 3 || y === 4) && x === 6) {
      if (!hasMouseInRiverLine(pieces, y, 4, 5)) {
        const jumpX = 3;
        const targetPiece = getPieceAt(pieces, jumpX, y);
        if (!targetPiece || targetPiece.side !== piece.side && canEat(piece, targetPiece, cellType)) {
          moves.push([jumpX, y]);
        }
      }
    }
  }
  return moves;
}
function getAllMoves(pieces, side, cellType) {
  const result = [];
  pieces.filter((p) => p.side === side).forEach((p) => {
    const ms = getValidMoves(pieces, p, cellType);
    ms.forEach(([tx, ty]) => {
      result.push({ piece: p, toX: tx, toY: ty });
    });
  });
  return result;
}

// plugins/games-jungle/src/ai.ts
function evaluate(pieces, cellType) {
  let score = 0;
  const redElephant = pieces.find((p) => p.side === "red" && p.animal === "elephant");
  for (const p of pieces) {
    let s = PIECE_SCORE[p.animal];
    if (cellType[p.y][p.x] === "trap") {
      s *= 0.25;
    }
    if (p.animal === "mouse" && p.inRiver) {
      s += 18;
    }
    if (p.side === "blue") {
      const distToDen = Math.abs(p.x - 3) + Math.abs(p.y - 0);
      s += (18 - distToDen) * 2.5;
      if (p.animal === "mouse" && redElephant) {
        const d = Math.abs(p.x - redElephant.x) + Math.abs(p.y - redElephant.y);
        s += Math.max(0, 22 - d) * 2;
      }
      score += s;
    } else {
      const distToDen = Math.abs(p.x - 3) + Math.abs(p.y - 8);
      s += (18 - distToDen) * 2.5;
      score -= s;
    }
  }
  return score;
}
function minimax(pieces, depth, alpha, beta, isAiTurn, cellType) {
  const blueDen = getPieceAt(pieces, 3, 0);
  const redDen = getPieceAt(pieces, 3, 8);
  if (blueDen && blueDen.side === "blue") return 9999;
  if (redDen && redDen.side === "red") return -9999;
  if (depth <= 0) {
    return evaluate(pieces, cellType);
  }
  if (isAiTurn) {
    let maxVal = -Infinity;
    const moves = getAllMoves(pieces, "blue", cellType);
    for (const mv of moves) {
      const sim = clonePieces(pieces);
      const simPiece = sim.find((pp) => pp.x === mv.piece.x && pp.y === mv.piece.y);
      const idx = sim.findIndex((pp) => pp.x === mv.toX && pp.y === mv.toY);
      if (idx !== -1) sim.splice(idx, 1);
      simPiece.x = mv.toX;
      simPiece.y = mv.toY;
      simPiece.inRiver = cellType[mv.toY][mv.toX] === "river";
      const val = minimax(sim, depth - 1, alpha, beta, false, cellType);
      maxVal = Math.max(maxVal, val);
      alpha = Math.max(alpha, val);
      if (beta <= alpha) break;
    }
    return maxVal;
  } else {
    let minVal = Infinity;
    const moves = getAllMoves(pieces, "red", cellType);
    for (const mv of moves) {
      const sim = clonePieces(pieces);
      const simPiece = sim.find((pp) => pp.x === mv.piece.x && pp.y === mv.piece.y);
      const idx = sim.findIndex((pp) => pp.x === mv.toX && pp.y === mv.toY);
      if (idx !== -1) sim.splice(idx, 1);
      simPiece.x = mv.toX;
      simPiece.y = mv.toY;
      simPiece.inRiver = cellType[mv.toY][mv.toX] === "river";
      const val = minimax(sim, depth - 1, alpha, beta, true, cellType);
      minVal = Math.min(minVal, val);
      beta = Math.min(beta, val);
      if (beta <= alpha) break;
    }
    return minVal;
  }
}
function searchBestMove(pieces, cellType, searchDepth = 2) {
  const allMoves = getAllMoves(pieces, "blue", cellType);
  if (allMoves.length === 0) return null;
  let bestMove = allMoves[0];
  let bestScore = -Infinity;
  for (const mv of allMoves) {
    const sim = clonePieces(pieces);
    const simPiece = sim.find((pp) => pp.x === mv.piece.x && pp.y === mv.piece.y);
    const idx = sim.findIndex((pp) => pp.x === mv.toX && pp.y === mv.toY);
    if (idx !== -1) sim.splice(idx, 1);
    simPiece.x = mv.toX;
    simPiece.y = mv.toY;
    simPiece.inRiver = cellType[mv.toY][mv.toX] === "river";
    const score = minimax(sim, searchDepth - 1, -Infinity, Infinity, false, cellType);
    if (score > bestScore) {
      bestScore = score;
      bestMove = mv;
    }
  }
  return bestMove;
}

// plugins/games-jungle/src/JungleGame.tsx
function JungleGame({ t }) {
  const canvasRef = useRef(null);
  const CELL_SIZE = 44;
  const BOARD_WIDTH = 7 * CELL_SIZE;
  const BOARD_HEIGHT = 9 * CELL_SIZE;
  const cellType = useRef(createBoardCellType());
  const piecesRef = useRef(initPieces());
  const turnRef = useRef("red");
  const gameOverRef = useRef(false);
  const [statusText, setStatusText] = useState(t("jungle.status.redTurn"));
  const dragRef = useRef({ active: false, piece: null, hoverX: null, hoverY: null });
  const selectedPieceRef = useRef(null);
  const flashFrameRef = useRef(0);
  const animRef = useRef(0);
  function aiMakeMove() {
    if (gameOverRef.current) return;
    const best = searchBestMove(piecesRef.current, cellType.current, 2);
    if (!best) {
      setStatusText(t("jungle.status.aiNoMove"));
      gameOverRef.current = true;
      return;
    }
    const targetIdx = piecesRef.current.findIndex((p) => p.x === best.toX && p.y === best.toY);
    if (targetIdx !== -1) {
      piecesRef.current.splice(targetIdx, 1);
    }
    best.piece.x = best.toX;
    best.piece.y = best.toY;
    best.piece.inRiver = cellType.current[best.toY][best.toX] === "river";
    if (cellType.current[best.toY][best.toX] === "den") {
      gameOverRef.current = true;
      setStatusText(t("jungle.status.aiWin"));
      return;
    }
    turnRef.current = "red";
    setStatusText(t("jungle.status.redTurn"));
  }
  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, BOARD_WIDTH, BOARD_HEIGHT);
    for (let y = 0; y < 9; y++) {
      for (let x = 0; x < 7; x++) {
        const ct = cellType.current[y][x];
        const visualY = 8 - y;
        ctx.fillStyle = "#f3e2bc";
        if (ct === "river") ctx.fillStyle = "#63a8e8";
        if (ct === "trap") ctx.fillStyle = "#ffd8a8";
        if (ct === "den") ctx.fillStyle = "#ffaaaa";
        ctx.fillRect(x * CELL_SIZE, visualY * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
      }
    }
    if (selectedPieceRef.current) {
      const valid = getValidMoves(piecesRef.current, selectedPieceRef.current, cellType.current);
      for (const [mx, my] of valid) {
        const targetPc = getPieceAt(piecesRef.current, mx, my);
        const visualMy = 8 - my;
        ctx.beginPath();
        ctx.arc(mx * CELL_SIZE + CELL_SIZE / 2, visualMy * CELL_SIZE + CELL_SIZE / 2, 10, 0, Math.PI * 2);
        ctx.fillStyle = targetPc ? "rgba(255,30,30,0.55)" : "rgba(20,180,40,0.55)";
        ctx.fill();
      }
    }
    const drag = dragRef.current;
    if (drag.active && drag.piece && drag.hoverX !== null && drag.hoverY !== null) {
      const mvList = getValidMoves(piecesRef.current, drag.piece, cellType.current);
      const isValid = mvList.some(([mx, my]) => mx === drag.hoverX && my === drag.hoverY);
      if (isValid) {
        const targetPc = getPieceAt(piecesRef.current, drag.hoverX, drag.hoverY);
        const visualHoverY = 8 - drag.hoverY;
        flashFrameRef.current += 1;
        if (targetPc && targetPc.side !== drag.piece.side) {
          if (Math.sin(flashFrameRef.current * 0.2) > 0) {
            ctx.fillStyle = "rgba(240,40,40,0.45)";
            ctx.fillRect(drag.hoverX * CELL_SIZE, visualHoverY * CELL_SIZE, CELL_SIZE, CELL_SIZE);
          }
        } else {
          ctx.fillStyle = "rgba(40,180,60,0.35)";
          ctx.fillRect(drag.hoverX * CELL_SIZE, visualHoverY * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
      }
    }
    for (const pc of piecesRef.current) {
      ctx.save();
      const visualY = 8 - pc.y;
      const cx = pc.x * CELL_SIZE + CELL_SIZE / 2;
      const cy = visualY * CELL_SIZE + CELL_SIZE / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, CELL_SIZE * 0.38, 0, Math.PI * 2);
      if (selectedPieceRef.current === pc) {
        ctx.strokeStyle = "#ffdd00";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.fillStyle = pc.side === "red" ? "#ff4444" : "#3366ff";
      ctx.fill();
      ctx.strokeStyle = "#222";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = `bold ${CELL_SIZE * 0.4}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ANIMAL_NAMES[pc.animal], cx, cy);
      ctx.restore();
    }
  };
  const loop = () => {
    draw();
    animRef.current = requestAnimationFrame(loop);
  };
  const getGridPos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const sx = BOARD_WIDTH / rect.width;
    const sy = BOARD_HEIGHT / rect.height;
    const mx = (e.clientX - rect.left) * sx;
    const my = (e.clientY - rect.top) * sy;
    const gx = Math.floor(mx / CELL_SIZE);
    const gyVisual = Math.floor(my / CELL_SIZE);
    const gy = 8 - gyVisual;
    if (gx < 0 || gx >= 7 || gy < 0 || gy >= 9) return null;
    return { x: gx, y: gy };
  };
  const onMouseDown = (e) => {
    if (gameOverRef.current) return;
    if (turnRef.current !== "red") return;
    const pos = getGridPos(e);
    if (!pos) return;
    const pc = getPieceAt(piecesRef.current, pos.x, pos.y);
    if (pc && pc.side === "red") {
      selectedPieceRef.current = pc;
      dragRef.current = { active: true, piece: pc, hoverX: pos.x, hoverY: pos.y };
      return;
    }
    if (selectedPieceRef.current) {
      const sel = selectedPieceRef.current;
      const validMoves = getValidMoves(piecesRef.current, sel, cellType.current);
      const ok = validMoves.some(([mx, my]) => mx === pos.x && my === pos.y);
      if (ok) {
        const target = getPieceAt(piecesRef.current, pos.x, pos.y);
        if (target) {
          piecesRef.current = piecesRef.current.filter((p) => p !== target);
        }
        sel.x = pos.x;
        sel.y = pos.y;
        sel.inRiver = cellType.current[pos.y][pos.x] === "river";
        selectedPieceRef.current = null;
        if (cellType.current[pos.y][pos.x] === "den") {
          gameOverRef.current = true;
          setStatusText(t("jungle.status.redWin"));
          return;
        }
        turnRef.current = "blue";
        setStatusText(t("jungle.status.aiThinking"));
        setTimeout(() => aiMakeMove(), 450);
      } else {
        selectedPieceRef.current = null;
      }
    }
  };
  const onMouseMove = (e) => {
    if (!dragRef.current.active) return;
    const pos = getGridPos(e);
    if (pos) {
      dragRef.current.hoverX = pos.x;
      dragRef.current.hoverY = pos.y;
    } else {
      dragRef.current.hoverX = null;
      dragRef.current.hoverY = null;
    }
  };
  const onMouseUp = () => {
    const drag = dragRef.current;
    if (!drag.active || !drag.piece) {
      dragRef.current = { active: false, piece: null, hoverX: null, hoverY: null };
      return;
    }
    const piece = drag.piece;
    const hx = drag.hoverX;
    const hy = drag.hoverY;
    if (hx !== null && hy !== null) {
      const validMoves = getValidMoves(piecesRef.current, piece, cellType.current);
      const ok = validMoves.some(([mx, my]) => mx === hx && my === hy);
      if (ok) {
        const target = getPieceAt(piecesRef.current, hx, hy);
        if (target) {
          piecesRef.current = piecesRef.current.filter((p) => p !== target);
        }
        piece.x = hx;
        piece.y = hy;
        piece.inRiver = cellType.current[hy][hx] === "river";
        selectedPieceRef.current = null;
        if (cellType.current[hy][hx] === "den") {
          gameOverRef.current = true;
          setStatusText(t("jungle.status.redWin"));
          dragRef.current = { active: false, piece: null, hoverX: null, hoverY: null };
          return;
        }
        turnRef.current = "blue";
        setStatusText(t("jungle.status.aiThinking"));
        setTimeout(() => aiMakeMove(), 450);
      }
    }
    dragRef.current = { active: false, piece: null, hoverX: null, hoverY: null };
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    animRef.current = requestAnimationFrame(loop);
    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(animRef.current);
    };
  }, []);
  const resetGame = () => {
    piecesRef.current = initPieces();
    turnRef.current = "red";
    gameOverRef.current = false;
    dragRef.current = { active: false, piece: null, hoverX: null, hoverY: null };
    selectedPieceRef.current = null;
    setStatusText(t("jungle.status.redTurn"));
  };
  const btnStyle = {
    padding: "8px 18px",
    fontSize: 15,
    border: "none",
    borderRadius: 6,
    background: "#8b4513",
    color: "#fff",
    cursor: "pointer",
    marginTop: 10
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", padding: 16, background: "#f5e6c8", fontFamily: '"Microsoft YaHei",sans-serif' } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 17, margin: "4px 0 8px", color: "#5a3a1a", minHeight: 22 } }, statusText), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "canvas",
    {
      ref: canvasRef,
      width: BOARD_WIDTH,
      height: BOARD_HEIGHT,
      style: { border: "2px solid #333", borderRadius: 4, maxWidth: "100%", height: "auto", touchAction: "none" }
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 10, marginTop: 10 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { onClick: resetGame, style: btnStyle }, t("jungle.btn.reset"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 6, fontSize: 12, color: "#666", textAlign: "center" } }, t("jungle.hint")));
}

// plugins/games-jungle/src/index.tsx
var cleanup;
var plugin = {
  id: manifest_default.id,
  version: manifest_default.version,
  activate(ctx) {
    const gamesApi = ctx.getApi("games-core");
    if (!gamesApi) throw new Error("games-jungle requires the platform games API");
    const t = createT(ctx);
    const title = t("jungle.title");
    gamesApi.registerGame({
      id: "jungle",
      title,
      route: "/games/jungle",
      icon: "\u{1F42F}",
      description: t("jungle.desc")
    });
    ctx.registerRoute({
      path: "/games/jungle",
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(JungleGame, { t: createT(routeCtx) })
    });
    cleanup = () => gamesApi.unregisterGame("jungle");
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
