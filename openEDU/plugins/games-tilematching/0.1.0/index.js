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

// plugins/games-tilematching/src/i18n.ts
var messages = {
  "zh-CN": {
    "tilematching.title": "\u9EBB\u5C06\u914D\u5BF9",
    "tilematching.desc": "\u627E\u51FA\u53EF\u914D\u5BF9\u7684\u9EBB\u5C06\u724C\uFF0C\u6E05\u7A7A\u6574\u4E2A\u724C\u9635",
    "tilematching.newGame": "\u65B0\u6E38\u620F",
    "tilematching.undo": "\u64A4\u9500",
    "tilematching.hint": "\u63D0\u793A",
    "tilematching.shuffle": "\u6D17\u724C",
    "tilematching.steps": "\u6B65\u6570",
    "tilematching.remaining": "\u5269\u4F59",
    "tilematching.time": "\u65F6\u95F4",
    "tilematching.seconds": "\u79D2",
    "tilematching.won": "\u606D\u559C\u901A\u5173",
    "tilematching.stuck": "\u6CA1\u6709\u53EF\u914D\u5BF9\u7684\u724C\u4E86",
    "tilematching.score": "\u5F97\u5206",
    "tilematching.backToLobby": "\u8FD4\u56DE\u6E38\u620F"
  },
  "zh-TW": {
    "tilematching.title": "\u9EBB\u5C07\u914D\u5C0D",
    "tilematching.desc": "\u627E\u51FA\u53EF\u914D\u5C0D\u7684\u9EBB\u5C07\u724C\uFF0C\u6E05\u7A7A\u6574\u500B\u724C\u9663",
    "tilematching.newGame": "\u65B0\u904A\u6232",
    "tilematching.undo": "\u5FA9\u539F",
    "tilematching.hint": "\u63D0\u793A",
    "tilematching.shuffle": "\u6D17\u724C",
    "tilematching.steps": "\u6B65\u6578",
    "tilematching.remaining": "\u5269\u9918",
    "tilematching.time": "\u6642\u9593",
    "tilematching.seconds": "\u79D2",
    "tilematching.won": "\u606D\u559C\u901A\u95DC\uFF01",
    "tilematching.stuck": "\u6C92\u6709\u53EF\u914D\u5C0D\u7684\u724C\u4E86",
    "tilematching.score": "\u5F97\u5206",
    "tilematching.backToLobby": "\u8FD4\u56DE\u904A\u6232"
  },
  en: {
    "tilematching.title": "Tile Matching",
    "tilematching.desc": "Match all pairs and clear the board",
    "tilematching.newGame": "New Game",
    "tilematching.undo": "Undo",
    "tilematching.hint": "Hint",
    "tilematching.shuffle": "Shuffle",
    "tilematching.steps": "Steps",
    "tilematching.remaining": "Left",
    "tilematching.time": "Time",
    "tilematching.seconds": "s",
    "tilematching.won": "Congratulations! You win!",
    "tilematching.stuck": "No moves available",
    "tilematching.score": "Score",
    "tilematching.backToLobby": "Back to Games"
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

// plugins/games-tilematching/src/board.ts
var TILE_W = 60;
var TILE_H = 50;
var TILE_H_STEP = 46;
var TILE_OVERLAP_X = 6;
var LAYER_OFFSET_X = 10;
var LAYER_OFFSET_Y = 13;
var BOARD_PAD_LEFT = 20;
var BOARD_PAD_TOP = 16;
var BOARD_PAD_RIGHT = 20;
var BOARD_PAD_BOTTOM = 20;
var LAYERS = 2;
var MAX_ROW = 8;
var MAX_COL = 8;
var BOARD_W = BOARD_PAD_LEFT + (MAX_COL + 1) * TILE_W - (LAYERS - 1) * LAYER_OFFSET_X + BOARD_PAD_RIGHT - TILE_OVERLAP_X * 2;
var BOARD_H = BOARD_PAD_TOP + (MAX_ROW + 1) * TILE_H_STEP + (LAYERS - 1) * LAYER_OFFSET_Y + BOARD_PAD_BOTTOM;
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function generateAllFaces() {
  const faces = [];
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  for (const n of nums) {
    faces.push({ kind: "char", value: n });
    faces.push({ kind: "char", value: n });
    faces.push({ kind: "bamboo", value: n });
    faces.push({ kind: "bamboo", value: n });
    faces.push({ kind: "dot", value: n });
    faces.push({ kind: "dot", value: n });
  }
  const winds = ["E", "S", "W", "N"];
  for (const w of winds) {
    faces.push({ kind: "wind", value: w });
    faces.push({ kind: "wind", value: w });
  }
  const flowers = ["Plum", "Orchid", "Chrysanthemum", "Bamboo"];
  for (const f of flowers) {
    faces.push({ kind: "flower", value: f });
    faces.push({ kind: "flower", value: f });
  }
  const seasons = ["Spring", "Summer", "Autumn", "Winter"];
  for (const s of seasons) {
    faces.push({ kind: "season", value: s });
    faces.push({ kind: "season", value: s });
  }
  return faces;
}
function getLayerBounds(layer) {
  const inset = layer;
  return {
    minRow: inset,
    maxRow: MAX_ROW - inset,
    minCol: inset,
    maxCol: MAX_COL - inset
  };
}
function isInTurtleShape(row, col, layer) {
  const bounds = getLayerBounds(layer);
  const cornerSize = layer === 0 ? 2 : 3;
  if (row - bounds.minRow < cornerSize && col - bounds.minCol < cornerSize) return false;
  if (row - bounds.minRow < cornerSize && bounds.maxCol - col < cornerSize) return false;
  if (bounds.maxRow - row < cornerSize && col - bounds.minCol < cornerSize) return false;
  if (bounds.maxRow - row < cornerSize && bounds.maxCol - col < cornerSize) return false;
  return true;
}
function countPositionsInLayer(layer) {
  const bounds = getLayerBounds(layer);
  let count = 0;
  for (let row = bounds.minRow; row <= bounds.maxRow; row++) {
    for (let col = bounds.minCol; col <= bounds.maxCol; col++) {
      if (isInTurtleShape(row, col, layer)) count++;
    }
  }
  return count;
}
function totalPositions() {
  let total = 0;
  for (let layer = 0; layer < LAYERS; layer++) {
    total += countPositionsInLayer(layer);
  }
  return total;
}
function createInitialTiles() {
  const expected = totalPositions();
  const faces = shuffleArray(generateAllFaces());
  const tiles = [];
  let faceIndex = 0;
  for (let layer = 0; layer < LAYERS; layer++) {
    const bounds = getLayerBounds(layer);
    for (let row = bounds.minRow; row <= bounds.maxRow; row++) {
      for (let col = bounds.minCol; col <= bounds.maxCol; col++) {
        if (!isInTurtleShape(row, col, layer)) continue;
        const face = faces[faceIndex % faces.length];
        tiles.push({
          id: `t_${layer}_${row}_${col}`,
          kind: face.kind,
          value: face.value,
          col,
          row,
          layer,
          removed: false
        });
        faceIndex++;
      }
    }
  }
  if (expected !== tiles.length) {
    console.warn(`Tile position count = ${expected}, created = ${tiles.length}`);
  }
  return tiles;
}
function tilePos(t) {
  const left = BOARD_PAD_LEFT + t.col * (TILE_W - TILE_OVERLAP_X) - t.layer * LAYER_OFFSET_X;
  const top = BOARD_PAD_TOP + t.row * TILE_H_STEP - t.layer * LAYER_OFFSET_Y;
  const zIndex = t.layer * 5e3 + t.row * 300 + t.col;
  return { left, top, zIndex };
}
function tileDisplay(tile) {
  switch (tile.kind) {
    case "char":
      return `${tile.value}\u4E07`;
    case "bamboo":
      return `${tile.value}\u6761`;
    case "dot":
      return `${tile.value}\u7B52`;
    case "wind": {
      const windMap = {
        E: "\u4E1C",
        S: "\u5357",
        W: "\u897F",
        N: "\u5317"
      };
      return windMap[String(tile.value)] ?? String(tile.value);
    }
    case "dragon": {
      const dragonMap = {
        Red: "\u4E2D",
        Green: "\u53D1",
        White: "\u767D"
      };
      return dragonMap[String(tile.value)] ?? String(tile.value);
    }
    case "flower": {
      const flowerMap = {
        Plum: "\u6885",
        Orchid: "\u5170",
        Chrysanthemum: "\u83CA",
        Bamboo: "\u7AF9"
      };
      return flowerMap[String(tile.value)] ?? String(tile.value);
    }
    case "season": {
      const seasonMap = {
        Spring: "\u6625",
        Summer: "\u590F",
        Autumn: "\u79CB",
        Winter: "\u51AC"
      };
      return seasonMap[String(tile.value)] ?? String(tile.value);
    }
    default:
      return String(tile.value);
  }
}

// plugins/games-tilematching/src/rules.ts
function canPair(a, b) {
  return a.kind === b.kind && String(a.value) === String(b.value);
}
function isFree(tile, tiles) {
  if (tile.removed) return false;
  const a = tilePos(tile);
  const aw = TILE_W;
  const ah = TILE_H;
  for (const other of tiles) {
    if (other.id === tile.id || other.removed) continue;
    if (other.layer === tile.layer) {
      if (other.row === tile.row && other.col === tile.col) return false;
    }
    if (other.layer > tile.layer) {
      const b = tilePos(other);
      const bw = TILE_W;
      const bh = TILE_H;
      const overlapX = !(a.left + aw <= b.left || b.left + bw <= a.left);
      const overlapY = !(a.top + ah <= b.top || b.top + bh <= a.top);
      if (overlapX && overlapY) return false;
    }
  }
  return true;
}
function findHint(tiles) {
  const free = tiles.filter((t) => !t.removed && isFree(t, tiles));
  for (let i = 0; i < free.length; i++) {
    for (let j = i + 1; j < free.length; j++) {
      if (canPair(free[i], free[j])) {
        return [free[i].id, free[j].id];
      }
    }
  }
  return [];
}
function hasAnyMove(tiles) {
  return findHint(tiles).length > 0;
}

// plugins/games-tilematching/src/TileMatchingGame.tsx
function cloneTiles(tiles) {
  return tiles.map((t) => ({ ...t }));
}
function newInitialState() {
  const tiles = createInitialTiles();
  return {
    tiles,
    selected: [],
    hintIds: [],
    undoStack: [],
    steps: 0,
    remaining: tiles.length,
    elapsedMs: 0,
    status: "playing",
    startedAt: Date.now()
  };
}
function TileMatchingGame({ t }) {
  const [state, setState] = useState(() => newInitialState());
  const timerRef = useRef(null);
  const gameRef = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = gameRef.current;
    if (!el) return;
    const compute = () => {
      const availW = el.clientWidth - 24;
      const availH = el.clientHeight - 70;
      if (availW <= 0 || availH <= 0) return;
      const s = Math.min(availW / BOARD_W, availH / BOARD_H, 2.6);
      setScale(Math.max(s, 0.5));
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (state.status !== "playing") {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    timerRef.current = window.setInterval(() => {
      setState((s) => {
        if (!s.startedAt) return s;
        return { ...s, elapsedMs: Date.now() - s.startedAt };
      });
    }, 250);
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state.status]);
  useEffect(() => {
    if (state.status !== "playing") return;
    if (state.remaining === 0) {
      setState((s) => ({ ...s, status: "won" }));
    } else if (!hasAnyMove(state.tiles)) {
      setState((s) => ({ ...s, status: "stuck" }));
    }
  }, [state.remaining, state.status, state.tiles]);
  const pushUndo = useCallback((tiles) => {
    setState((s) => ({
      ...s,
      undoStack: [...s.undoStack, cloneTiles(tiles)].slice(-50)
    }));
  }, []);
  const reset = useCallback(() => {
    setState(newInitialState());
  }, []);
  const undo = useCallback(() => {
    setState((s) => {
      if (s.undoStack.length === 0) return s;
      const prev = s.undoStack[s.undoStack.length - 1];
      const undoStack = s.undoStack.slice(0, -1);
      const remaining = prev.filter((t2) => !t2.removed).length;
      return {
        ...s,
        tiles: prev,
        undoStack,
        selected: [],
        hintIds: [],
        remaining,
        steps: Math.max(0, s.steps - 1),
        status: "playing",
        startedAt: s.startedAt ?? Date.now()
      };
    });
  }, []);
  const hint = useCallback(() => {
    setState((s) => {
      if (s.status !== "playing") return s;
      const ids = findHint(s.tiles);
      return { ...s, hintIds: ids };
    });
  }, []);
  const shuffle = useCallback(() => {
    setState((s) => {
      if (s.status !== "playing") return s;
      const active = s.tiles.filter((t2) => !t2.removed);
      const faces = active.map((t2) => ({ kind: t2.kind, value: t2.value }));
      const shuffled = faces.sort(() => Math.random() - 0.5);
      pushUndo(s.tiles);
      const tiles = s.tiles.map((t2) => {
        if (t2.removed) return t2;
        const f = shuffled.pop();
        return { ...t2, kind: f.kind, value: f.value, removed: false };
      });
      return {
        ...s,
        tiles,
        selected: [],
        hintIds: [],
        status: hasAnyMove(tiles) ? "playing" : "stuck"
      };
    });
  }, [pushUndo]);
  const handleTileClick = useCallback(
    (tile) => {
      setState((s) => {
        if (s.status !== "playing") return s;
        if (!isFree(tile, s.tiles)) return s;
        const selected = s.selected.includes(tile.id) ? s.selected.filter((id) => id !== tile.id) : s.selected.length >= 2 ? [tile.id] : [...s.selected, tile.id];
        let tiles = s.tiles;
        let steps = s.steps;
        let remaining = s.remaining;
        if (selected.length === 2) {
          const [aId, bId] = selected;
          const a = tiles.find((t2) => t2.id === aId);
          const b = tiles.find((t2) => t2.id === bId);
          if (a && b && canPair(a, b)) {
            pushUndo(s.tiles);
            tiles = tiles.map(
              (t2) => t2.id === aId || t2.id === bId ? { ...t2, removed: true } : t2
            );
            steps += 1;
            remaining = tiles.filter((t2) => !t2.removed).length;
          }
          return {
            ...s,
            tiles,
            selected: [],
            hintIds: [],
            steps,
            remaining
          };
        }
        return {
          ...s,
          tiles,
          selected,
          hintIds: [],
          steps,
          remaining
        };
      });
    },
    [pushUndo]
  );
  const visibleTiles = useMemo(
    () => state.tiles.filter((t2) => !t2.removed),
    [state.tiles]
  );
  const formatTime = (ms) => {
    const total = Math.floor(ms / 1e3);
    const m = Math.floor(total / 60);
    const sec = total % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "tile-matching-game", ref: gameRef }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "tile-matching-toolbar" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { className: "toolbar-btn", onClick: reset }, t("tilematching.newGame")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      className: "toolbar-btn",
      onClick: undo,
      disabled: state.undoStack.length === 0
    },
    t("tilematching.undo")
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { className: "toolbar-btn", onClick: hint }, t("tilematching.hint")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { className: "toolbar-btn", onClick: shuffle }, t("tilematching.shuffle")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "toolbar-stats" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("tilematching.steps"), ": ", state.steps), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("tilematching.remaining"), ": ", state.remaining), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, t("tilematching.time"), ": ", formatTime(state.elapsedMs)))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      className: "tile-matching-board-wrap",
      style: { width: Math.round(BOARD_W * scale), height: Math.round(BOARD_H * scale) }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        className: "tile-matching-board",
        style: { width: BOARD_W, height: BOARD_H, transform: `scale(${scale})` }
      },
      visibleTiles.map((tile) => {
        const free = isFree(tile, state.tiles);
        const isSelected = state.selected.includes(tile.id);
        const isHinted = state.hintIds.includes(tile.id);
        const { left, top, zIndex } = tilePos(tile);
        return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            key: tile.id,
            className: [
              "tile",
              `tile-kind-${tile.kind}`,
              free ? "tile-free" : "tile-blocked",
              isSelected ? "tile-selected" : "",
              isHinted ? "tile-hint" : ""
            ].filter(Boolean).join(" "),
            style: { left: `${left}px`, top: `${top}px`, zIndex },
            onClick: () => handleTileClick(tile)
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { className: "tile-text" }, tileDisplay(tile))
        );
      })
    )
  ), state.status === "won" && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "tile-matching-overlay" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "overlay-content" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", null, t("tilematching.won")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("tilematching.steps"), ": ", state.steps), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("tilematching.time"), ": ", formatTime(state.elapsedMs)), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { className: "toolbar-btn", onClick: reset }, t("tilematching.newGame")))), state.status === "stuck" && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "tile-matching-overlay" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "overlay-content" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", null, t("tilematching.stuck")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", null, t("tilematching.stuck")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { className: "overlay-buttons" }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { className: "toolbar-btn", onClick: shuffle }, t("tilematching.shuffle")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      className: "toolbar-btn",
      onClick: undo,
      disabled: state.undoStack.length === 0
    },
    t("tilematching.undo")
  )))));
}
TileMatchingGame.displayName = "TileMatchingGame";

// plugins/games-tilematching/src/index.tsx
var cleanup;
var plugin = {
  id: "games-tilematching",
  version: "0.1.0",
  activate(ctx) {
    const gamesApi = ctx.getApi("games-core");
    if (!gamesApi) throw new Error("games-tilematching requires the platform games API");
    const t = createT(ctx);
    const title = t("tilematching.title");
    gamesApi.registerGame({
      id: "tilematching",
      title,
      route: "/games/tilematching",
      icon: "\u{1F004}",
      description: t("tilematching.desc")
    });
    ctx.registerRoute({
      path: "/games/tilematching",
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(TileMatchingGame, { t: createT(routeCtx) })
    });
    cleanup = () => gamesApi.unregisterGame("tilematching");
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
