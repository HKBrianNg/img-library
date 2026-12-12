// plugins/games-tilematching/manifest.json
var manifest_default = {
  id: "games-tilematching",
  name: "Tile Matching",
  nameI18n: {
    "zh-CN": "\u9EBB\u5C06\u914D\u5BF9",
    "zh-TW": "\u9EBB\u5C07\u914D\u5C0D",
    en: "Tile Matching"
  },
  version: "1.0.0",
  entitlement: "games",
  publisher: "OpenEDU Labs",
  description: "\u9EBB\u5C06\u914D\u5BF9\u63D2\u4EF6\uFF1A\u627E\u51FA\u53EF\u914D\u5BF9\u7684\u724C\u5E76\u6E05\u7A7A\u724C\u9635\u3002",
  descriptionI18n: {
    "zh-CN": "\u9EBB\u5C06\u914D\u5BF9\u63D2\u4EF6\uFF1A\u627E\u51FA\u53EF\u914D\u5BF9\u7684\u724C\u5E76\u6E05\u7A7A\u724C\u9635\u3002",
    "zh-TW": "\u9EBB\u5C07\u914D\u5C0D\u5916\u639B\uFF1A\u627E\u51FA\u53EF\u914D\u5C0D\u7684\u724C\u4E26\u6E05\u7A7A\u724C\u9663\u3002",
    en: "Match all pairs and clear the board."
  },
  icon: "\u{1F004}",
  downloads: 15400,
  rating: 4.8,
  ratingCount: 126,
  publishedAt: "2026-03-01",
  lastUpdated: "2026-12-09",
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

// plugins/games-tilematching/src/TileMatchingGame.css
var style = document.createElement("style");
style.textContent = "/* \u6E38\u620F\u6574\u4F53\u5BB9\u5668\uFF1A\u586B\u6EE1 Tab pane\uFF08\u4E0D\u518D\u7528 100vh\u2014\u2014\u90A3\u4F1A\u8D85\u51FA\u5185\u5BB9\u533A\u4EA7\u751F\u6EDA\u52A8\u6761\u548C\u5927\u7559\u767D\uFF09 */\r\n.tile-matching-game {\r\n  position: relative; /* \u80DC\u5229/\u5361\u6B7B\u8986\u76D6\u5C42\u7684\u5B9A\u4F4D\u57FA\u51C6 */\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  height: 100%;\r\n  min-height: 100%;\r\n  padding: 10px;\r\n  box-sizing: border-box;\r\n  overflow: hidden; /* \u724C\u9635\u6309\u5BB9\u5668\u81EA\u9002\u5E94\u7F29\u653E\uFF0C\u6B63\u5E38\u4E0D\u4F1A\u6EA2\u51FA */\r\n}\r\n\r\n/* \u7F29\u653E\u5360\u4F4D\u5C42\uFF1A\u5C3A\u5BF8 = \u724C\u9635\u539F\u59CB\u5C3A\u5BF8 \xD7 \u7F29\u653E\u6BD4\uFF0C\u4FDD\u8BC1\u5E03\u5C40\u968F\u7F29\u653E\u6B63\u786E\u5360\u4F4D */\r\n.tile-matching-board-wrap {\r\n  flex-shrink: 0;\r\n}\r\n\r\n/* \u5DE5\u5177\u680F\u5C45\u4E2D\uFF08\u7D27\u51D1\u4E00\u4E9B\uFF0C\u628A\u9AD8\u5EA6\u8BA9\u7ED9\u724C\u9635\uFF09 */\r\n.tile-matching-toolbar {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  margin-bottom: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.toolbar-btn {\r\n  padding: 5px 14px;\r\n  border-radius: 8px;\r\n  border: 1px solid #d0d0d0;\r\n  background: #fff;\r\n  color: #333;\r\n  font-size: 14px;\r\n  cursor: pointer;\r\n  transition: background .12s, transform .12s, box-shadow .12s;\r\n}\r\n\r\n.toolbar-btn:hover:not(:disabled) {\r\n  background: #f5f5f5;\r\n  transform: translateY(-1px);\r\n  box-shadow: 0 2px 6px rgba(0,0,0,.08);\r\n}\r\n\r\n.toolbar-btn:disabled {\r\n  opacity: .45;\r\n  cursor: not-allowed;\r\n}\r\n\r\n.toolbar-stats {\r\n  display: flex;\r\n  gap: 16px;\r\n  font-size: 14px;\r\n  color: #444;\r\n  margin-left: 16px;\r\n}\r\n\r\n.tile-matching-board {\r\n  position: relative;\r\n  transform-origin: top left; /* \u81EA\u9002\u5E94\u7F29\u653E\uFF1A\u7531 JS \u8BA1\u7B97\u6BD4\u4F8B\u540E\u4ECE\u5DE6\u4E0A\u7F29\u653E */\r\n}\r\n\r\n/* \u5355\u5F20\u724C\uFF08\u89C6\u89C9\u5C3A\u5BF8\u4E0E board.ts \u7684\u5E03\u5C40\u6B65\u957F\u4FDD\u6301\u540C\u6BD4\u4F8B\uFF09 */\r\n.tile {\r\n  position: absolute;\r\n  width: 48px;\r\n  height: 52px;\r\n  border-radius: 7px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: default;\r\n  transition: transform .12s, box-shadow .12s, filter .12s;\r\n  font-size: 15px;\r\n  font-weight: 700;\r\n  line-height: 1;\r\n  text-align: center;\r\n  box-sizing: border-box;\r\n  user-select: none;\r\n}\r\n\r\n/*  \u3010\u7B2C\u4E00\u6B65\u4FEE\u6539\u3011\uFF1A\u4E3A\u4E0D\u540C\u82B1\u8272\u5B9A\u4E49\u5E95\u8272\u548C\u8FB9\u6846 */\r\n/* \u4E07 (\u7EA2\u8272\u7CFB) */\r\n.tile-kind-char {\r\n  border: 1px solid #f5a0a0;\r\n}\r\n/* \u6761 (\u7EFF\u8272\u7CFB) */\r\n.tile-kind-bamboo {\r\n  border: 1px solid #a0e6a0;\r\n}\r\n/* \u7B52 (\u84DD\u8272\u7CFB) */\r\n.tile-kind-dot {\r\n  border: 1px solid #a0bdf5;\r\n}\r\n\r\n/* \u81EA\u7531\u724C\uFF08\u672A\u88AB\u906E\u6321\uFF09 */\r\n.tile-free {\r\n  background: linear-gradient(to bottom, #ffffff, #e6e6e6);\r\n  border: 1px solid #bdbdbd;\r\n  box-shadow:\r\n    0 2px 0 rgba(0,0,0,.12),\r\n    0 5px 10px rgba(0,0,0,.28);\r\n  color: #222;\r\n  cursor: pointer;\r\n}\r\n\r\n/*  \u3010\u7B2C\u4E00\u6B65\u4FEE\u6539\u3011\uFF1A\u81EA\u7531\u724C\u7684\u82B1\u8272\u5E95\u8272\u8986\u76D6 */\r\n.tile-free.tile-kind-char {\r\n  background: linear-gradient(to bottom, #fff0f0, #ffe0e0);\r\n  color: #c03030;\r\n}\r\n.tile-free.tile-kind-bamboo {\r\n  background: linear-gradient(to bottom, #f0fff0, #e0ffe0);\r\n  color: #308030;\r\n}\r\n.tile-free.tile-kind-dot {\r\n  background: linear-gradient(to bottom, #f0f5ff, #e0eaff);\r\n  color: #3050c0;\r\n}\r\n\r\n.tile-free:hover {\r\n  transform: translateY(-2px);\r\n  box-shadow:\r\n    0 4px 0 rgba(0,0,0,.12),\r\n    0 8px 16px rgba(0,0,0,.30);\r\n}\r\n\r\n/* \u88AB\u906E\u6321\u724C */\r\n.tile-blocked {\r\n  background: linear-gradient(to bottom, #c8d4c0, #a8b8a0);\r\n  border: 1px solid #8a9a82;\r\n  box-shadow: 0 1px 0 rgba(0,0,0,.06), 0 2px 4px rgba(0,0,0,.10);\r\n  color: #556655;\r\n  filter: brightness(.76);\r\n}\r\n\r\n/* \u9009\u4E2D\u72B6\u6001 */\r\n.tile-selected {\r\n  outline: 2px solid #ffd24a;\r\n  outline-offset: -1px;\r\n  transform: translateY(-3px);\r\n  box-shadow:\r\n    0 4px 0 rgba(0,0,0,.14),\r\n    0 8px 18px rgba(0,0,0,.32);\r\n  z-index: 90000 !important;\r\n}\r\n\r\n/* \u63D0\u793A\u9AD8\u4EAE */\r\n.tile-hint {\r\n  animation: tile-hint-pulse .7s ease-in-out infinite alternate;\r\n  z-index: 89999 !important;\r\n}\r\n\r\n@keyframes tile-hint-pulse {\r\n  from {\r\n    box-shadow:\r\n      0 0 0 0 rgba(255,210,74,.65),\r\n      0 2px 0 rgba(0,0,0,.12);\r\n  }\r\n  to {\r\n    box-shadow:\r\n      0 0 16px 6px rgba(255,210,74,.45),\r\n      0 4px 0 rgba(0,0,0,.12);\r\n  }\r\n}\r\n\r\n.tile-text {\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  max-width: 85%;\r\n}\r\n\r\n/* \u8986\u76D6\u5C42 */\r\n.tile-matching-overlay {\r\n  position: absolute;\r\n  inset: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background: rgba(0,0,0,.58);\r\n  border-radius: 12px;\r\n  z-index: 199999;\r\n}\r\n\r\n.overlay-content {\r\n  background: #fff;\r\n  padding: 28px 40px;\r\n  border-radius: 12px;\r\n  text-align: center;\r\n  box-shadow: 0 8px 40px rgba(0,0,0,.35);\r\n}\r\n\r\n.overlay-content h2 {\r\n  margin: 0 0 12px;\r\n  font-size: 21px;\r\n}\r\n\r\n.overlay-content p {\r\n  margin: 6px 0;\r\n  font-size: 14px;\r\n  color: #555;\r\n}\r\n\r\n.overlay-buttons {\r\n  display: flex;\r\n  gap: 10px;\r\n  justify-content: center;\r\n  margin-top: 16px;\r\n}\r\n\r\n/* \u7A84\u5C4F\u9002\u914D\uFF1A\u724C\u9635\u7F29\u653E\u5DF2\u7531 JS \u6309\u5BB9\u5668\u5C3A\u5BF8\u52A8\u6001\u8BA1\u7B97\uFF0C\u8FD9\u91CC\u53EA\u8C03\u6587\u5B57\u5143\u7D20 */\r\n\r\n/* \u624B\u673A\u9002\u914D (\u5C4F\u5E55\u5BBD\u5EA6\u5C0F\u4E8E 600px) */\r\n@media screen and (max-width: 600px) {\r\n  /* \u7EDF\u8BA1\u4FE1\u606F\u539F\u672C\u5E26 16px \u5DE6\u5916\u8FB9\u8DDD\uFF0C\u7A84\u5C4F\u4E0A\u4F1A\u628A\u6309\u94AE\u6324\u5230\u4E0B\u4E00\u884C\u3001\u8FD8\u5BB9\u6613\u6EA2\u51FA */\r\n  .toolbar-stats {\r\n    margin-left: 0;\r\n    gap: 10px;\r\n    font-size: 13px;\r\n  }\r\n\r\n  .toolbar-btn {\r\n    padding: 8px 14px;\r\n    font-size: 13px;\r\n  }\r\n\r\n  /* \u80DC\u5229/\u5361\u6B7B\u5F39\u5C42\u539F\u672C 28px 40px \u5185\u8FB9\u8DDD\uFF0C\u5C0F\u5C4F\u4E0A\u592A\u5360\u5730\u65B9 */\r\n  .overlay-content {\r\n    padding: 20px 24px;\r\n  }\r\n\r\n  .overlay-content h2 {\r\n    font-size: 18px;\r\n  }\r\n}";
style.dataset.openeduPlugin = "games-tilematching";
document.head.appendChild(style);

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
  id: manifest_default.id,
  version: manifest_default.version,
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
