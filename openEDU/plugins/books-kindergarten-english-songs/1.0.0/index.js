// plugins/books-kindergarten-english-songs/manifest.json
var manifest_default = {
  id: "books-kindergarten-english-songs",
  name: "Kindergarten English Songs",
  nameI18n: {
    "zh-CN": "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2",
    "zh-TW": "\u5E7C\u7A1A\u5712\u82F1\u6587\u6B4C\u66F2",
    en: "Kindergarten English Songs"
  },
  version: "1.0.0",
  entitlement: "books",
  publisher: "OpenEDU Labs",
  description: "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2\uFF1A\u6309\u7AE0\u8282\u6D4F\u89C8\u82F1\u6587\u6B4C\u8BCD\uFF0C\u652F\u6301\u70B9\u8BFB\u6717\u8BFB\u4E0E\u5355\u6587\u4EF6 HTML \u5BFC\u51FA\u3002",
  descriptionI18n: {
    "zh-CN": "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2\uFF1A\u6309\u7AE0\u8282\u6D4F\u89C8\u82F1\u6587\u6B4C\u8BCD\uFF0C\u652F\u6301\u70B9\u8BFB\u6717\u8BFB\u4E0E\u5355\u6587\u4EF6 HTML \u5BFC\u51FA\u3002",
    "zh-TW": "\u5E7C\u7A1A\u5712\u82F1\u6587\u6B4C\u66F2\uFF1A\u6309\u7AE0\u7BC0\u700F\u89BD\u82F1\u6587\u6B4C\u8A5E\uFF0C\u652F\u63F4\u9EDE\u8B80\u6717\u8B80\u8207\u55AE\u6A94 HTML \u532F\u51FA\u3002",
    en: "Browse Kindergarten English Songs by chapter with tap-to-read audio and single-file HTML export."
  },
  icon: "\u{1F3B5}",
  downloads: 0,
  rating: 0,
  ratingCount: 0,
  publishedAt: "2026-12-20",
  lastUpdated: "2026-12-20",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/Books/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/Books/content/KindergartenEnglishSongs",
  categories: ["books", "songs"],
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

// shared/books/fetchJson.ts
async function safeJsonFetch(url) {
  const response = await fetch(url);
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}. ${text.slice(0, 160)}`);
  }
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    throw new Error(`Expected JSON from ${url}, got "${contentType}". ${text.slice(0, 160)}`);
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Invalid JSON from ${url}`);
  }
}

// shared/books/bookContent.ts
var COURSE_ID = "Books";
var CONTENT_DIRS = [
  "content/KindergartenChineseLesson1",
  "content/KindergartehSongs",
  "content/KindergartenEnglishSongs",
  "content"
];
var ENGLISH_SONGS_FILES = ["\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2.json", "data.json", "EnglishSongs.json", "songs.json"];
function displayText(text) {
  if (!text) return "";
  return text.replace(/\/n/g, "\n").replace(/\\n/g, "\n");
}
function withCacheBust(url) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}t=${Date.now()}`;
}
function imageUrls(link) {
  if (!link) return [];
  return link.split(",").map((s) => s.trim()).filter(Boolean);
}
function imageCandidates(dir, stem, file) {
  const clean = String(file || "").trim();
  if (!clean) return [];
  const out = [];
  if (dir) {
    out.push(`${dir}/images/${clean}`);
    out.push(`${dir}/${clean}`);
  }
  if (stem) out.push(`tmp/${stem}/${clean}`);
  return out;
}
async function resolveBookContent(contentApi, contentLink, bust = false) {
  const link = String(contentLink || "").trim();
  if (!link) return null;
  const stem = link.replace(/\.json$/i, "");
  const isEnglishSongs = link.includes("\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2") || link.includes("EnglishSongs");
  const preferredDir = isEnglishSongs ? "content/KindergartenEnglishSongs" : link.includes("\u5E7C\u7A1A\u56ED\u6B4C\u66F2") ? "content/KindergartehSongs" : CONTENT_DIRS[0];
  const orderedDirs = [preferredDir, ...CONTENT_DIRS.filter((dir) => dir !== preferredDir)];
  const candidates = [
    ...orderedDirs.map((dir) => `${dir}/${link}`),
    ...isEnglishSongs ? ENGLISH_SONGS_FILES.map((file) => `content/KindergartenEnglishSongs/${file}`) : [],
    `${stem}/${stem}.json`
  ];
  for (const rel of candidates) {
    const dir = rel.includes("/") ? rel.slice(0, rel.lastIndexOf("/")) : "";
    let url = contentApi.assetUrl(COURSE_ID, rel);
    if (bust) url = withCacheBust(url);
    try {
      const data = await safeJsonFetch(url);
      if (!data || typeof data !== "object") continue;
      return { data, dir };
    } catch {
    }
  }
  return null;
}
async function loadAudioMeta(contentApi, dir, stem, bust = false) {
  if (!dir || !stem) return null;
  let url = contentApi.assetUrl(COURSE_ID, `${dir}/audio/${stem}.audio.json`);
  if (bust) url = withCacheBust(url);
  try {
    return await safeJsonFetch(url);
  } catch {
    return null;
  }
}
function metaEntry(meta, index) {
  if (!meta?.entries) return void 0;
  const entries = meta.entries;
  if (Array.isArray(entries)) return entries[index];
  return entries[String(index)] ?? entries[index];
}
function audioOk(meta, index, part, lang) {
  const entry = metaEntry(meta, index);
  if (!entry || typeof entry !== "object") return false;
  const keys = part === "content" ? [`${lang}_content_normal`, `${lang}_content`, `content_${lang}_normal`, `content_${lang}`] : [`${lang}_normal`, `${lang}`, `title_${lang}_normal`, `title_${lang}`];
  for (const key of keys) {
    const value = entry[key];
    if (typeof value === "boolean") return value;
    if (value && typeof value === "object" && typeof value.ok === "boolean") {
      return Boolean(value.ok);
    }
  }
  const groupKey = part === "content" ? "content" : "normal";
  const group = entry[groupKey];
  if (group && typeof group === "object") {
    const record = group;
    const nested = record[lang] ?? record[`${lang}_normal`];
    if (typeof nested === "boolean") return nested;
    if (nested && typeof nested === "object" && typeof nested.ok === "boolean") {
      return Boolean(nested.ok);
    }
  }
  return false;
}
function slugify(text) {
  return (text || "").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/^-+|-+$/g, "");
}
function buildRowIndexes(content) {
  if (!content) return null;
  let next = 0;
  const top = next++;
  const chapters = (content.chapters || []).map((ch) => ({
    top: next++,
    items: (ch.content || []).map(() => next++)
  }));
  return { top, chapters };
}
function slugBuilder(stem) {
  const used = /* @__PURE__ */ new Set();
  return (base) => {
    const candidate = base || `${stem}_001`;
    if (!used.has(candidate)) {
      used.add(candidate);
      return candidate;
    }
    for (let n = 2; ; n += 1) {
      const next = `${candidate}-${n}`;
      if (!used.has(next)) {
        used.add(next);
        return next;
      }
    }
  };
}
function buildVoiceEntries(content, stem, meta) {
  const entries = [];
  const uniqueSlug = slugBuilder(stem);
  const pushEntry = (index, chapter, item, slugOverride) => {
    const titleZh = String(item.title?.zh ?? "").trim();
    const titleEn = String(item.title?.en ?? "").trim();
    const contentZh = String(item.content?.zh ?? "").trim();
    const contentEn = String(item.content?.en ?? "").trim();
    if (!titleZh && !titleEn && !contentZh && !contentEn) return;
    const base = slugOverride?.trim() || slugify(titleEn) || slugify(titleZh) || `${stem}_${String(index + 1).padStart(3, "0")}`;
    const slug = uniqueSlug(base);
    if (titleZh || titleEn) {
      entries.push({
        id: `${stem}_${index}`,
        stem,
        index,
        chapter,
        part: "title",
        slug,
        zh: titleZh,
        en: titleEn,
        zhOk: audioOk(meta, index, "title", "zh"),
        enOk: audioOk(meta, index, "title", "en"),
        yueOk: audioOk(meta, index, "title", "yue")
      });
    }
    if (contentZh || contentEn) {
      entries.push({
        id: `${stem}_${index}_content`,
        stem,
        index,
        chapter,
        part: "content",
        slug: `${slug}_content`,
        zh: contentZh,
        en: contentEn,
        zhOk: audioOk(meta, index, "content", "zh"),
        enOk: audioOk(meta, index, "content", "en"),
        yueOk: audioOk(meta, index, "content", "yue")
      });
    }
  };
  let idx = 0;
  const pushDocEntry = (chapter, titleZh, titleEn, descZh, descEn) => {
    pushEntry(
      idx++,
      chapter,
      { title: { zh: titleZh, en: titleEn }, content: { zh: descZh, en: descEn } },
      slugify(titleEn) || slugify(titleZh) || void 0
    );
  };
  const bookName = String(content.title || stem);
  pushDocEntry(
    bookName,
    String(content.title || ""),
    String(content.titleEn || ""),
    String(content.description || ""),
    String(content.descriptionEn || "")
  );
  (content.chapters || []).forEach((chapter, ci) => {
    const chZh = String(chapter.title?.zh || "");
    const chEn = String(chapter.title?.en || "");
    const chName = chZh || chEn || `Chapter ${ci + 1}`;
    pushDocEntry(chName, chZh, chEn, String(chapter.description || ""), String(chapter.descriptionEn || ""));
    (chapter.content || []).forEach((item) => pushEntry(idx++, chName, item));
  });
  return entries;
}
function entryAt(entries, index, part) {
  if (index === void 0) return void 0;
  return entries.find((e) => e.index === index && e.part === part);
}
function langToGen(lang) {
  return lang === "zh-CN" ? "zh" : lang === "en-US" ? "en" : "yue";
}
function audioUrlFor(contentApi, dir, entry, lang, provided = false) {
  if (!entry || !dir) return void 0;
  const gen = langToGen(lang);
  const ok = gen === "zh" ? entry.zhOk : gen === "en" ? entry.enOk : entry.yueOk;
  if (!provided && !ok) return void 0;
  return contentApi.assetUrl(COURSE_ID, `${dir}/audio/${entry.slug}_${gen}.mp3`);
}
function usesChapterPicker(book) {
  if (!book) return false;
  const link = String(book.contentLink || "");
  return link === "\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B1.json" || link === "\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B1" || book.name === "\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B1" || link === "\u5E7C\u7A1A\u56ED\u6B4C\u66F2.json" || link === "\u5E7C\u7A1A\u56ED\u6B4C\u66F2" || book.name === "\u5E7C\u7A1A\u56ED\u6B4C\u66F2" || link === "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2.json" || link === "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2" || book.name === "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2";
}
function usesProvidedAudio(book) {
  if (!book) return false;
  const link = String(book.contentLink || "");
  return link === "\u5E7C\u7A1A\u56ED\u6B4C\u66F2.json" || link === "\u5E7C\u7A1A\u56ED\u6B4C\u66F2" || book.name === "\u5E7C\u7A1A\u56ED\u6B4C\u66F2";
}
function usesChineseLesson1(book) {
  if (!book) return false;
  const link = String(book.contentLink || "");
  return link === "\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B1.json" || link === "\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B1" || book.name === "\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B1";
}
function asDict(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}
function textOf(value) {
  return typeof value === "string" ? value : "";
}
function flatSongItems(raw) {
  const pick = (values) => values.map(asDict).filter((row) => typeof row.filename === "string" && typeof row.content === "string").map((row) => ({ filename: row.filename, content: row.content }));
  if (Array.isArray(raw)) return pick(raw);
  for (const value of Object.values(asDict(raw))) {
    if (!Array.isArray(value)) continue;
    const found = pick(value);
    if (found.length) return found;
  }
  return [];
}
function normalizeEnglishSongsContent(raw) {
  const flat = flatSongItems(raw);
  if (flat.length) {
    return {
      title: "\u76EE\u9304",
      titleEn: "Songs",
      chapters: flat.map((item, index) => ({
        title: { zh: "", en: item.filename.replace(/\.[^.]+$/, "") || `Song ${index + 1}` },
        imageLink: item.filename,
        descriptionEn: item.content,
        content: []
      }))
    };
  }
  const book = asDict(raw);
  const chapters = Array.isArray(book.chapters) ? book.chapters.map(asDict) : [];
  if (!chapters.length) return book;
  const normalized = chapters.map((chapter) => {
    const title = asDict(chapter.title);
    return {
      ...chapter,
      title: { zh: textOf(title.zh), en: textOf(title.en) },
      imageLink: textOf(chapter.imageLink) || textOf(title.imageLink)
    };
  });
  const bookTitle = asDict(book.title);
  return {
    ...book,
    title: textOf(book.title) || textOf(bookTitle.zh) || textOf(bookTitle.en) || "\u76EE\u9304",
    titleEn: textOf(book.titleEn) || textOf(bookTitle.en),
    chapters: normalized
  };
}

// shared/books/bookHtml.ts
function mimeFromUrl(url) {
  const clean = url.split(/[?#]/)[0].toLowerCase();
  if (clean.endsWith(".mp3")) return "audio/mpeg";
  if (clean.endsWith(".m4a")) return "audio/mp4";
  if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".webp")) return "image/webp";
  return "application/octet-stream";
}
function readBlobAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("FileReader failed"));
    reader.readAsDataURL(blob);
  });
}
async function fetchAsDataUrl(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const buffer = await response.arrayBuffer();
  const headerMime = response.headers.get("content-type");
  const mime = headerMime && !headerMime.includes("octet-stream") ? headerMime : mimeFromUrl(url);
  return readBlobAsDataUrl(new Blob([buffer], { type: mime }));
}
function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function buildKindergartenBookHtml(payload) {
  const serialized = JSON.stringify(payload).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(payload.title || "Songs")}</title>
<style>
  :root { color-scheme: light; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #f6f8fb; color: #1f2937; }
  .page { max-width: 1040px; margin: 0 auto; padding: 24px 18px 48px; }
  .header { text-align: center; margin-bottom: 24px; }
  .header h1 { margin: 0 0 6px; font-size: 28px; }
  .header p { margin: 0; color: #6b7280; font-size: 15px; }
  .count { color: #9ca3af; font-size: 13px; margin-top: 8px; }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }
  .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 14px; overflow: hidden; cursor: pointer; transition: transform 0.18s ease, box-shadow 0.18s ease; }
  .card:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(15, 23, 42, 0.1); }
  .card img { width: 100%; height: 130px; object-fit: cover; display: block; background: #eef2f7; }
  .card .placeholder { height: 130px; display: flex; align-items: center; justify-content: center; font-size: 40px; background: linear-gradient(140deg, #e0f2fe, #fff); }
  .card-body { padding: 12px 14px 14px; }
  .card-no { color: #1677ff; font-size: 12px; font-weight: 600; }
  .card-title { font-size: 16px; font-weight: 600; margin-top: 4px; }
  .card-en { color: #9ca3af; font-size: 12px; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .overlay { display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.55); z-index: 10; padding: 24px; }
  .overlay.open { display: flex; align-items: center; justify-content: center; }
  .sheet { width: min(880px, 100%); max-height: 90vh; background: #fff; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; }
  .sheet-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; padding: 16px 20px; border-bottom: 1px solid #f3f4f6; }
  .sheet-title { font-size: 18px; font-weight: 700; }
  .sheet-sub { color: #9ca3af; font-size: 12px; margin-top: 4px; }
  .head-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .lang-btn, .close-btn { border: 1px solid #d1d5db; background: #fff; color: #374151; border-radius: 99px; padding: 5px 12px; font-size: 12px; cursor: pointer; white-space: nowrap; }
  .close-btn { border-radius: 6px; font-size: 18px; line-height: 1; padding: 4px 9px; }
  .sheet-body { padding: 16px 20px 24px; overflow: auto; }
  .readable { padding: 8px 10px; border-radius: 8px; cursor: pointer; line-height: 1.75; white-space: pre-line; transition: background 0.2s ease; }
  .readable:hover { background: #f3f8ff; }
  .readable.speaking { background: #fff7e6; }
  .readable.zh { font-size: 16px; color: #222; }
  .readable.en { font-size: 14px; color: #666; }
  .img-row { display: flex; flex-wrap: wrap; gap: 10px; margin: 10px 0; }
  .lesson-img { max-width: 100%; height: auto; border-radius: 10px; border: 1px solid #eee; }
  .item { border-top: 1px solid #f3f4f6; margin-top: 12px; padding-top: 8px; }
  .empty { text-align: center; padding: 40px 0; color: #9ca3af; }
  @media (max-width: 600px) { .page { padding: 18px 12px 36px; } .overlay { padding: 10px; } .sheet-head { padding: 12px 14px; } .sheet-body { padding: 12px 14px 18px; } .head-actions { flex-direction: column; align-items: flex-end; } }
</style>
</head>
<body>
<div class="page">
  <div class="header"><h1>${escapeHtml(payload.title || "")}</h1><p>${escapeHtml(payload.subtitle || "")}</p><div class="count">${payload.chapters.length} ${escapeHtml(payload.labels.chapterUnit || "")}</div></div>
  <div class="cards" id="cards"></div>
</div>
<div class="overlay" id="overlay">
  <div class="sheet" role="dialog" aria-modal="true">
    <div class="sheet-head">
      <div><div class="sheet-title" id="sheet-title"></div><div class="sheet-sub" id="sheet-sub"></div></div>
      <div class="head-actions">
        <button class="lang-btn" id="lang"></button>
        <button class="close-btn" id="close" aria-label="${escapeHtml(payload.labels.close || "Close")}">\xD7</button>
      </div>
    </div>
    <div class="sheet-body" id="sheet-body"></div>
  </div>
</div>
<script>
(function () {
  var DATA = ${serialized};
  var cardsRoot = document.getElementById('cards');
  var overlay = document.getElementById('overlay');
  var sheetTitle = document.getElementById('sheet-title');
  var sheetSub = document.getElementById('sheet-sub');
  var body = document.getElementById('sheet-body');
  var langBtn = document.getElementById('lang');
  var zhMode = 'zh';
  var currentAudio = null;
  var speakingEl = null;

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function stopAudio() {
    if (currentAudio) {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (e) {}
      currentAudio = null;
    }
    if (speakingEl) speakingEl.className = speakingEl.className.replace(' speaking', '');
    speakingEl = null;
  }

  function audioFor(chIdx, part, itemIdx) {
    var ch = DATA.chapters[chIdx];
    if (!ch) return {};
    if (part === 'title') return ch.title.audio || {};
    if (part === 'description') return ch.description.audio || {};
    var item = ch.items[itemIdx];
    if (!item) return {};
    return (part === 'item-title' ? item.title.audio : item.content.audio) || {};
  }

  function textNode(chIdx, part, itemIdx, text, lang) {
    if (!text) return '';
    return '<div class="readable ' + lang + '" data-ch="' + chIdx + '" data-part="' + part +
      '" data-item="' + (itemIdx == null ? '' : itemIdx) + '" data-lang="' + lang + '">' + esc(text) + '</div>';
  }

  function imageNode(src) {
    return src ? '<img class="lesson-img" src="' + src + '" alt="">' : '';
  }

  function renderCards() {
    cardsRoot.innerHTML = DATA.chapters.map(function (ch, i) {
      var cover = ch.images && ch.images[0]
        ? '<img src="' + ch.images[0] + '" alt="">'
        : '<div class="placeholder">\u{1F4D6}</div>';
      return '<div class="card" data-i="' + i + '">' + cover +
        '<div class="card-body"><div class="card-no">' + (i + 1) + '</div>' +
        '<div class="card-title">' + esc(ch.title.zh || ch.title.en) + '</div>' +
        '<div class="card-en">' + esc(ch.title.en) + '</div></div></div>';
    }).join('');
    var cards = cardsRoot.querySelectorAll('.card');
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener('click', function () { openChapter(Number(this.getAttribute('data-i'))); });
    }
  }

  function renderDetail(index) {
    var ch = DATA.chapters[index];
    var html = '';
    html += textNode(index, 'title', null, ch.title.zh, 'zh');
    html += textNode(index, 'title', null, ch.title.en, 'en');
    html += '<div class="img-row">' + (ch.images || []).map(imageNode).join('') + '</div>';
    html += textNode(index, 'description', null, ch.description.zh, 'zh');
    html += textNode(index, 'description', null, ch.description.en, 'en');
    (ch.items || []).forEach(function (item, ii) {
      html += '<div class="item">' +
        textNode(index, 'item-title', ii, item.title.zh, 'zh') +
        textNode(index, 'item-title', ii, item.title.en, 'en') +
        textNode(index, 'item-content', ii, item.content.zh, 'zh') +
        textNode(index, 'item-content', ii, item.content.en, 'en') +
        '<div class="img-row">' + (item.content.images || []).map(imageNode).join('') + '</div>' +
        '</div>';
    });
    body.innerHTML = html.trim() ? html : '<div class="empty">' + esc(DATA.labels.noContent || '') + '</div>';
  }

  function openChapter(index) {
    var ch = DATA.chapters[index];
    if (!ch) return;
    stopAudio();
    sheetTitle.textContent = ch.title.zh || ch.title.en;
    sheetSub.textContent = ch.title.en;
    renderDetail(index);
    overlay.classList.add('open');
  }

  function closeChapter() {
    stopAudio();
    overlay.classList.remove('open');
  }

  function playFrom(el) {
    var audio = audioFor(Number(el.getAttribute('data-ch')), el.getAttribute('data-part'), el.getAttribute('data-item'));
    var lang = el.getAttribute('data-lang');
    var src = lang === 'en' ? audio.en : (zhMode === 'yue' ? audio.yue : audio.zh);
    if (!src) return;
    stopAudio();
    var a = new Audio(src);
    currentAudio = a;
    speakingEl = el;
    el.className += ' speaking';
    var clear = function () {
      if (currentAudio === a) currentAudio = null;
      if (speakingEl === el) { el.className = el.className.replace(' speaking', ''); speakingEl = null; }
    };
    a.onended = clear;
    a.onerror = clear;
    var p = a.play();
    if (p && typeof p.catch === 'function') p.catch(clear);
  }

  langBtn.textContent = zhMode === 'yue' ? DATA.labels.zhYue : DATA.labels.zhNormal;
  langBtn.addEventListener('click', function () {
    stopAudio();
    zhMode = zhMode === 'zh' ? 'yue' : 'zh';
    langBtn.textContent = zhMode === 'yue' ? DATA.labels.zhYue : DATA.labels.zhNormal;
  });
  document.getElementById('close').addEventListener('click', closeChapter);
  overlay.addEventListener('click', function (event) { if (event.target === overlay) closeChapter(); });
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape') closeChapter(); });
  body.addEventListener('click', function (event) {
    var el = event.target.closest ? event.target.closest('.readable') : null;
    if (el) playFrom(el);
  });

  renderCards();
})();
<\/script>
</body>
</html>`;
}

// shared/books/chapterTheme.ts
var THEME_BY_SLUG = {
  math: { icon: "\u{1F522}", color: "#4c6ef5", soft: "#e7ecff" },
  physics: { icon: "\u{1F9F2}", color: "#3a86ff", soft: "#dceaff" },
  chemistry: { icon: "\u2697\uFE0F", color: "#7048e8", soft: "#ece7ff" },
  astronomy: { icon: "\u{1F52D}", color: "#7b6cf6", soft: "#e9e6ff" },
  earth: { icon: "\u{1F30D}", color: "#2a9d8f", soft: "#ddf3ef" },
  life: { icon: "\u{1F9EC}", color: "#0ca678", soft: "#dcf5ec" },
  animals: { icon: "\u{1F43E}", color: "#f4a261", soft: "#fff0dc" },
  plants: { icon: "\u{1F331}", color: "#43aa8b", soft: "#dff5ec" },
  "prehistoric-life": { icon: "\u{1F995}", color: "#8d6748", soft: "#f0e4d4" },
  medicine: { icon: "\u{1FA7A}", color: "#e63946", soft: "#ffe0e3" },
  ocean: { icon: "\u{1F30A}", color: "#1098ad", soft: "#d9f2f7" },
  "brain-and-mind": { icon: "\u{1F9E0}", color: "#ef5da8", soft: "#ffe3f1" },
  "energy-and-environment": { icon: "\u267B\uFE0F", color: "#2f9e44", soft: "#dff5e3" },
  "architecture-and-transport": { icon: "\u{1F3D7}\uFE0F", color: "#f76707", soft: "#ffe8d6" },
  "aviation-and-spaceflight": { icon: "\u{1F680}", color: "#5c7cfa", soft: "#dbe4ff" },
  culture: { icon: "\u{1F3EE}", color: "#ff9f1c", soft: "#fff2d9" }
};
var FALLBACK_THEMES = [
  { icon: "\u{1F4D8}", color: "#4c6ef5", soft: "#e7ecff" },
  { icon: "\u{1F52D}", color: "#7048e8", soft: "#ece7ff" },
  { icon: "\u{1F388}", color: "#f06595", soft: "#ffe5ee" },
  { icon: "\u{1F9E9}", color: "#0ca678", soft: "#dcf5ec" },
  { icon: "\u{1F3A8}", color: "#f76707", soft: "#ffe8d6" },
  { icon: "\u{1FA81}", color: "#1098ad", soft: "#d9f2f7" }
];
function chapterTheme(contentLink, index) {
  const slug = contentLink.replace(/\.json$/i, "");
  return THEME_BY_SLUG[slug] ?? FALLBACK_THEMES[index % FALLBACK_THEMES.length];
}

// shared/books/cantoneseText.ts
function toHkText(text) {
  return text;
}

// shared/books/speech.ts
var STORAGE_KEY = "openedu:speech_settings";
var DEFAULT_SETTINGS = {
  zhVoice: null,
  enVoice: null,
  rate: 0.9,
  pitch: 1
};
var speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;
var clamp = (n, min, max) => Math.min(max, Math.max(min, n));
function loadSpeechSettings() {
  if (typeof window === "undefined") return { ...DEFAULT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    return {
      zhVoice: typeof parsed.zhVoice === "string" ? parsed.zhVoice : null,
      enVoice: typeof parsed.enVoice === "string" ? parsed.enVoice : null,
      rate: typeof parsed.rate === "number" ? clamp(parsed.rate, 0.5, 1.6) : DEFAULT_SETTINGS.rate,
      pitch: typeof parsed.pitch === "number" ? clamp(parsed.pitch, 0.5, 1.6) : DEFAULT_SETTINGS.pitch
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}
var voicesCache = [];
function readVoices() {
  if (!speechSupported) return [];
  const v = window.speechSynthesis.getVoices();
  if (v && v.length) voicesCache = v;
  return voicesCache;
}
function loadVoices() {
  if (!speechSupported) return Promise.resolve([]);
  const now = readVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener("voiceschanged", onChange);
      resolve(readVoices());
    };
    const onChange = () => finish();
    window.speechSynthesis.addEventListener("voiceschanged", onChange);
    window.setTimeout(finish, 3e3);
  });
}
var ZH_PREFERRED = [
  "xiaoxiao",
  "yunxi",
  "yunyang",
  "xiaoyi",
  "yunxia",
  "xiaohan",
  // 微软神经网络/在线自然语音
  "\u6653\u6653",
  "\u4E91\u5E0C",
  "\u4E91\u626C",
  "\u6653\u4F0A",
  "yaoyao",
  "yaoyao",
  "kangkang",
  // Windows 自带的现代中文音色
  "huihui"
  // 最老的一个，兜底
];
var EN_PREFERRED = ["aria", "jenny", "guy", "sara", "libby", "sonia", "ryan", "natural", "zira", "david", "hazel"];
function scoreVoice(voice, lang) {
  const name = voice.name.toLowerCase();
  const vLang = voice.lang.toLowerCase();
  const base = lang.slice(0, 2).toLowerCase();
  if (!vLang.startsWith(base)) return -1;
  let score = 0;
  if (vLang === lang.toLowerCase()) score += 20;
  if (/online|natural|neural|神经|自然/.test(name)) score += 60;
  if (voice.localService) score += 150;
  const list = lang === "zh-CN" ? ZH_PREFERRED : EN_PREFERRED;
  const idx = list.findIndex((k) => name.includes(k));
  if (idx >= 0) score += Math.max(0, 50 - idx * 4);
  return score;
}
function listVoicesFor(lang) {
  const all = readVoices();
  if (!all.length) return [];
  return all.filter((v) => scoreVoice(v, lang) >= 0).sort((a, b) => scoreVoice(b, lang) - scoreVoice(a, lang));
}
function pickVoice(lang) {
  const settings = loadSpeechSettings();
  const wanted = lang === "en-US" ? settings.enVoice : lang === "zh-CN" ? settings.zhVoice : null;
  const all = readVoices();
  if (wanted) {
    const hit = all.find((v) => v.voiceURI === wanted);
    if (hit) return hit;
  }
  return listVoicesFor(lang)[0] ?? null;
}
function splitSentences(text) {
  return text.split(/(?<=[。！？；.!?;])/).map((s) => s.trim()).filter((s) => s.length > 0);
}
var MAX_CHUNK = 70;
var MIN_CHUNK = 16;
function chunkText(text) {
  const out = [];
  for (const sentence of splitSentences(text)) {
    if (sentence.length <= MAX_CHUNK) {
      out.push(sentence);
      continue;
    }
    const pieces = sentence.split(/(?<=[，,、])/).map((s) => s.trim()).filter(Boolean);
    if (pieces.length <= 1) {
      out.push(sentence);
      continue;
    }
    let buf = "";
    for (const piece of pieces) {
      if (buf && (buf + piece).length > MAX_CHUNK) {
        out.push(buf);
        buf = piece;
      } else {
        buf += piece;
      }
    }
    if (buf) out.push(buf);
  }
  const raw = out.length ? out : [text];
  const merged = [];
  for (const piece of raw) {
    if (merged.length && piece.length < MIN_CHUNK) merged[merged.length - 1] += piece;
    else merged.push(piece);
  }
  return merged;
}
var SPEAK_START_DELAY_MS = 50;
var SPEAK_WATCHDOG_MS = 2500;
var seq = 0;
var active = null;
var MAX_SINGLE_LENGTH = { "zh-CN": 80, "en-US": 260, "zh-HK": 80 };
function normalizePunctuation(text, lang) {
  if (lang !== "zh-CN") return text;
  return text.replace(/,/g, "\uFF0C").replace(/;/g, "\uFF1B").replace(/:/g, "\uFF1A").replace(/!/g, "\uFF01").replace(/\?/g, "\uFF1F");
}
function stopAllSpeech() {
  if (!speechSupported) return;
  const synth = window.speechSynthesis;
  if (!active && !synth.speaking && !synth.pending) return;
  if (active) {
    active.cancel();
    return;
  }
  synth.cancel();
}
function speak(options) {
  const noop = { cancel() {
  }, pause() {
  }, resume() {
  } };
  if (!speechSupported || !options.text) return noop;
  stopAllSpeech();
  const synth = window.speechSynthesis;
  const token = ++seq;
  const lang = options.lang;
  const text = normalizePunctuation(lang === "zh-HK" ? toHkText(options.text) : options.text, lang);
  const chunks = text.length > MAX_SINGLE_LENGTH[lang] ? chunkText(text) : [text];
  const settings = loadSpeechSettings();
  const voice = pickVoice(lang);
  const starts = [];
  let acc = 0;
  for (const c of chunks) {
    starts.push(acc);
    acc += c.length;
  }
  let finished = false;
  let ended = 0;
  let cancelled = false;
  let startTimer = 0;
  let watchdog = 0;
  let started = false;
  let retried = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (watchdog) {
      window.clearTimeout(watchdog);
      watchdog = 0;
    }
    if (active?.token === token) active = null;
    options.onEnd?.();
  };
  const handle = {
    cancel() {
      cancelled = true;
      if (startTimer) window.clearTimeout(startTimer);
      startTimer = 0;
      synth.cancel();
      finish();
    },
    pause() {
      if (!finished) synth.pause();
    },
    resume() {
      if (!finished) synth.resume();
    }
  };
  active = { token, cancel: handle.cancel };
  const rate = clamp(options.rate ?? settings.rate, 0.5, 1.6);
  const pitch = clamp(settings.pitch, 0.5, 1.6);
  startTimer = window.setTimeout(() => {
    if (cancelled || finished) return;
    startTimer = 0;
    if (synth.paused) synth.resume();
    const speakChunks = (useVoice) => {
      chunks.forEach((chunk, index) => {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = lang;
        if (useVoice) utterance.voice = useVoice;
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.onstart = () => {
          started = true;
          if (index === 0) options.onStart?.();
        };
        utterance.onboundary = (event) => {
          if (event.name !== "word" && event.name !== "sentence") return;
          options.onBoundary?.(starts[index] + event.charIndex);
        };
        utterance.onend = () => {
          ended += 1;
          if (ended >= chunks.length) finish();
        };
        utterance.onerror = (event) => {
          options.onError?.(event.error || "error");
          finish();
        };
        synth.speak(utterance);
      });
    };
    const armWatchdog = () => {
      watchdog = window.setTimeout(() => {
        if (cancelled || finished || started) return;
        if (voice && !retried) {
          retried = true;
          synth.cancel();
          options.onError?.("no-start-retry-default");
          speakChunks(null);
          armWatchdog();
          return;
        }
        options.onError?.("no-start");
        finish();
      }, SPEAK_WATCHDOG_MS);
    };
    speakChunks(voice);
    armWatchdog();
  }, SPEAK_START_DELAY_MS);
  return handle;
}
if (speechSupported) {
  void loadVoices();
}

// shared/books/ui.tsx
var multilineStyle = { whiteSpace: "pre-line" };
function StyledButton({
  onClick,
  children,
  title,
  disabled,
  variant = "default"
}) {
  const base = {
    border: "1px solid #d9d9d9",
    background: "#fff",
    color: "#333",
    borderRadius: 6,
    padding: "5px 12px",
    fontSize: 13,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1,
    whiteSpace: "nowrap"
  };
  if (variant === "link") {
    base.border = "none";
    base.background = "transparent";
    base.color = "#1677ff";
    base.padding = "4px 0";
  }
  if (variant === "primary") {
    base.border = "1px solid #1677ff";
    base.background = "#1677ff";
    base.color = "#fff";
  }
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick, title, disabled, style: base }, children);
}
function Loading({ label }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 80, color: "#999" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 28, marginBottom: 12 } }, "\u{1F4DA}"), label);
}
function EmptyHint({ text }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 40, color: "#9ca3af" } }, text);
}
function SheetModal({
  open,
  onClose,
  children,
  width = "min(880px, 94vw)"
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      role: "presentation",
      onClick: (event) => {
        if (event.target === event.currentTarget) onClose();
      },
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 1e3,
        background: "rgba(15, 23, 42, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        style: {
          width,
          maxHeight: "86vh",
          overflow: "hidden",
          background: "#fff",
          borderRadius: 20,
          boxShadow: "0 18px 48px rgba(0,0,0,0.24)"
        }
      },
      children
    )
  );
}
function FallbackImage({
  urls,
  alt,
  width
}) {
  const [index, setIndex] = useState(0);
  if (index >= urls.length) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "img",
    {
      src: urls[index],
      alt,
      onError: () => setIndex((i) => i + 1),
      style: {
        width,
        maxWidth: "100%",
        height: "auto",
        objectFit: "contain",
        borderRadius: 8,
        border: "1px solid #eee",
        background: "#fafafa"
      }
    }
  );
}
function ImageRow({
  links,
  width = 160,
  urlsFor
}) {
  const images = links.map((link) => ({ link, urls: urlsFor(link) })).filter((x) => x.urls.length > 0);
  if (!images.length) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, margin: "8px 0" } }, images.map(({ link, urls }, i) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(FallbackImage, { key: `${link}-${i}-${urls.join("|")}`, urls, alt: link, width })));
}
function SpeakText({
  text,
  lang,
  speaking,
  onToggle,
  style,
  canSpeak,
  t
}) {
  const interactive = (canSpeak ?? speechSupported) && String(text || "").trim().length > 0;
  const shared = {
    role: "button",
    tabIndex: 0,
    onClick: interactive ? onToggle : void 0,
    onKeyDown: interactive ? (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onToggle();
      }
    } : void 0,
    title: interactive ? speaking ? t("books.kindergarten.reading") : t("books.kindergarten.tapToRead") : void 0
  };
  if (!interactive) return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { lang, style }, text);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      ...shared,
      lang,
      style: {
        ...style,
        cursor: "pointer",
        borderRadius: 6,
        padding: "2px 4px",
        margin: "-2px -4px",
        background: speaking ? "#fffbe6" : void 0,
        transition: "background-color 0.2s ease"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { "aria-hidden": true, style: { marginRight: 4, opacity: speaking ? 1 : 0.55 } }, speaking ? "\u{1F50A}" : "\u{1F508}"),
    text
  );
}

// plugins/books-kindergarten-english-songs/src/BooksPage.tsx
function hasTitleText(title) {
  return Boolean(String(title?.zh ?? "").trim() || String(title?.en ?? "").trim());
}
function ChapterPicker({
  content,
  onSelect,
  imageUrl,
  t
}) {
  const [hovered, setHovered] = useState(null);
  const chapters = content.chapters || [];
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "8px 0 24px" } }, chapters.length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(EmptyHint, { text: t("books.kindergarten.noContent") }), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(215px, 1fr))", gap: 18 } }, chapters.map((chapter, i) => {
    const theme = chapterTheme(chapter.title?.zh || `chapter-${i}`, i);
    const cover = imageUrls(chapter.imageLink)[0];
    const urls = cover ? imageUrl(cover) : [];
    const isHover = hovered === i;
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        role: "button",
        tabIndex: 0,
        key: i,
        onClick: () => onSelect(i),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(i);
          }
        },
        onMouseEnter: () => setHovered(i),
        onMouseLeave: () => setHovered(null),
        style: {
          borderRadius: 20,
          padding: "18px 16px",
          cursor: "pointer",
          background: `linear-gradient(160deg, ${theme.soft} 0%, #ffffff 72%)`,
          boxShadow: isHover ? `0 12px 26px ${theme.color}33` : "0 4px 14px rgba(0, 0, 0, 0.06)",
          transform: isHover ? "translateY(-4px)" : "none",
          transition: "transform 0.18s ease, box-shadow 0.18s ease",
          outline: "none"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          style: {
            height: 140,
            borderRadius: 14,
            overflow: "hidden",
            background: theme.soft,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12
          }
        },
        urls.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(ImageRow, { links: [cover], width: 220, urlsFor: () => urls }) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 48, lineHeight: 1 } }, theme.icon)
      ),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 18, fontWeight: 700, color: theme.color, marginBottom: 2 } }, chapter.title?.en || chapter.title?.zh || `Chapter ${i + 1}`),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#9aa0a6" } }, chapter.title?.zh || ""),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 10, fontSize: 12, color: "#888" } }, "\u{1F4D6} ", (chapter.content || []).length)
    );
  })));
}
function ChapterContentModal({
  open,
  chapter,
  chapterIndex,
  theme,
  imageUrl,
  readProps,
  voiceEntryAt,
  rowIndexes,
  zhReadMode,
  onToggleZhReadMode,
  onClose,
  t
}) {
  if (!chapter) return null;
  const chapterRow = rowIndexes?.chapters[chapterIndex];
  const chapterTitleEntry = voiceEntryAt(chapterRow?.top, "title");
  const chapterContentEntry = voiceEntryAt(chapterRow?.top, "content");
  const chapterTitleEn = chapter.title?.en || chapter.title?.zh || `Chapter ${chapterIndex + 1}`;
  const prefix = `modal-${chapterIndex}`;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(SheetModal, { open, onClose }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxHeight: "78vh", overflowY: "auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        background: theme.soft,
        padding: "14px 24px 12px",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: theme.color, fontWeight: 600, marginBottom: 4 } }, chapterIndex + 1), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      SpeakText,
      {
        ...readProps(`${prefix}-chapter-title`, chapterTitleEn, "en-US", chapterTitleEntry, hasTitleText(chapter.title)),
        t,
        style: { fontSize: 20, fontWeight: 700, color: "#222" }
      }
    ), chapter.title?.zh && chapter.title?.en && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      SpeakText,
      {
        ...readProps(`${prefix}-chapter-title-zh`, chapter.title.zh, "zh-CN", chapterTitleEntry),
        t,
        style: { fontSize: 12, color: "#888" }
      }
    )),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: onToggleZhReadMode,
        style: {
          padding: "6px 16px",
          fontSize: 13,
          borderRadius: 99,
          border: zhReadMode === "yue" ? "1px solid #d3adf9" : "1px solid #e0e0e0",
          background: zhReadMode === "yue" ? "#f9f0ff" : "#fff",
          color: zhReadMode === "yue" ? "#722ed1" : theme.color,
          cursor: "pointer",
          whiteSpace: "nowrap",
          flexShrink: 0
        },
        title: t("books.kindergarten.zhReadTip")
      },
      "\u{1F399} ",
      zhReadMode === "yue" ? t("books.kindergarten.zhReadYue") : t("books.kindergarten.zhReadNormal")
    )
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 16, alignItems: "flex-start" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0, padding: "14px 24px 20px" } }, chapter.descriptionEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    SpeakText,
    {
      ...readProps(`${prefix}-chapter-desc-en`, displayText(chapter.descriptionEn), "en-US", chapterContentEntry),
      t,
      style: { fontSize: 14, lineHeight: 1.7, color: "#333", ...multilineStyle }
    }
  ), chapter.description && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    SpeakText,
    {
      ...readProps(`${prefix}-chapter-desc`, displayText(chapter.description), "zh-CN", chapterContentEntry),
      t,
      style: { fontSize: 13, lineHeight: 1.7, color: "#666", ...multilineStyle }
    }
  ), (chapter.content || []).map((item, ii) => {
    const zh = displayText(item.content?.zh);
    const en = displayText(item.content?.en);
    const itemRow = rowIndexes?.chapters[chapterIndex]?.items[ii];
    const itemTitleEntry = voiceEntryAt(itemRow, "title");
    const itemContentEntry = voiceEntryAt(itemRow, "content");
    const itemTitleEn = item.title?.en || item.title?.zh || "\u2014";
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: ii,
        style: { padding: "14px 0", borderTop: ii === 0 ? "1px solid #f0f0f0" : void 0 }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(`${prefix}-${ii}-title`, itemTitleEn, "en-US", itemTitleEntry, hasTitleText(item.title)),
          t,
          style: { fontSize: 15, fontWeight: 600, color: "#222" }
        }
      ),
      item.title?.zh && item.title?.en && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(`${prefix}-${ii}-title-zh`, item.title.zh, "zh-CN", itemTitleEntry),
          t,
          style: { fontSize: 12, color: "#999" }
        }
      ),
      en && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(`${prefix}-${ii}-en`, en, "en-US", itemContentEntry),
          t,
          style: { fontSize: 15, lineHeight: 1.7, color: "#333", ...multilineStyle }
        }
      ),
      zh && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(`${prefix}-${ii}-zh`, zh, "zh-CN", itemContentEntry),
          t,
          style: { fontSize: 14, lineHeight: 1.7, color: "#666", ...multilineStyle }
        }
      ),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        ImageRow,
        {
          links: imageUrls(item.content?.imageLink),
          width: 220,
          urlsFor: imageUrl
        }
      )
    );
  }), !chapter.description && (chapter.content || []).length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(EmptyHint, { text: t("books.kindergarten.noContent") })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "0 0 280px", width: 280, padding: "14px 24px 20px 0" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(ImageRow, { links: imageUrls(chapter.imageLink), width: 280, urlsFor: imageUrl })))));
}
function BooksPage({
  contentApi,
  t,
  bookName
}) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [activeChapter, setActiveChapter] = useState(null);
  const [content, setContent] = useState(null);
  const [contentLoading, setContentLoading] = useState(false);
  const [contentError, setContentError] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState(null);
  const [resolvedDir, setResolvedDir] = useState("");
  const [voiceEntries, setVoiceEntries] = useState([]);
  const [zhReadMode, setZhReadMode] = useState("zh");
  const [speakingKey, setSpeakingKey] = useState(null);
  const speechRef = useRef(null);
  const audioRef = useRef(null);
  const showToast = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast((prev) => prev === message ? null : prev), 4e3);
  }, []);
  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    audioRef.current = null;
    if (!audio) return;
    audio.onended = null;
    audio.onerror = null;
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch {
    }
  }, []);
  const stopCurrent = useCallback(() => {
    stopAudio();
    speechRef.current?.cancel();
    speechRef.current = null;
    stopAllSpeech();
    setSpeakingKey(null);
  }, [stopAudio]);
  const startTts = useCallback((key, text, lang) => {
    if (!speechSupported || !text.trim()) return;
    let handle = null;
    handle = speak({
      text,
      lang,
      onEnd: () => {
        if (speechRef.current === handle) {
          speechRef.current = null;
          setSpeakingKey((prev) => prev === key ? null : prev);
        }
      }
    });
    speechRef.current = handle;
    setSpeakingKey(key);
  }, []);
  const playAudio = useCallback(
    (key, url, onFail) => {
      const audio = new Audio(withCacheBust(url));
      audioRef.current = audio;
      const fail = () => {
        if (audioRef.current !== audio) return;
        audioRef.current = null;
        setSpeakingKey((prev) => prev === key ? null : prev);
        onFail();
      };
      audio.onended = () => {
        if (audioRef.current !== audio) return;
        audioRef.current = null;
        setSpeakingKey((prev) => prev === key ? null : prev);
      };
      audio.onerror = fail;
      setSpeakingKey(key);
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(fail);
    },
    []
  );
  const toggleRead = useCallback(
    (key, text, lang, audioUrl) => {
      if (!text.trim()) return;
      if (speakingKey === key) {
        stopCurrent();
        return;
      }
      stopCurrent();
      if (audioUrl) {
        playAudio(key, audioUrl, () => startTts(key, text, lang));
        return;
      }
      startTts(key, text, lang);
    },
    [speakingKey, startTts, stopCurrent, playAudio]
  );
  const loadBooks = useCallback(
    async (bust = false) => {
      setLoading(true);
      setError(null);
      try {
        let url = contentApi.assetUrl(COURSE_ID, "data.json");
        if (bust) url = withCacheBust(url);
        const data = await safeJsonFetch(url);
        const allBooks = Array.isArray(data?.books) ? data.books.filter((b) => b?.contentLink) : [];
        const matching = bookName ? allBooks.filter((book) => {
          const link = String(book.contentLink || "").replace(/\.json$/i, "");
          return book.name === bookName || link === bookName;
        }) : allBooks;
        setBooks(matching);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setLoading(false);
      }
    },
    [bookName, contentApi]
  );
  useEffect(() => {
    void loadBooks();
  }, [loadBooks]);
  useEffect(
    () => () => {
      stopAudio();
      speechRef.current?.cancel();
      speechRef.current = null;
      stopAllSpeech();
    },
    [stopAudio]
  );
  const openBook = useCallback(
    async (book, bust = false) => {
      stopCurrent();
      const link = String(book.contentLink || "");
      setSelected(book);
      setActiveChapter(null);
      setContent(null);
      setContentError(null);
      setResolvedDir("");
      setVoiceEntries([]);
      setContentLoading(true);
      try {
        const resolved = await resolveBookContent(contentApi, link, bust);
        if (!resolved) throw new Error(t("books.kindergarten.contentFailed"));
        const data = normalizeEnglishSongsContent(resolved.data);
        const stem = link.replace(/\.json$/i, "");
        const meta = await loadAudioMeta(contentApi, resolved.dir, stem, bust);
        setResolvedDir(resolved.dir);
        setVoiceEntries(buildVoiceEntries(data, stem, meta));
        setContent(data);
      } catch (e) {
        setContentError(e instanceof Error ? e.message : String(e));
      } finally {
        setContentLoading(false);
      }
    },
    [contentApi, stopCurrent, t]
  );
  useEffect(() => {
    if (!bookName || loading || selected || books.length === 0) return;
    void openBook(books[0]);
  }, [bookName, books, loading, openBook, selected]);
  const back = useCallback(() => {
    stopCurrent();
    setSelected(null);
    setActiveChapter(null);
    setContent(null);
    setContentError(null);
  }, [stopCurrent]);
  const bookStem = String(selected?.contentLink || "").replace(/\.json$/i, "");
  const imageUrl = useCallback(
    (link) => imageCandidates(resolvedDir, bookStem, link).map((rel) => contentApi.assetUrl(COURSE_ID, rel)),
    [contentApi, resolvedDir, bookStem]
  );
  const rowIndexes = useMemo(() => buildRowIndexes(content), [content]);
  const voiceEntryAt = useCallback(
    (index, part) => entryAt(voiceEntries, index, part),
    [voiceEntries]
  );
  const audioUrlForEntry = useCallback(
    (entry, lang) => audioUrlFor(contentApi, resolvedDir, entry, lang, usesProvidedAudio(selected)),
    [contentApi, resolvedDir, selected]
  );
  const readProps = useCallback(
    (key, text, lang, entry, allowSpeak = true) => {
      const effectiveLang = lang === "zh-CN" && zhReadMode === "yue" ? "zh-HK" : lang;
      const audioUrl = audioUrlForEntry(entry, effectiveLang);
      return {
        text,
        lang: effectiveLang,
        speaking: speakingKey === key,
        canSpeak: allowSpeak && (Boolean(audioUrl) || speechSupported),
        onToggle: () => toggleRead(key, text, effectiveLang, audioUrl)
      };
    },
    [zhReadMode, audioUrlForEntry, speakingKey, toggleRead]
  );
  const toggleZhReadMode = useCallback(() => {
    stopCurrent();
    setZhReadMode((m) => m === "zh" ? "yue" : "zh");
  }, [stopCurrent]);
  const handleDownloadHtml = async (fileName) => {
    if (!content || !selected || exporting) return;
    setExporting(true);
    try {
      const dataUrlCache = /* @__PURE__ */ new Map();
      const toDataUrl = (url2) => {
        if (!url2) return Promise.resolve("");
        const cached = dataUrlCache.get(url2);
        if (cached) return cached;
        const task = fetchAsDataUrl(url2).catch(() => "");
        dataUrlCache.set(url2, task);
        return task;
      };
      const toFirstDataUrl = async (urls) => {
        for (const url2 of urls) {
          const data = await toDataUrl(url2);
          if (data) return data;
        }
        return "";
      };
      const audioSetFor = async (entry) => {
        const [zh, en, yue] = await Promise.all([
          toDataUrl(audioUrlForEntry(entry, "zh-CN")),
          toDataUrl(audioUrlForEntry(entry, "en-US")),
          toDataUrl(audioUrlForEntry(entry, "zh-HK"))
        ]);
        return { zh, en, yue };
      };
      const readText = async (zh, en, entry) => ({
        zh: displayText(zh),
        en: displayText(en),
        audio: await audioSetFor(entry)
      });
      const sourceChapters = content.chapters ?? [];
      const chapters = [];
      for (let chapterIndex = 0; chapterIndex < sourceChapters.length; chapterIndex++) {
        const chapter = sourceChapters[chapterIndex];
        const chapterRow = rowIndexes?.chapters[chapterIndex];
        const titleEntry = voiceEntryAt(chapterRow?.top, "title");
        const contentEntry = voiceEntryAt(chapterRow?.top, "content");
        const chapterImages = await Promise.all(
          imageUrls(chapter.imageLink).map((link2) => toFirstDataUrl(imageUrl(link2)))
        );
        const items = [];
        const chapterItems = chapter.content ?? [];
        for (let itemIndex = 0; itemIndex < chapterItems.length; itemIndex++) {
          const item = chapterItems[itemIndex];
          const itemRow = chapterRow?.items[itemIndex];
          const itemImages = await Promise.all(
            imageUrls(item.content?.imageLink).map((link2) => toFirstDataUrl(imageUrl(link2)))
          );
          const itemTitle = await readText(
            item.title?.zh || "",
            item.title?.en || "",
            voiceEntryAt(itemRow, "title")
          );
          const itemContent = await readText(
            item.content?.zh || "",
            item.content?.en || "",
            voiceEntryAt(itemRow, "content")
          );
          items.push({
            title: itemTitle,
            content: { ...itemContent, images: itemImages.filter(Boolean) }
          });
        }
        chapters.push({
          title: await readText(chapter.title?.zh || "", chapter.title?.en || "", titleEntry),
          description: await readText(
            chapter.description || "",
            chapter.descriptionEn || "",
            contentEntry
          ),
          images: chapterImages.filter(Boolean),
          items
        });
      }
      const html = buildKindergartenBookHtml({
        title: content.title || selected.name || "\u5E7C\u7A1A\u56ED\u6B4C\u66F2",
        subtitle: content.titleEn || selected.en || "",
        chapters,
        labels: {
          chapterUnit: t("books.kindergarten.chapterUnit"),
          zhNormal: t("books.kindergarten.zhReadNormal"),
          zhYue: t("books.kindergarten.zhReadYue"),
          noContent: t("books.kindergarten.noContent"),
          close: t("books.kindergarten.close")
        }
      });
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
    } catch (e) {
      console.error("export kindergarten book html failed", e);
      showToast(`${t("books.kindergarten.downloadFailed")}: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setExporting(false);
    }
  };
  const chapterPicker = usesChapterPicker(selected);
  const modalChapter = chapterPicker && activeChapter !== null ? content?.chapters?.[activeChapter] : void 0;
  const modalTheme = chapterTheme(
    modalChapter?.title?.zh || `chapter-${activeChapter ?? 0}`,
    activeChapter ?? 0
  );
  if (selected) {
    const isSongBook = usesProvidedAudio(selected);
    const isCourse1 = usesChineseLesson1(selected);
    const isEnglishSongs = selected.name === "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2";
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 920, margin: "0 auto", padding: "8px 16px 32px" } }, toast && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 2e3,
          background: "#fff2f0",
          color: "#cf1322",
          border: "1px solid #ffccc7",
          borderRadius: 8,
          padding: "10px 16px",
          maxWidth: 420
        }
      },
      toast
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
          gap: 12,
          flexWrap: "wrap"
        }
      },
      !bookName && /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { variant: "link", onClick: back }, t("books.kindergarten.back")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, (isSongBook || isCourse1 || isEnglishSongs) && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        StyledButton,
        {
          disabled: !content || exporting,
          onClick: () => void handleDownloadHtml(`${selected.name || (isSongBook ? "\u5E7C\u7A1A\u56ED\u6B4C\u66F2" : "\u8BFE\u7A0B")}.html`),
          title: isSongBook || isEnglishSongs ? t("books.kindergarten.downloadSongs") : t("books.kindergarten.downloadCourse")
        },
        "\u2B07 ",
        isSongBook || isEnglishSongs ? t("books.kindergarten.downloadSongs") : t("books.kindergarten.downloadCourse")
      ), !chapterPicker && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          onClick: toggleZhReadMode,
          style: {
            padding: "6px 16px",
            fontSize: 13,
            borderRadius: 99,
            border: zhReadMode === "yue" ? "1px solid #91caff" : "1px solid #d9d9d9",
            background: zhReadMode === "yue" ? "#e6f4ff" : "#fff",
            color: zhReadMode === "yue" ? "#0958d9" : "#333",
            cursor: "pointer",
            whiteSpace: "nowrap"
          },
          title: t("books.kindergarten.zhReadTip")
        },
        "\u{1F399} ",
        zhReadMode === "yue" ? t("books.kindergarten.zhReadYue") : t("books.kindergarten.zhReadNormal")
      ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void openBook(selected, true), title: t("books.kindergarten.refresh") }, "\u{1F504} ", t("books.kindergarten.refresh")))
    ), contentLoading && /* @__PURE__ */ __OPENEDU_REACT__.createElement(Loading, { label: t("books.kindergarten.contentLoading") }), contentError && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 32, color: "#d93025" } }, t("books.kindergarten.contentFailed"), ": ", contentError), content && chapterPicker && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      ChapterPicker,
      {
        content,
        onSelect: (index) => {
          stopCurrent();
          setActiveChapter(index);
        },
        imageUrl,
        t
      }
    ), content && !chapterPicker && /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 16, alignItems: "flex-start" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      SpeakText,
      {
        ...readProps(
          "book-title",
          content.title || selected.name || "",
          "zh-CN",
          voiceEntryAt(rowIndexes?.top, "title")
        ),
        t,
        style: { fontSize: 26, fontWeight: 700, lineHeight: 1.4 }
      }
    ), content.titleEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      SpeakText,
      {
        ...readProps("book-title-en", content.titleEn, "en-US", voiceEntryAt(rowIndexes?.top, "title")),
        t,
        style: { fontSize: 14, fontStyle: "italic", color: "#888" }
      }
    ), content.description && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      SpeakText,
      {
        ...readProps(
          "book-desc",
          displayText(content.description),
          "zh-CN",
          voiceEntryAt(rowIndexes?.top, "content")
        ),
        t,
        style: { fontSize: 15, lineHeight: 1.7, color: "#333", ...multilineStyle }
      }
    ), content.descriptionEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      SpeakText,
      {
        ...readProps(
          "book-desc-en",
          displayText(content.descriptionEn),
          "en-US",
          voiceEntryAt(rowIndexes?.top, "content")
        ),
        t,
        style: { fontSize: 14, lineHeight: 1.7, color: "#666", ...multilineStyle }
      }
    )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "0 0 280px", width: 280 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(ImageRow, { links: imageUrls(content.imageLink), width: 280, urlsFor: imageUrl }))), (content.chapters || []).length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(EmptyHint, { text: t("books.kindergarten.noContent") }), (content.chapters || []).map((chapter, ci) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: ci,
        style: {
          borderRadius: 12,
          border: "1px solid #f0f0f0",
          marginTop: 16,
          padding: "14px 16px",
          background: "#fff"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 16, alignItems: "flex-start" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(
            `${ci}-chapter-title`,
            chapter.title?.en || chapter.title?.zh || `Chapter ${ci + 1}`,
            "en-US",
            voiceEntryAt(rowIndexes?.chapters[ci]?.top, "title"),
            hasTitleText(chapter.title)
          ),
          t,
          style: { fontSize: 18, fontWeight: 700, color: "#222" }
        }
      ), chapter.title?.zh && chapter.title?.en && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(
            `${ci}-chapter-title-zh`,
            chapter.title.zh,
            "zh-CN",
            voiceEntryAt(rowIndexes?.chapters[ci]?.top, "title")
          ),
          t,
          style: { fontSize: 12, color: "#999" }
        }
      ), chapter.descriptionEn && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(
            `${ci}-chapter-desc-en`,
            displayText(chapter.descriptionEn),
            "en-US",
            voiceEntryAt(rowIndexes?.chapters[ci]?.top, "content")
          ),
          t,
          style: { fontSize: 14, lineHeight: 1.7, color: "#333", ...multilineStyle }
        }
      ), chapter.description && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        SpeakText,
        {
          ...readProps(
            `${ci}-chapter-desc`,
            displayText(chapter.description),
            "zh-CN",
            voiceEntryAt(rowIndexes?.chapters[ci]?.top, "content")
          ),
          t,
          style: { fontSize: 13, lineHeight: 1.7, color: "#666", ...multilineStyle }
        }
      )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "0 0 280px", width: 280 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(ImageRow, { links: imageUrls(chapter.imageLink), width: 280, urlsFor: imageUrl }))),
      (chapter.content || []).map((item, ii) => {
        const zh = displayText(item.content?.zh);
        const en = displayText(item.content?.en);
        const itemRow = rowIndexes?.chapters[ci]?.items[ii];
        return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            key: ii,
            style: {
              display: "flex",
              gap: 16,
              alignItems: "flex-start",
              padding: "14px 0",
              borderTop: ii === 0 ? "1px solid #f0f0f0" : void 0
            }
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            SpeakText,
            {
              ...readProps(
                `${ci}-${ii}-title`,
                item.title?.en || item.title?.zh || "\u2014",
                "en-US",
                voiceEntryAt(itemRow, "title"),
                hasTitleText(item.title)
              ),
              t,
              style: { fontSize: 15, fontWeight: 600, color: "#222" }
            }
          ), item.title?.zh && item.title?.en && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            SpeakText,
            {
              ...readProps(
                `${ci}-${ii}-title-zh`,
                item.title.zh,
                "zh-CN",
                voiceEntryAt(itemRow, "title")
              ),
              t,
              style: { fontSize: 12, color: "#999" }
            }
          ), en && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            SpeakText,
            {
              ...readProps(`${ci}-${ii}-en`, en, "en-US", voiceEntryAt(itemRow, "content")),
              t,
              style: { fontSize: 15, lineHeight: 1.7, color: "#333", ...multilineStyle }
            }
          ), zh && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            SpeakText,
            {
              ...readProps(`${ci}-${ii}-zh`, zh, "zh-CN", voiceEntryAt(itemRow, "content")),
              t,
              style: { fontSize: 14, lineHeight: 1.7, color: "#666", ...multilineStyle }
            }
          )),
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "0 0 280px", width: 280 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            ImageRow,
            {
              links: imageUrls(item.content?.imageLink),
              width: 280,
              urlsFor: imageUrl
            }
          ))
        );
      })
    ))), chapterPicker && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      ChapterContentModal,
      {
        open: activeChapter !== null,
        chapter: modalChapter,
        chapterIndex: activeChapter ?? 0,
        theme: modalTheme,
        imageUrl,
        readProps,
        voiceEntryAt,
        rowIndexes,
        zhReadMode,
        onToggleZhReadMode: toggleZhReadMode,
        onClose: () => {
          stopCurrent();
          setActiveChapter(null);
        },
        t
      }
    ));
  }
  if (bookName && !selected) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 960, margin: "0 auto", padding: 16 } }, loading && /* @__PURE__ */ __OPENEDU_REACT__.createElement(Loading, { label: t("books.kindergarten.loading") }), error && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#d93025", padding: 16 } }, t("books.kindergarten.loadFailed"), ": ", error), !loading && !error && /* @__PURE__ */ __OPENEDU_REACT__.createElement(EmptyHint, { text: t("books.kindergarten.empty") }));
  }
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 960, margin: "0 auto", padding: 16 } }, toast && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 2e3,
        background: "#fff2f0",
        color: "#cf1322",
        border: "1px solid #ffccc7",
        borderRadius: 8,
        padding: "10px 16px",
        maxWidth: 420
      }
    },
    toast
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", justifyContent: "flex-end" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void loadBooks(true), title: t("books.kindergarten.refresh") }, "\u{1F504} ", t("books.kindergarten.refresh"))), loading && /* @__PURE__ */ __OPENEDU_REACT__.createElement(Loading, { label: t("books.kindergarten.loading") }), error && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#d93025", padding: 16 } }, t("books.kindergarten.loadFailed"), ": ", error), !loading && !error && books.length === 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(EmptyHint, { text: t("books.kindergarten.empty") }), !loading && !error && books.length > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 16,
        marginTop: 16
      }
    },
    books.map((book) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: book.contentLink,
        role: "button",
        tabIndex: 0,
        onClick: () => void openBook(book),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            void openBook(book);
          }
        },
        style: {
          border: "1px solid #f0f0f0",
          borderRadius: 12,
          padding: 16,
          cursor: "pointer",
          background: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 36, marginBottom: 8 } }, book.icon || "\u{1F4D6}"),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, book.name || book.contentLink),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#999", marginTop: 4 } }, book.en || "")
    ))
  ));
}
BooksPage.displayName = "BooksPage";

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

// shared/books/i18n.ts
var messages = {
  "zh-CN": {
    "books.menu.kindergarten.title": "\u5E7C\u7A1A\u56ED\u56FE\u4E66",
    "books.menu.kindergarten.desc": "\u6D4F\u89C8\u56FE\u4E66\uFF0C\u6309\u4E66\u9605\u8BFB\u8BFE\u7A0B\u5185\u5BB9",
    "books.menu.course.title": "\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B1",
    "books.menu.course.desc": "\u6309\u7AE0\u8282\u9605\u8BFB\u5E7C\u7A1A\u56ED\u4E2D\u6587\u8BFE\u7A0B\uFF0C\u652F\u6301\u70B9\u8BFB\u6717\u8BFB\u4E0E\u5355\u6587\u4EF6\u5BFC\u51FA\u3002",
    "books.menu.songs.title": "\u5E7C\u7A1A\u56ED\u6B4C\u66F2",
    "books.menu.songs.desc": "\u6309\u7AE0\u8282\u6D4F\u89C8\u5E7C\u7A1A\u56ED\u6B4C\u66F2\uFF0C\u652F\u6301\u70B9\u8BFB\u6717\u8BFB\u4E0E\u5355\u6587\u4EF6\u5BFC\u51FA\u3002",
    "books.menu.englishSongs.title": "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2",
    "books.menu.englishSongs.desc": "\u6309\u7AE0\u8282\u6D4F\u89C8\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2\uFF0C\u82F1\u6587\u4F18\u5148\u663E\u793A\uFF0C\u652F\u6301\u70B9\u8BFB\u6717\u8BFB\u4E0E\u5355\u6587\u4EF6\u5BFC\u51FA\u3002",
    "books.kindergarten.loading": "\u6B63\u5728\u52A0\u8F7D\u4E66\u5355\u2026",
    "books.kindergarten.loadFailed": "\u4E66\u5355\u52A0\u8F7D\u5931\u8D25",
    "books.kindergarten.empty": "\u6682\u65E0\u56FE\u4E66",
    "books.kindergarten.back": "\u2190 \u8FD4\u56DE\u4E66\u5355",
    "books.kindergarten.contentLoading": "\u6B63\u5728\u52A0\u8F7D\u56FE\u4E66\u5185\u5BB9\u2026",
    "books.kindergarten.contentFailed": "\u56FE\u4E66\u5185\u5BB9\u52A0\u8F7D\u5931\u8D25",
    "books.kindergarten.noContent": "\u8FD9\u672C\u4E66\u6682\u65E0\u5185\u5BB9",
    "books.kindergarten.tapToRead": "\u70B9\u51FB\u6717\u8BFB",
    "books.kindergarten.reading": "\u6717\u8BFB\u4E2D\uFF08\u518D\u70B9\u505C\u6B62\uFF09",
    "books.kindergarten.refresh": "\u66F4\u65B0",
    "books.kindergarten.downloadSongs": "\u4E0B\u8F7D\u6B4C\u66F2",
    "books.kindergarten.downloadCourse": "\u4E0B\u8F7D\u8BFE\u7A0B",
    "books.kindergarten.downloadFailed": "\u4E0B\u8F7D\u5931\u8D25",
    "books.kindergarten.close": "\u5173\u95ED",
    "books.kindergarten.zhReadNormal": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u666E\u901A\u8BDD",
    "books.kindergarten.zhReadYue": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u7CA4\u8BED",
    "books.kindergarten.zhReadTip": "\u5207\u6362\u4E2D\u6587\u8BFB\u97F3\uFF08\u70B9\u4E66\u91CC\u7684\u4E2D\u6587\u5373\u6309\u6B64\u6717\u8BFB\uFF09",
    "books.kindergarten.chapterUnit": "\u4E2A\u8BFE\u7A0B"
  },
  "zh-TW": {
    "books.menu.kindergarten.title": "\u5E7C\u7A1A\u5712\u5716\u66F8",
    "books.menu.kindergarten.desc": "\u700F\u89BD\u5716\u66F8\uFF0C\u6309\u66F8\u95B1\u8B80\u8AB2\u7A0B\u5167\u5BB9",
    "books.menu.course.title": "\u5E7C\u7A1A\u5712\u4E2D\u6587\u8AB2\u7A0B1",
    "books.menu.course.desc": "\u6309\u7AE0\u7BC0\u95B1\u8B80\u5E7C\u7A1A\u5712\u4E2D\u6587\u8AB2\u7A0B\uFF0C\u652F\u63F4\u9EDE\u8B80\u6717\u8B80\u8207\u55AE\u6A94\u532F\u51FA\u3002",
    "books.menu.songs.title": "\u5E7C\u7A1A\u5712\u6B4C\u66F2",
    "books.menu.songs.desc": "\u6309\u7AE0\u7BC0\u700F\u89BD\u5E7C\u7A1A\u5712\u6B4C\u66F2\uFF0C\u652F\u63F4\u9EDE\u8B80\u6717\u8B80\u8207\u55AE\u6A94\u532F\u51FA\u3002",
    "books.menu.englishSongs.title": "\u5E7C\u7A1A\u5712\u82F1\u6587\u6B4C\u66F2",
    "books.menu.englishSongs.desc": "\u6309\u7AE0\u7BC0\u700F\u89BD\u5E7C\u7A1A\u5712\u82F1\u6587\u6B4C\u66F2\uFF0C\u82F1\u6587\u512A\u5148\u986F\u793A\uFF0C\u652F\u63F4\u9EDE\u8B80\u6717\u8B80\u8207\u55AE\u6A94\u532F\u51FA\u3002",
    "books.kindergarten.loading": "\u6B63\u5728\u8F09\u5165\u66F8\u55AE\u2026",
    "books.kindergarten.loadFailed": "\u66F8\u55AE\u8F09\u5165\u5931\u6557",
    "books.kindergarten.empty": "\u66AB\u7121\u5716\u66F8",
    "books.kindergarten.back": "\u2190 \u8FD4\u56DE\u66F8\u55AE",
    "books.kindergarten.contentLoading": "\u6B63\u5728\u8F09\u5165\u5716\u66F8\u5167\u5BB9\u2026",
    "books.kindergarten.contentFailed": "\u5716\u66F8\u5167\u5BB9\u8F09\u5165\u5931\u6557",
    "books.kindergarten.noContent": "\u9019\u672C\u66F8\u66AB\u7121\u5167\u5BB9",
    "books.kindergarten.tapToRead": "\u9EDE\u64CA\u6717\u8B80",
    "books.kindergarten.reading": "\u6717\u8B80\u4E2D\uFF08\u518D\u9EDE\u505C\u6B62\uFF09",
    "books.kindergarten.refresh": "\u66F4\u65B0",
    "books.kindergarten.downloadSongs": "\u4E0B\u8F09\u6B4C\u66F2",
    "books.kindergarten.downloadCourse": "\u4E0B\u8F09\u8AB2\u7A0B",
    "books.kindergarten.downloadFailed": "\u4E0B\u8F09\u5931\u6557",
    "books.kindergarten.close": "\u95DC\u9589",
    "books.kindergarten.zhReadNormal": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u570B\u8A9E",
    "books.kindergarten.zhReadYue": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u7CB5\u8A9E",
    "books.kindergarten.zhReadTip": "\u5207\u63DB\u4E2D\u6587\u8B80\u97F3\uFF08\u9EDE\u66F8\u88E1\u7684\u4E2D\u6587\u5373\u6309\u6B64\u6717\u8B80\uFF09",
    "books.kindergarten.chapterUnit": "\u500B\u8AB2\u7A0B"
  },
  en: {
    "books.menu.kindergarten.title": "Kindergarten Books",
    "books.menu.kindergarten.desc": "Browse the library and read books by contentLink",
    "books.menu.course.title": "Kindergarten Chinese Lesson 1",
    "books.menu.course.desc": "Read the course by chapter with tap-to-read audio and single-file export.",
    "books.menu.songs.title": "Kindergarten Songs",
    "books.menu.songs.desc": "Browse songs by chapter with tap-to-read audio and single-file export.",
    "books.menu.englishSongs.title": "Kindergarten English Songs",
    "books.menu.englishSongs.desc": "Browse Kindergarten English Songs by chapter with English-first text, tap-to-read audio and single-file export.",
    "books.kindergarten.loading": "Loading book list\u2026",
    "books.kindergarten.loadFailed": "Failed to load book list",
    "books.kindergarten.empty": "No books yet",
    "books.kindergarten.back": "\u2190 Back to books",
    "books.kindergarten.contentLoading": "Loading book content\u2026",
    "books.kindergarten.contentFailed": "Failed to load book content",
    "books.kindergarten.noContent": "This book has no content yet",
    "books.kindergarten.tapToRead": "Tap to read aloud",
    "books.kindergarten.reading": "Reading (tap to stop)",
    "books.kindergarten.refresh": "Refresh",
    "books.kindergarten.downloadSongs": "Download songs",
    "books.kindergarten.downloadCourse": "Download course",
    "books.kindergarten.downloadFailed": "Download failed",
    "books.kindergarten.close": "Close",
    "books.kindergarten.zhReadNormal": "Chinese reading: Mandarin",
    "books.kindergarten.zhReadYue": "Chinese reading: Cantonese",
    "books.kindergarten.zhReadTip": "Switch Chinese reading (tap Chinese text in the book to hear it)",
    "books.kindergarten.chapterUnit": "lessons"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/books-kindergarten-english-songs/src/index.tsx
var BOOK_ID = "books-kindergarten-english-songs";
var ROUTE = "/books/kindergarten/english-songs";
var BOOK_NAME = "\u5E7C\u7A1A\u56ED\u82F1\u6587\u6B4C\u66F2";
var cleanup;
var plugin = {
  id: BOOK_ID,
  version: manifest_default.version,
  activate(ctx) {
    const booksApi = ctx.getApi("books-core");
    const contentApi = ctx.getApi("content-core");
    if (!booksApi) throw new Error("books-kindergarten-english-songs requires the platform books API");
    if (!contentApi) throw new Error("books-kindergarten-english-songs requires the platform content API");
    const t = createT(ctx);
    const title = t("books.menu.englishSongs.title");
    booksApi.registerBook({
      id: BOOK_ID,
      title,
      route: ROUTE,
      icon: "\u{1F3B5}",
      description: t("books.menu.englishSongs.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        BooksPage,
        {
          contentApi,
          t: createT(routeCtx),
          bookName: BOOK_NAME
        }
      )
    });
    cleanup = () => booksApi.unregisterBook(BOOK_ID);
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
