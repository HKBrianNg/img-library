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
  entitlement: "data-admin",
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
  categories: ["data-admin", "management"],
  enabled: true,
  entry: "src/index.tsx"
};

// shared/pluginI18n.ts
function createPluginTranslator(locale, messages3, platformT) {
  return (key, fallback) => {
    const localized = messages3[locale]?.[key];
    if (localized) return localized;
    const platformValue = platformT?.(key);
    const zhFallback = messages3["zh-CN"][key];
    if (platformValue && platformValue !== key && platformValue !== zhFallback) {
      return platformValue;
    }
    return zhFallback ?? fallback ?? key;
  };
}

// shared/dataAdmin/legacyI18n.ts
var legacyMessages = {
  "zh-CN": {
    "dataAdmin.songs.menu.title": "\u6B4C\u66F2\u7BA1\u7406",
    "dataAdmin.songs.menu.desc": "\u7BA1\u7406\u672C\u5730\u6B4C\u66F2\u8D44\u6E90",
    "dataAdmin.songs.courseZh": "\u4E2D\u6587\u6B4C\u66F2",
    "dataAdmin.songs.courseEn": "\u82F1\u6587\u6B4C\u66F2",
    "dataAdmin.songs.reload": "\u5237\u65B0",
    "dataAdmin.songs.addLocal": "\u65B0\u589E\u6B4C\u66F2",
    "dataAdmin.songs.importOnline": "\u4ECE\u7F51\u7EDC\u5BFC\u5165",
    "dataAdmin.songs.orphansSuffix": "\u4E2A\u6587\u4EF6\u672A\u88AB data.json \u5F15\u7528",
    "dataAdmin.songs.orphanHint": "\u8FD9\u4E9B\u6587\u4EF6\u5B58\u5728\u4E8E\u76EE\u5F55\u4E2D\u4F46\u672A\u5173\u8054\u4EFB\u4F55\u6B4C\u66F2\u6761\u76EE\uFF0C\u53EF\u624B\u52A8\u5220\u9664\u91CA\u653E\u7A7A\u95F4\u3002",
    "dataAdmin.songs.colCategory": "\u5206\u7C7B",
    "dataAdmin.songs.colName": "\u540D\u79F0",
    "dataAdmin.songs.colArtist": "\u6B4C\u624B",
    "dataAdmin.songs.colAudio": "\u97F3\u9891",
    "dataAdmin.songs.colLyric": "\u6B4C\u8BCD",
    "dataAdmin.songs.colActions": "\u64CD\u4F5C",
    "dataAdmin.songs.none": "\u65E0",
    "dataAdmin.songs.has": "\u6709",
    "dataAdmin.songs.fileMissing": "\u6587\u4EF6\u7F3A\u5931",
    "dataAdmin.songs.noArtist": "\u672A\u77E5\u6B4C\u624B",
    "dataAdmin.songs.current": "\u5F53\u524D",
    "dataAdmin.songs.songsUnit": "\u9996\u6B4C\u66F2",
    "dataAdmin.songs.loadFailed": "\u52A0\u8F7D\u6B4C\u66F2\u6570\u636E\u5931\u8D25",
    "dataAdmin.songs.delete": "\u5220\u9664",
    "dataAdmin.songs.deleteEntry": "\u5220\u9664\u6B4C\u66F2\u53CA\u6587\u4EF6",
    "dataAdmin.songs.confirmContent": "\u5C06\u540C\u65F6\u5220\u9664\u5BF9\u5E94\u7684\u97F3\u9891\u548C\u6B4C\u8BCD\u6587\u4EF6\uFF0C\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",
    "dataAdmin.songs.deleteFailed": "\u5220\u9664\u5931\u8D25",
    "dataAdmin.songs.deleted": "\u5DF2\u5220\u9664",
    "dataAdmin.songs.edit": "\u7F16\u8F91",
    "dataAdmin.songs.editTitle": "\u7F16\u8F91\u6B4C\u66F2",
    "dataAdmin.songs.editOk": "\u4FDD\u5B58",
    "dataAdmin.songs.editFailed": "\u4FDD\u5B58\u5931\u8D25",
    "dataAdmin.songs.updated": "\u5DF2\u4FDD\u5B58",
    "dataAdmin.songs.currentAudio": "\u5F53\u524D\u97F3\u9891",
    "dataAdmin.songs.currentLyric": "\u5F53\u524D\u6B4C\u8BCD",
    "dataAdmin.songs.editNote": "\u672A\u91CD\u65B0\u9009\u62E9\u7684\u6587\u4EF6\u4FDD\u6301\u4E0D\u53D8\uFF1B\u66FF\u6362\u6587\u4EF6\u4F1A\u8986\u76D6\u65E7\u6587\u4EF6\u3002",
    "dataAdmin.songs.editLyric": "\u7F16\u8F91\u6B4C\u8BCD",
    "dataAdmin.songs.lyricEditorTitle": "\u7F16\u8F91\u6B4C\u8BCD\uFF08\u7B80\u4F53\u4E2D\u6587\u7FFB\u8BD1\uFF09",
    "dataAdmin.songs.lyricFillZh": "\u6574\u7406\u4E3A :zh \u683C\u5F0F",
    "dataAdmin.songs.lyricSave": "\u4FDD\u5B58\u6B4C\u8BCD",
    "dataAdmin.songs.lyricHint": "\u4FDD\u5B58\u65F6\u4F1A\u81EA\u52A8\u6574\u7406\uFF1A\u5DF2\u6709\u4E2D\u6587\u884C\u8F6C\u6210 :zh\uFF0C\u7F3A\u7FFB\u8BD1\u7684\u82F1\u6587\u884C\u8865\u7A7A :zh\uFF1B\u4E0D\u4F1A\u81EA\u52A8\u7FFB\u8BD1\u3002",
    "dataAdmin.songs.lyricReadFailed": "\u8BFB\u53D6\u6B4C\u8BCD\u5931\u8D25",
    "dataAdmin.songs.lyricSaveFailed": "\u4FDD\u5B58\u6B4C\u8BCD\u5931\u8D25",
    "dataAdmin.songs.addTitle": "\u6DFB\u52A0\u672C\u5730\u6B4C\u66F2",
    "dataAdmin.songs.addOk": "\u6DFB\u52A0",
    "dataAdmin.songs.categoryLabel": "\u5206\u7C7B",
    "dataAdmin.songs.pickCategory": "\u8BF7\u9009\u62E9\u5206\u7C7B",
    "dataAdmin.songs.categoryPlaceholder": "\u9009\u62E9\u6216\u641C\u7D22\u5206\u7C7B",
    "dataAdmin.songs.nameLabel": "\u6B4C\u66F2\u540D",
    "dataAdmin.songs.fillName": "\u8BF7\u8F93\u5165\u6B4C\u66F2\u540D",
    "dataAdmin.songs.enLabel": "\u82F1\u6587\u540D",
    "dataAdmin.songs.enPlaceholder": "\u9009\u586B\uFF1A\u6709\u5B98\u65B9\u82F1\u6587\u540D\u65F6\u586B\u5199\uFF0C\u53EF\u7559\u7A7A",
    "dataAdmin.songs.fillEn": "\u8BF7\u8F93\u5165\u82F1\u6587\u540D",
    "dataAdmin.songs.artistLabel": "\u6B4C\u624B",
    "dataAdmin.songs.fillArtist": "\u8BF7\u8F93\u5165\u6B4C\u624B\u540D",
    "dataAdmin.songs.artistPlaceholder": "\u672A\u77E5\u6B4C\u624B",
    "dataAdmin.songs.pickAudio": "\u9009\u62E9\u97F3\u9891\u6587\u4EF6",
    "dataAdmin.songs.pickLyric": "\u9009\u62E9\u6B4C\u8BCD\u6587\u4EF6",
    "dataAdmin.songs.notSelectedRequired": "\u672A\u9009\u62E9\uFF08\u5FC5\u9009\uFF09",
    "dataAdmin.songs.notSelectedOptional": "\u672A\u9009\u62E9\uFF08\u53EF\u9009\uFF09",
    "dataAdmin.songs.audioRequired": "\u8BF7\u9009\u62E9\u97F3\u9891\u6587\u4EF6",
    "dataAdmin.songs.addFailed": "\u6DFB\u52A0\u5931\u8D25",
    "dataAdmin.songs.added": "\u5DF2\u6DFB\u52A0",
    "dataAdmin.songs.copyNote": "\u6587\u4EF6\u5C06\u88AB\u590D\u5236\u5230 openEDU \u4ED3\u5E93\u76EE\u5F55\u5E76\u5199\u5165 data.json\u3002",
    "dataAdmin.songs.import.title": "\u4ECE\u7F51\u7EDC\u5BFC\u5165\u6B4C\u66F2",
    "dataAdmin.songs.import.searchPlaceholder": "\u8F93\u5165\u6B4C\u540D\u6216\u6B4C\u624B\u641C\u7D22",
    "dataAdmin.songs.import.search": "\u641C\u7D22",
    "dataAdmin.songs.import.searching": "\u641C\u7D22\u4E2D...",
    "dataAdmin.songs.import.popularSingers": "\u70ED\u95E8\u6B4C\u624B",
    "dataAdmin.songs.import.noResult": "\u672A\u627E\u5230\u76F8\u5173\u6B4C\u66F2",
    "dataAdmin.songs.import.import": "\u5BFC\u5165",
    "dataAdmin.songs.import.importing": "\u5BFC\u5165\u4E2D...",
    "dataAdmin.songs.import.imported": "\u5BFC\u5165\u6210\u529F",
    "dataAdmin.songs.import.importFailed": "\u5BFC\u5165\u5931\u8D25",
    "dataAdmin.songs.import.selectCategory": "\u9009\u62E9\u5206\u7C7B",
    "dataAdmin.songs.import.categoryPlaceholder": "\u9009\u62E9\u6216\u8F93\u5165\u5206\u7C7B",
    "dataAdmin.songs.import.audioMissing": "\u672A\u83B7\u53D6\u5230\u97F3\u9891\u5730\u5740",
    "dataAdmin.songs.import.alreadyExists": "\u8BE5\u6B4C\u66F2\u5DF2\u5B58\u5728",
    "dataAdmin.songs.import.fillAll": "\u8BF7\u586B\u5199\u5B8C\u6574\u4FE1\u606F",
    "dataAdmin.songs.filterSinger": "\u6309\u6B4C\u624B\u7B5B\u9009",
    "dataAdmin.songs.filterSingerPlaceholder": "\u9009\u62E9\u6B4C\u624B",
    "dataAdmin.songs.filterCategory": "\u6309\u5206\u7C7B\u7B5B\u9009",
    "dataAdmin.songs.import.preview": "\u9884\u89C8",
    "dataAdmin.songs.import.back": "\u8FD4\u56DE",
    "dataAdmin.songs.import.audioPreview": "\u97F3\u9891\u9884\u89C8",
    "dataAdmin.songs.import.lyricsPreview": "\u6B4C\u8BCD\u9884\u89C8",
    "dataAdmin.songs.import.lyricsSource": "\u6B4C\u8BCD\u6765\u6E90",
    "dataAdmin.songs.import.sourceGequhai": "\u6B4C\u66F2\u6D77",
    "dataAdmin.songs.import.sourceLrclib": "LRCLIB",
    "dataAdmin.songs.import.sourceNone": "\u672A\u627E\u5230\u540C\u6B65\u6B4C\u8BCD",
    "dataAdmin.songs.import.loading": "\u52A0\u8F7D\u4E2D\u2026",
    "dataAdmin.songs.import.noLyrics": "\u6682\u65E0\u6B4C\u8BCD",
    "dataAdmin.songs.cancel": "\u53D6\u6D88",
    "dataAdmin.videos.menu.title": "\u89C6\u9891\u7BA1\u7406",
    "dataAdmin.videos.menu.desc": "\u7BA1\u7406\u82F1\u6587\u89C6\u9891\u76EE\u5F55\u4E0E\u5B57\u5E55",
    "dataAdmin.videos.loadFailed": "\u89C6\u9891\u76EE\u5F55\u52A0\u8F7D\u5931\u8D25",
    "dataAdmin.videos.problems": "\u90E8\u5206\u7AE0\u8282\u8BFB\u53D6\u5931\u8D25",
    "dataAdmin.videos.current": "\u5F53\u524D\u76EE\u5F55",
    "dataAdmin.videos.videosUnit": "\u6761\u89C6\u9891",
    "dataAdmin.videos.reload": "\u5237\u65B0",
    "dataAdmin.videos.importOnline": "\u4ECE\u7F51\u7EDC\u5BFC\u5165",
    "dataAdmin.videos.filterGrade": "\u6309\u5E74\u7EA7\u7B5B\u9009",
    "dataAdmin.videos.colGrade": "\u5E74\u7EA7",
    "dataAdmin.videos.colSeries": "\u7CFB\u5217 \xB7 \u96C6",
    "dataAdmin.videos.colTitleEn": "\u82F1\u6587\u6807\u9898",
    "dataAdmin.videos.colTitleZh": "\u4E2D\u6587\u6807\u9898",
    "dataAdmin.videos.colDuration": "\u65F6\u957F",
    "dataAdmin.videos.colChannel": "\u9891\u9053",
    "dataAdmin.videos.colTranscript": "\u5B57\u5E55",
    "dataAdmin.videos.colActions": "\u64CD\u4F5C",
    "dataAdmin.videos.hasSubs": "\u6709\u5B57\u5E55",
    "dataAdmin.videos.noSubs": "\u65E0\u5B57\u5E55",
    "dataAdmin.videos.gotLines": "\u5DF2\u6293\u53D6\u53F0\u8BCD",
    "dataAdmin.videos.fetchSubs": "\u6293\u5B57\u5E55",
    "dataAdmin.videos.subsFailed": "\u6293\u5B57\u5E55\u5931\u8D25",
    "dataAdmin.videos.edit": "\u7F16\u8F91",
    "dataAdmin.videos.editTitle": "\u7F16\u8F91\u89C6\u9891",
    "dataAdmin.videos.editOk": "\u4FDD\u5B58",
    "dataAdmin.videos.editFailed": "\u4FDD\u5B58\u5931\u8D25",
    "dataAdmin.videos.updated": "\u5DF2\u4FDD\u5B58",
    "dataAdmin.videos.fillTitleEn": "\u8BF7\u8F93\u5165\u82F1\u6587\u6807\u9898",
    "dataAdmin.videos.seriesLabel": "\u7CFB\u5217",
    "dataAdmin.videos.episodeLabel": "\u96C6\u6570",
    "dataAdmin.videos.delete": "\u5220\u9664",
    "dataAdmin.videos.deleteEntry": "\u5220\u9664\u6761\u76EE\u53CA\u53F0\u8BCD",
    "dataAdmin.videos.confirmContent": "\u5C06\u4ECE\u76EE\u5F55\u79FB\u9664\u8BE5\u89C6\u9891\uFF0C\u5E76\u5220\u9664\u5DF2\u6293\u53D6\u7684\u53F0\u8BCD\u6587\u4EF6\u3002",
    "dataAdmin.videos.deleteFailed": "\u5220\u9664\u5931\u8D25",
    "dataAdmin.videos.deleted": "\u5DF2\u5220\u9664",
    "dataAdmin.videos.import.title": "\u4ECE\u7F51\u7EDC\u5BFC\u5165\u89C6\u9891",
    "dataAdmin.videos.import.hotSeries": "\u70ED\u95E8\u7CFB\u5217\uFF08\u70B9\u4E00\u4E0B\u5C31\u641C\uFF09",
    "dataAdmin.videos.import.searchPlaceholder": "\u8F93\u5165\u7CFB\u5217\u540D\u6216\u5173\u952E\u8BCD",
    "dataAdmin.videos.import.search": "\u641C\u7D22",
    "dataAdmin.videos.import.noResult": "\u6CA1\u6709\u641C\u5230\u7ED3\u679C",
    "dataAdmin.videos.import.empty": "\u6682\u65E0\u641C\u7D22\u7ED3\u679C",
    "dataAdmin.videos.import.colVideo": "\u89C6\u9891",
    "dataAdmin.videos.import.colDuration": "\u65F6\u957F",
    "dataAdmin.videos.import.colActions": "\u64CD\u4F5C",
    "dataAdmin.videos.import.unknown": "\u672A\u77E5",
    "dataAdmin.videos.import.open": "\u6253\u5F00",
    "dataAdmin.videos.import.import": "\u5BFC\u5165",
    "dataAdmin.videos.import.save": "\u4FDD\u5B58",
    "dataAdmin.videos.import.gradeLabel": "\u5E74\u7EA7",
    "dataAdmin.videos.import.gradePlaceholder": "\u9009\u62E9\u5E74\u7EA7",
    "dataAdmin.videos.import.needGrade": "\u8BF7\u9009\u62E9\u5E74\u7EA7",
    "dataAdmin.videos.import.titleEnLabel": "\u82F1\u6587\u6807\u9898",
    "dataAdmin.videos.import.needTitleEn": "\u8BF7\u8F93\u5165\u82F1\u6587\u6807\u9898",
    "dataAdmin.videos.import.titleZhLabel": "\u4E2D\u6587\u6807\u9898",
    "dataAdmin.videos.import.seriesLabel": "\u7CFB\u5217",
    "dataAdmin.videos.import.fetchSubs": "\u4FDD\u5B58\u540E\u7ACB\u523B\u6293\u53D6\u82F1\u6587\u5B57\u5E55",
    "dataAdmin.videos.import.durationPrefix": "\u65F6\u957F",
    "dataAdmin.videos.import.saved": "\u5BFC\u5165\u6210\u529F",
    "dataAdmin.videos.import.noSubsHint": "\u672A\u6293\u53D6\u5B57\u5E55",
    "dataAdmin.videos.batchFetchSubs": "\u6293\u9009\u4E2D\u5B57\u5E55",
    "dataAdmin.videos.itemsUnit": "\u6761",
    "dataAdmin.videos.batchFetching": "\u6293\u53D6\u4E2D",
    "dataAdmin.videos.batchDone": "\u6279\u91CF\u6293\u53D6\u5B8C\u6210",
    "dataAdmin.images.menu.title": "\u5355\u8BCD\u914D\u56FE",
    "dataAdmin.images.menu.desc": "\u7BA1\u7406\u5355\u8BCD\u914D\u56FE\u4E0E\u7F29\u7565\u56FE",
    "dataAdmin.images.loadFailed": "\u914D\u56FE\u6570\u636E\u52A0\u8F7D\u5931\u8D25",
    "dataAdmin.images.problemsSuffix": "\u4E2A\u7AE0\u8282\u8BFB\u53D6\u5931\u8D25",
    "dataAdmin.images.allChapters": "\u5168\u90E8\u5E74\u7EA7",
    "dataAdmin.images.filterNoThumb": "\u7F3A\u7F29\u7565\u56FE\uFF08\u4F18\u5148\u5904\u7406\uFF09",
    "dataAdmin.images.filterNoImage": "\u7F3A\u539F\u56FE",
    "dataAdmin.images.filterOk": "\u539F\u56FE+\u7F29\u7565\u56FE\u9F50\u5168",
    "dataAdmin.images.filterAll": "\u5168\u90E8\u72B6\u6001",
    "dataAdmin.images.searchPlaceholder": "\u641C\u4E2D\u6587\u540D / English",
    "dataAdmin.images.reload": "\u5237\u65B0",
    "dataAdmin.images.genAllMissing": "\u8865\u9F50\u7F3A\u5931\u7F29\u7565\u56FE",
    "dataAdmin.images.genThumbs": "\u4E3A\u9009\u4E2D\u9879\u751F\u6210",
    "dataAdmin.images.deleteImage": "\u5220\u9664\u9009\u4E2D\u914D\u56FE",
    "dataAdmin.images.generating": "\u751F\u6210\u4E2D",
    "dataAdmin.images.usedOriginal": "\u5DF2\u7528\u539F\u56FE\uFF08\u66F4\u5C0F\uFF09",
    "dataAdmin.images.saved": "\u5DF2\u4FDD\u5B58",
    "dataAdmin.images.generateFailed": "\u751F\u6210\u5931\u8D25",
    "dataAdmin.images.hasThumbs": "\u5F20\u7F29\u7565\u56FE",
    "dataAdmin.images.total": "\u5171",
    "dataAdmin.images.items": "\u4E2A\u8BCD",
    "dataAdmin.images.filtered": "\u7B5B\u9009\u540E",
    "dataAdmin.images.selected": "\u9009\u4E2D",
    "dataAdmin.images.thumbNote": "\u7F29\u7565\u56FE\u6309\u6587\u4EF6\u53BB\u91CD\u7EDF\u8BA1",
    "dataAdmin.images.colChapter": "\u5E74\u7EA7",
    "dataAdmin.images.colName": "\u4E2D\u6587\u540D",
    "dataAdmin.images.colFile": "\u56FE\u7247\u6587\u4EF6",
    "dataAdmin.images.colOriginal": "\u539F\u56FE",
    "dataAdmin.images.colThumb": "\u7F29\u7565\u56FE",
    "dataAdmin.images.colActions": "\u64CD\u4F5C",
    "dataAdmin.images.missing": "\u7F3A",
    "dataAdmin.images.replace": "\u66FF\u6362",
    "dataAdmin.images.overwrite": "\u8986\u76D6",
    "dataAdmin.images.overwriteAskPrefix": "\u5DF2\u6709\u914D\u56FE\uFF0C\u8986\u76D6",
    "dataAdmin.images.overwriteAskSuffix": "\u7684\u56FE\uFF1F",
    "dataAdmin.images.import": "\u914D\u56FE",
    "dataAdmin.images.imported": "\u5DF2\u5BFC\u5165",
    "dataAdmin.images.importFailed": "\u5BFC\u5165\u5931\u8D25",
    "dataAdmin.images.genThumb": "\u751F\u6210\u7F29\u7565\u56FE",
    "dataAdmin.images.delete": "\u5220\u9664",
    "dataAdmin.images.deleteAskPrefix": "\u5220\u9664",
    "dataAdmin.images.deleteAskSuffix": "\u7684\u914D\u56FE\uFF1F",
    "dataAdmin.images.deleteAskDesc": "\u539F\u56FE\u548C\u7F29\u7565\u56FE\u90FD\u4F1A\u5220\u9664\u3002",
    "dataAdmin.images.deleted": "\u5DF2\u5220\u9664",
    "dataAdmin.images.noImageSuffix": "\u4E2A\u672C\u6765\u5C31\u6CA1\u6709\u56FE",
    "dataAdmin.images.failed": "\u5931\u8D25",
    "dataAdmin.images.generated": "\u5DF2\u751F\u6210",
    "dataAdmin.images.imagesUnit": "\u5F20",
    "dataAdmin.images.copiedNote": "\u5F20\u76F4\u63A5\u7528\u539F\u56FE",
    "dataAdmin.voice.project": "\u9879\u76EE",
    "dataAdmin.voice.allChapters": "\u5168\u90E8\u7AE0\u8282",
    "dataAdmin.voice.filterAll": "\u5168\u90E8\u72B6\u6001",
    "dataAdmin.voice.filterPending": "\u5F85\u751F\u6210",
    "dataAdmin.voice.filterPartial": "\u90E8\u5206",
    "dataAdmin.voice.filterDone": "\u5DF2\u751F\u6210",
    "dataAdmin.voice.zhVoice": "\u4E2D\u6587\u97F3\u8272",
    "dataAdmin.voice.yueVoice": "\u7CA4\u8BED\u97F3\u8272",
    "dataAdmin.voice.genYue": "\u7CA4",
    "dataAdmin.voice.enVoice": "\u82F1\u6587\u97F3\u8272",
    "dataAdmin.voice.refreshVoices": "\u5237\u65B0\u97F3\u8272",
    "dataAdmin.voice.refreshingVoices": "\u6B63\u5728\u4ECE\u4E91\u7AEF\u62C9\u53D6\u97F3\u8272...",
    "dataAdmin.voice.voicesRefreshed": "\u4E91\u7AEF\u97F3\u8272\u5DF2\u5237\u65B0",
    "dataAdmin.voice.selectAll": "\u5168\u9009",
    "dataAdmin.voice.deselectAll": "\u5168\u4E0D\u9009",
    "dataAdmin.voice.checkAllZh": "\u5168\u9009\u4E2D",
    "dataAdmin.voice.checkAllEn": "\u5168\u9009\u82F1",
    "dataAdmin.voice.checkAllYue": "\u5168\u9009\u7CA4",
    "dataAdmin.voice.generate": "\u751F\u6210\u9009\u4E2D",
    "dataAdmin.voice.cancel": "\u53D6\u6D88",
    "dataAdmin.voice.cancelling": "\u6B63\u5728\u53D6\u6D88...",
    "dataAdmin.voice.force": "\u5F3A\u5236\u91CD\u751F\u6210",
    "dataAdmin.voice.generateDone": "\u751F\u6210\u5B8C\u6210",
    "dataAdmin.voice.generateFailed": "\u751F\u6210\u5931\u8D25",
    "dataAdmin.voice.skipped": "\u8DF3\u8FC7",
    "dataAdmin.voice.generating": "\u751F\u6210\u4E2D",
    "dataAdmin.voice.noTasks": "\u6CA1\u6709\u53EF\u751F\u6210\u7684\u52FE\u9009\u9879",
    "dataAdmin.voice.chapter": "\u7AE0\u8282",
    "dataAdmin.voice.type": "\u7C7B\u578B",
    "dataAdmin.voice.partTitle": "\u6807\u9898",
    "dataAdmin.voice.partContent": "\u6B63\u6587",
    "dataAdmin.voice.zh": "\u4E2D\u6587",
    "dataAdmin.voice.en": "\u82F1\u6587",
    "dataAdmin.voice.genZh": "\u4E2D\u6587",
    "dataAdmin.voice.genEn": "\u82F1\u6587",
    "dataAdmin.voice.status": "\u72B6\u6001",
    "dataAdmin.voice.stDone": "\u5DF2\u751F\u6210",
    "dataAdmin.voice.stPartial": "\u90E8\u5206",
    "dataAdmin.voice.stPending": "\u5F85\u751F\u6210",
    "dataAdmin.voice.none": "\uFF08\u65E0\uFF09",
    "dataAdmin.voice.noText": "\u8BE5\u6761\u6CA1\u6709\u5BF9\u5E94\u6587\u672C",
    "dataAdmin.voice.previewZh": "\u8BD5\u542C\u666E\u901A\u8BDD",
    "dataAdmin.voice.previewEn": "\u8BD5\u542C\u82F1\u6587",
    "dataAdmin.voice.previewYue": "\u8BD5\u542C\u7CA4\u8BED\uFF08zh-HK \u97F3\u8272\u5373\u65F6\u5408\u6210\uFF09",
    "dataAdmin.voice.previewFailed": "\u8BD5\u542C\u5931\u8D25",
    "dataAdmin.voice.loadFailed": "\u9879\u76EE\u52A0\u8F7D\u5931\u8D25",
    "dataAdmin.voice.noProjects": "\u672A\u627E\u5230\u53EF\u7528\u9879\u76EE\uFF08\u9700 EnglishShorts / BasicEnglish300 / KnowledgeBase \u7684 data.json\uFF09",
    "dataAdmin.voice.itemUnit": "\u6761",
    "dataAdmin.voice.chapterUnit": "\u7AE0",
    "dataAdmin.voice.ready": "\u5C31\u7EEA",
    "dataAdmin.phone.saveDir": "\u4FDD\u5B58\u76EE\u5F55",
    "dataAdmin.phone.pickDir": "\u9009\u62E9\u76EE\u5F55",
    "dataAdmin.phone.openDir": "\u6253\u5F00\u76EE\u5F55",
    "dataAdmin.phone.received": "\u6536\u5230\u6587\u4EF6",
    "dataAdmin.phone.colName": "\u6587\u4EF6\u540D",
    "dataAdmin.phone.colSize": "\u5927\u5C0F",
    "dataAdmin.phone.colTime": "\u65F6\u95F4",
    "dataAdmin.phone.colAction": "\u64CD\u4F5C",
    "dataAdmin.phone.tabFiles": "\u6587\u4EF6\u4F20\u8F93",
    "dataAdmin.phone.empty": "\u8FD8\u6CA1\u6709\u6536\u5230\u6587\u4EF6",
    "dataAdmin.phone.preview": "\u9884\u89C8",
    "dataAdmin.phone.previewOther": "\u6B64\u683C\u5F0F\u4E0D\u652F\u6301\u5185\u5D4C\u9884\u89C8\uFF0C\u53EF\u7528\u7CFB\u7EDF\u9ED8\u8BA4\u7A0B\u5E8F\u6253\u5F00",
    "dataAdmin.phone.openWithSystem": "\u7528\u7CFB\u7EDF\u7A0B\u5E8F\u6253\u5F00",
    "dataAdmin.phone.close": "\u5173\u95ED",
    "dataAdmin.phone.previewFail": "\u9884\u89C8\u5931\u8D25",
    "dataAdmin.phone.refresh": "\u5237\u65B0",
    "dataAdmin.phone.emptyDir": "\u76EE\u5F55\u91CC\u8FD8\u6CA1\u6709\u6587\u4EF6",
    "dataAdmin.phone.extractTitle": "\u6587\u5B57\u652B\u53D6",
    "dataAdmin.phone.extract": "\u5F00\u59CB\u63D0\u53D6",
    "dataAdmin.phone.extractBusy": "\u63D0\u53D6\u4E2D\u2026",
    "dataAdmin.phone.extractDone": "\u652B\u53D6\u5B8C\u6210",
    "dataAdmin.phone.noImageSelected": "\u8BF7\u5148\u52FE\u9009\u8981\u505A\u6587\u5B57\u652B\u53D6\u7684\u56FE\u7247\u6587\u4EF6",
    "dataAdmin.phone.cropRegion": "\u6846\u9009\u533A\u57DF",
    "dataAdmin.phone.cropTitle": "\u6846\u9009\u8BC6\u522B\u533A\u57DF",
    "dataAdmin.phone.cropHint": "\u5728\u56FE\u7247\u4E0A\u62D6\u52A8\u9009\u62E9\u6B63\u6587\uFF0C\u70B9\u300C\u4F7F\u7528\u6846\u9009\u300D\u540E\u53EA\u5BF9\u6846\u5185\u6587\u5B57\u8BC6\u522B",
    "dataAdmin.phone.cropUse": "\u4F7F\u7528\u6846\u9009",
    "dataAdmin.phone.cropClear": "\u6E05\u9664\u6846\u9009",
    "dataAdmin.phone.cropApplied": "\u5DF2\u6846\u9009",
    "dataAdmin.phone.jsonTitle": "\u652B\u53D6\u7ED3\u679C",
    "dataAdmin.phone.jsonEmpty": "\u8FD8\u6CA1\u6709\u5185\u5BB9\u3002\u9009\u4E66\u52A0\u8F7D\u73B0\u6709\u5185\u5BB9\uFF0C\u6216\u52FE\u9009\u56FE\u7247\u63D0\u53D6\u2014\u2014\u63D0\u53D6\u7ED3\u679C\u4F1A\u8FFD\u52A0\u5230\u73B0\u6709\u5185\u5BB9\u540E\u9762",
    "dataAdmin.phone.tabContent": "content JSON\uFF08\u8BFE\u7A0B\u5185\u5BB9\uFF09",
    "dataAdmin.phone.tabData": "data.json \u7AE0\u8282\u7247\u6BB5",
    "dataAdmin.phone.dataEmpty": "\u8FD8\u6CA1\u6709\u652B\u53D6\u7ED3\u679C\u3002\u8FD9\u4E2A\u7247\u6BB5\u8FFD\u52A0\u5230 data/Books/data.json \u7684 books \u91CC",
    "dataAdmin.phone.saveJson": "\u4FDD\u5B58 JSON",
    "dataAdmin.phone.jsonSaved": "\u5DF2\u4FDD\u5B58",
    "dataAdmin.phone.saveFail": "\u4FDD\u5B58\u5931\u8D25",
    "dataAdmin.phone.zoomEdit": "\u653E\u5927\u7F16\u8F91",
    "dataAdmin.phone.pickBook": "\u9009\u62E9\u4E66",
    "dataAdmin.phone.bookLoaded": "\u5DF2\u52A0\u8F7D\u8BFE\u7A0B\u5185\u5BB9",
    "dataAdmin.phone.newBook": "\u65B0\u4E66",
    "dataAdmin.phone.noLibrary": "\u672A\u627E\u5230\u8BFE\u7A0B\u5E93\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u91CC\u914D\u7F6E\u8BFE\u7A0B\u6570\u636E\u76EE\u5F55\uFF08img-library/openEDU\uFF09",
    "dataAdmin.phone.loadOverwrite": "\u52A0\u8F7D\u5C06\u8986\u76D6\u5F53\u524D\u7F16\u8F91",
    "dataAdmin.phone.loadOverwriteHint": "\u7F16\u8F91\u6846\u91CC\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u52A0\u8F7D\u6240\u9009\u4E66\u7684\u5185\u5BB9\u4F1A\u8986\u76D6\u5B83\u4EEC\u3002\u7EE7\u7EED\u5417\uFF1F",
    "dataAdmin.phone.continueLoad": "\u7EE7\u7EED\u52A0\u8F7D",
    "dataAdmin.phone.cancel": "\u53D6\u6D88",
    "dataAdmin.oneDrive.title": "OneDrive \u8D44\u6599\u6D4F\u89C8",
    "dataAdmin.oneDrive.root": "\u76EE\u5F55",
    "dataAdmin.oneDrive.chooseRoot": "\u66F4\u6539\u76EE\u5F55",
    "dataAdmin.oneDrive.refresh": "\u5237\u65B0",
    "dataAdmin.oneDrive.search": "\u641C\u7D22\u6587\u4EF6\u6216\u6587\u4EF6\u5939",
    "dataAdmin.oneDrive.empty": "\u6B64\u6587\u4EF6\u5939\u4E3A\u7A7A",
    "dataAdmin.oneDrive.loadFailed": "\u52A0\u8F7D\u5931\u8D25",
    "dataAdmin.oneDrive.openExternal": "\u6253\u5F00",
    "dataAdmin.oneDrive.reveal": "\u5B9A\u4F4D",
    "dataAdmin.oneDrive.preview": "\u9884\u89C8",
    "dataAdmin.oneDrive.close": "\u5173\u95ED",
    "dataAdmin.oneDrive.back": "\u8FD4\u56DE\u4E0A\u4E00\u7EA7",
    "dataAdmin.oneDrive.rootInvalid": "OneDrive \u76EE\u5F55\u4E0D\u5B58\u5728\uFF0C\u8BF7\u68C0\u67E5 .env \u7684 ONEDRIVE_ROOT",
    "dataAdmin.oneDrive.items": "\u9879",
    "dataAdmin.oneDrive.file": "\u6587\u4EF6",
    "dataAdmin.oneDrive.folder": "\u6587\u4EF6\u5939",
    "dataAdmin.oneDrive.readFailed": "\u9884\u89C8\u5931\u8D25",
    "dataAdmin.oneDrive.openFailed": "\u6253\u5F00\u5931\u8D25",
    "dataAdmin.oneDrive.rootChanged": "\u76EE\u5F55\u5DF2\u66F4\u6539\uFF08\u91CD\u542F\u540E\u6062\u590D .env \u914D\u7F6E\uFF09"
  },
  "zh-TW": {
    "dataAdmin.songs.menu.title": "\u6B4C\u66F2\u7BA1\u7406",
    "dataAdmin.songs.menu.desc": "\u7BA1\u7406\u672C\u6A5F\u6B4C\u66F2\u8CC7\u6E90",
    "dataAdmin.songs.courseZh": "\u4E2D\u6587\u6B4C\u66F2",
    "dataAdmin.songs.courseEn": "\u82F1\u6587\u6B4C\u66F2",
    "dataAdmin.songs.reload": "\u5237\u65B0",
    "dataAdmin.songs.addLocal": "\u65B0\u589E\u6B4C\u66F2",
    "dataAdmin.songs.importOnline": "\u5F9E\u7DB2\u8DEF\u532F\u5165",
    "dataAdmin.songs.orphansSuffix": "\u500B\u6A94\u6848\u672A\u88AB data.json \u5F15\u7528",
    "dataAdmin.songs.orphanHint": "\u9019\u4E9B\u6A94\u6848\u5B58\u5728\u65BC\u76EE\u9304\u4E2D\u4F46\u672A\u95DC\u806F\u4EFB\u4F55\u6B4C\u66F2\u689D\u76EE\uFF0C\u53EF\u624B\u52D5\u522A\u9664\u91CB\u653E\u7A7A\u9593\u3002",
    "dataAdmin.songs.colCategory": "\u5206\u985E",
    "dataAdmin.songs.colName": "\u540D\u7A31",
    "dataAdmin.songs.colArtist": "\u6B4C\u624B",
    "dataAdmin.songs.colAudio": "\u97F3\u8A0A",
    "dataAdmin.songs.colLyric": "\u6B4C\u8A5E",
    "dataAdmin.songs.colActions": "\u64CD\u4F5C",
    "dataAdmin.songs.none": "\u7121",
    "dataAdmin.songs.has": "\u6709",
    "dataAdmin.songs.fileMissing": "\u6A94\u6848\u7F3A\u5931",
    "dataAdmin.songs.noArtist": "\u672A\u77E5\u6B4C\u624B",
    "dataAdmin.songs.current": "\u76EE\u524D",
    "dataAdmin.songs.songsUnit": "\u9996\u6B4C\u66F2",
    "dataAdmin.songs.loadFailed": "\u8F09\u5165\u6B4C\u66F2\u8CC7\u6599\u5931\u6557",
    "dataAdmin.songs.delete": "\u522A\u9664",
    "dataAdmin.songs.deleteEntry": "\u522A\u9664\u6B4C\u66F2\u53CA\u6A94\u6848",
    "dataAdmin.songs.confirmContent": "\u5C07\u540C\u6642\u522A\u9664\u5C0D\u61C9\u7684\u97F3\u8A0A\u548C\u6B4C\u8A5E\u6A94\u6848\uFF0C\u64CD\u4F5C\u4E0D\u53EF\u5FA9\u539F\u3002",
    "dataAdmin.songs.deleteFailed": "\u522A\u9664\u5931\u6557",
    "dataAdmin.songs.deleted": "\u5DF2\u522A\u9664",
    "dataAdmin.songs.edit": "\u7DE8\u8F2F",
    "dataAdmin.songs.editTitle": "\u7DE8\u8F2F\u6B4C\u66F2",
    "dataAdmin.songs.editOk": "\u5132\u5B58",
    "dataAdmin.songs.editFailed": "\u5132\u5B58\u5931\u6557",
    "dataAdmin.songs.updated": "\u5DF2\u5132\u5B58",
    "dataAdmin.songs.currentAudio": "\u76EE\u524D\u97F3\u8A0A",
    "dataAdmin.songs.currentLyric": "\u76EE\u524D\u6B4C\u8A5E",
    "dataAdmin.songs.editNote": "\u672A\u91CD\u65B0\u9078\u64C7\u7684\u6A94\u6848\u4FDD\u6301\u4E0D\u8B8A\uFF1B\u66FF\u63DB\u6A94\u6848\u6703\u8986\u84CB\u820A\u6A94\u6848\u3002",
    "dataAdmin.songs.editLyric": "\u7DE8\u8F2F\u6B4C\u8A5E",
    "dataAdmin.songs.lyricEditorTitle": "\u7DE8\u8F2F\u6B4C\u8A5E\uFF08\u7C21\u9AD4\u4E2D\u6587\u7FFB\u8B6F\uFF09",
    "dataAdmin.songs.lyricFillZh": "\u6574\u7406\u70BA :zh \u683C\u5F0F",
    "dataAdmin.songs.lyricSave": "\u5132\u5B58\u6B4C\u8A5E",
    "dataAdmin.songs.lyricHint": "\u5132\u5B58\u6642\u6703\u81EA\u52D5\u6574\u7406\uFF1A\u5DF2\u6709\u4E2D\u6587\u884C\u8F49\u6210 :zh\uFF0C\u7F3A\u7FFB\u8B6F\u7684\u82F1\u6587\u884C\u88DC\u4E0A :zh \u7A7A\u884C\uFF1B\u4E0D\u6703\u81EA\u52D5\u7FFB\u8B6F\u3002",
    "dataAdmin.songs.lyricReadFailed": "\u8B80\u53D6\u6B4C\u8A5E\u5931\u6557",
    "dataAdmin.songs.lyricSaveFailed": "\u5132\u5B58\u6B4C\u8A5E\u5931\u6557",
    "dataAdmin.songs.addTitle": "\u65B0\u589E\u6B4C\u66F2",
    "dataAdmin.songs.addOk": "\u65B0\u589E",
    "dataAdmin.songs.categoryLabel": "\u5206\u985E",
    "dataAdmin.songs.pickCategory": "\u8ACB\u9078\u64C7\u5206\u985E",
    "dataAdmin.songs.categoryPlaceholder": "\u9078\u64C7\u6216\u641C\u5C0B\u5206\u985E",
    "dataAdmin.songs.nameLabel": "\u6B4C\u66F2\u540D",
    "dataAdmin.songs.fillName": "\u8ACB\u8F38\u5165\u6B4C\u66F2\u540D",
    "dataAdmin.songs.enLabel": "\u82F1\u6587\u540D",
    "dataAdmin.songs.enPlaceholder": "\u9078\u586B\uFF1A\u6709\u5B98\u65B9\u82F1\u6587\u540D\u6642\u586B\u5BEB\uFF0C\u53EF\u7559\u7A7A",
    "dataAdmin.songs.fillEn": "\u8ACB\u8F38\u5165\u82F1\u6587\u540D",
    "dataAdmin.songs.artistLabel": "\u6B4C\u624B",
    "dataAdmin.songs.fillArtist": "\u8ACB\u8F38\u5165\u6B4C\u624B\u540D",
    "dataAdmin.songs.artistPlaceholder": "\u672A\u77E5\u6B4C\u624B",
    "dataAdmin.songs.pickAudio": "\u9078\u64C7\u97F3\u8A0A\u6A94\u6848",
    "dataAdmin.songs.pickLyric": "\u9078\u64C7\u6B4C\u8A5E\u6A94\u6848",
    "dataAdmin.songs.notSelectedRequired": "\u672A\u9078\u64C7\uFF08\u5FC5\u9078\uFF09",
    "dataAdmin.songs.notSelectedOptional": "\u672A\u9078\u64C7\uFF08\u53EF\u9078\uFF09",
    "dataAdmin.songs.audioRequired": "\u8ACB\u9078\u64C7\u97F3\u8A0A\u6A94\u6848",
    "dataAdmin.songs.addFailed": "\u65B0\u589E\u5931\u6557",
    "dataAdmin.songs.added": "\u5DF2\u65B0\u589E",
    "dataAdmin.songs.copyNote": "\u6A94\u6848\u5C07\u88AB\u8907\u88FD\u5230 openEDU \u5009\u5EAB\u76EE\u9304\u4E26\u5BEB\u5165 data.json\u3002",
    "dataAdmin.songs.import.preview": "\u9810\u89BD",
    "dataAdmin.songs.import.back": "\u8FD4\u56DE",
    "dataAdmin.songs.import.audioPreview": "\u97F3\u8A0A\u9810\u89BD",
    "dataAdmin.songs.import.lyricsPreview": "\u6B4C\u8A5E\u9810\u89BD",
    "dataAdmin.songs.import.lyricsSource": "\u6B4C\u8A5E\u4F86\u6E90",
    "dataAdmin.songs.import.sourceGequhai": "\u6B4C\u66F2\u6D77",
    "dataAdmin.songs.import.sourceLrclib": "LRCLIB",
    "dataAdmin.songs.import.sourceNone": "\u672A\u627E\u5230\u540C\u6B65\u6B4C\u8A5E",
    "dataAdmin.songs.import.loading": "\u8F09\u5165\u4E2D\u2026",
    "dataAdmin.songs.import.noLyrics": "\u66AB\u7121\u6B4C\u8A5E",
    "dataAdmin.songs.import.title": "\u5F9E\u7DB2\u8DEF\u532F\u5165\u6B4C\u66F2",
    "dataAdmin.songs.import.searchPlaceholder": "\u8F38\u5165\u6B4C\u540D\u6216\u6B4C\u624B\u641C\u5C0B",
    "dataAdmin.songs.import.search": "\u641C\u5C0B",
    "dataAdmin.songs.import.searching": "\u641C\u5C0B\u4E2D...",
    "dataAdmin.songs.import.popularSingers": "\u71B1\u9580\u6B4C\u624B",
    "dataAdmin.songs.import.noResult": "\u672A\u627E\u5230\u76F8\u95DC\u6B4C\u66F2",
    "dataAdmin.songs.import.import": "\u532F\u5165",
    "dataAdmin.songs.import.importing": "\u532F\u5165\u4E2D...",
    "dataAdmin.songs.import.imported": "\u532F\u5165\u6210\u529F",
    "dataAdmin.songs.import.importFailed": "\u532F\u5165\u5931\u6557",
    "dataAdmin.songs.import.selectCategory": "\u9078\u64C7\u5206\u985E",
    "dataAdmin.songs.import.categoryPlaceholder": "\u9078\u64C7\u6216\u8F38\u5165\u5206\u985E",
    "dataAdmin.songs.import.audioMissing": "\u672A\u7372\u53D6\u97F3\u8A0A\u4F4D\u5740",
    "dataAdmin.songs.import.alreadyExists": "\u8A72\u6B4C\u66F2\u5DF2\u5B58\u5728",
    "dataAdmin.songs.import.fillAll": "\u8ACB\u586B\u5BEB\u5B8C\u6574\u8CC7\u8A0A",
    "dataAdmin.songs.filterSinger": "\u6309\u6B4C\u624B\u7BE9\u9078",
    "dataAdmin.songs.filterSingerPlaceholder": "\u9078\u64C7\u6B4C\u624B",
    "dataAdmin.songs.filterCategory": "\u6309\u5206\u985E\u7BE9\u9078",
    "dataAdmin.songs.cancel": "\u53D6\u6D88",
    "dataAdmin.videos.menu.title": "\u5F71\u7247\u7BA1\u7406",
    "dataAdmin.videos.menu.desc": "\u7BA1\u7406\u82F1\u6587\u5F71\u7247\u76EE\u9304\u8207\u5B57\u5E55",
    "dataAdmin.videos.loadFailed": "\u5F71\u7247\u76EE\u9304\u8F09\u5165\u5931\u6557",
    "dataAdmin.videos.problems": "\u90E8\u5206\u7AE0\u7BC0\u8B80\u53D6\u5931\u6557",
    "dataAdmin.videos.current": "\u76EE\u524D\u76EE\u9304",
    "dataAdmin.videos.videosUnit": "\u689D\u5F71\u7247",
    "dataAdmin.videos.reload": "\u91CD\u65B0\u6574\u7406",
    "dataAdmin.videos.importOnline": "\u5F9E\u7DB2\u8DEF\u532F\u5165",
    "dataAdmin.videos.filterGrade": "\u6309\u5E74\u7D1A\u7BE9\u9078",
    "dataAdmin.videos.colGrade": "\u5E74\u7D1A",
    "dataAdmin.videos.colSeries": "\u7CFB\u5217 \xB7 \u96C6",
    "dataAdmin.videos.colTitleEn": "\u82F1\u6587\u6A19\u984C",
    "dataAdmin.videos.colTitleZh": "\u4E2D\u6587\u6A19\u984C",
    "dataAdmin.videos.colDuration": "\u6642\u9577",
    "dataAdmin.videos.colChannel": "\u983B\u9053",
    "dataAdmin.videos.colTranscript": "\u5B57\u5E55",
    "dataAdmin.videos.colActions": "\u64CD\u4F5C",
    "dataAdmin.videos.hasSubs": "\u6709\u5B57\u5E55",
    "dataAdmin.videos.noSubs": "\u7121\u5B57\u5E55",
    "dataAdmin.videos.gotLines": "\u5DF2\u6293\u53D6\u53F0\u8A5E",
    "dataAdmin.videos.fetchSubs": "\u6293\u5B57\u5E55",
    "dataAdmin.videos.subsFailed": "\u6293\u5B57\u5E55\u5931\u6557",
    "dataAdmin.videos.edit": "\u7DE8\u8F2F",
    "dataAdmin.videos.editTitle": "\u7DE8\u8F2F\u5F71\u7247",
    "dataAdmin.videos.editOk": "\u5132\u5B58",
    "dataAdmin.videos.editFailed": "\u5132\u5B58\u5931\u6557",
    "dataAdmin.videos.updated": "\u5DF2\u5132\u5B58",
    "dataAdmin.videos.fillTitleEn": "\u8ACB\u8F38\u5165\u82F1\u6587\u6A19\u984C",
    "dataAdmin.videos.seriesLabel": "\u7CFB\u5217",
    "dataAdmin.videos.episodeLabel": "\u96C6\u6578",
    "dataAdmin.videos.delete": "\u522A\u9664",
    "dataAdmin.videos.deleteEntry": "\u522A\u9664\u689D\u76EE\u53CA\u53F0\u8A5E",
    "dataAdmin.videos.confirmContent": "\u5C07\u5F9E\u76EE\u9304\u79FB\u9664\u8A72\u5F71\u7247\uFF0C\u4E26\u522A\u9664\u5DF2\u6293\u53D6\u7684\u53F0\u8A5E\u6A94\u6848\u3002",
    "dataAdmin.videos.deleteFailed": "\u522A\u9664\u5931\u6557",
    "dataAdmin.videos.deleted": "\u5DF2\u522A\u9664",
    "dataAdmin.videos.import.title": "\u5F9E\u7DB2\u8DEF\u532F\u5165\u5F71\u7247",
    "dataAdmin.videos.import.hotSeries": "\u71B1\u9580\u7CFB\u5217\uFF08\u9EDE\u4E00\u4E0B\u5C31\u641C\uFF09",
    "dataAdmin.videos.import.searchPlaceholder": "\u8F38\u5165\u7CFB\u5217\u540D\u6216\u95DC\u9375\u5B57",
    "dataAdmin.videos.import.search": "\u641C\u5C0B",
    "dataAdmin.videos.import.noResult": "\u6C92\u6709\u641C\u5230\u7D50\u679C",
    "dataAdmin.videos.import.empty": "\u66AB\u7121\u641C\u5C0B\u7D50\u679C",
    "dataAdmin.videos.import.colVideo": "\u5F71\u7247",
    "dataAdmin.videos.import.colDuration": "\u6642\u9577",
    "dataAdmin.videos.import.colActions": "\u64CD\u4F5C",
    "dataAdmin.videos.import.unknown": "\u672A\u77E5",
    "dataAdmin.videos.import.open": "\u958B\u555F",
    "dataAdmin.videos.import.import": "\u532F\u5165",
    "dataAdmin.videos.import.save": "\u5132\u5B58",
    "dataAdmin.videos.import.gradeLabel": "\u5E74\u7D1A",
    "dataAdmin.videos.import.gradePlaceholder": "\u9078\u64C7\u5E74\u7D1A",
    "dataAdmin.videos.import.needGrade": "\u8ACB\u9078\u64C7\u5E74\u7D1A",
    "dataAdmin.videos.import.titleEnLabel": "\u82F1\u6587\u6A19\u984C",
    "dataAdmin.videos.import.needTitleEn": "\u8ACB\u8F38\u5165\u82F1\u6587\u6A19\u984C",
    "dataAdmin.videos.import.titleZhLabel": "\u4E2D\u6587\u6A19\u984C",
    "dataAdmin.videos.import.seriesLabel": "\u7CFB\u5217",
    "dataAdmin.videos.import.fetchSubs": "\u5132\u5B58\u5F8C\u7ACB\u523B\u6293\u53D6\u82F1\u6587\u5B57\u5E55",
    "dataAdmin.videos.import.durationPrefix": "\u6642\u9577",
    "dataAdmin.videos.import.saved": "\u532F\u5165\u6210\u529F",
    "dataAdmin.videos.import.noSubsHint": "\u672A\u6293\u53D6\u5B57\u5E55",
    "dataAdmin.videos.batchFetchSubs": "\u6293\u9078\u4E2D\u5B57\u5E55",
    "dataAdmin.videos.itemsUnit": "\u689D",
    "dataAdmin.videos.batchFetching": "\u6293\u53D6\u4E2D",
    "dataAdmin.videos.batchDone": "\u6279\u6B21\u6293\u53D6\u5B8C\u6210",
    "dataAdmin.images.menu.title": "\u55AE\u5B57\u914D\u5716",
    "dataAdmin.images.menu.desc": "\u7BA1\u7406\u55AE\u5B57\u914D\u5716\u8207\u7E2E\u5716",
    "dataAdmin.images.loadFailed": "\u914D\u5716\u8CC7\u6599\u8F09\u5165\u5931\u6557",
    "dataAdmin.images.problemsSuffix": "\u500B\u7AE0\u7BC0\u8B80\u53D6\u5931\u6557",
    "dataAdmin.images.allChapters": "\u5168\u90E8\u5E74\u7D1A",
    "dataAdmin.images.filterNoThumb": "\u7F3A\u7E2E\u5716\uFF08\u512A\u5148\u8655\u7406\uFF09",
    "dataAdmin.images.filterNoImage": "\u7F3A\u539F\u5716",
    "dataAdmin.images.filterOk": "\u539F\u5716+\u7E2E\u5716\u9F4A\u5168",
    "dataAdmin.images.filterAll": "\u5168\u90E8\u72C0\u614B",
    "dataAdmin.images.searchPlaceholder": "\u641C\u4E2D\u6587\u540D / English",
    "dataAdmin.images.reload": "\u91CD\u65B0\u6574\u7406",
    "dataAdmin.images.genAllMissing": "\u88DC\u9F4A\u7F3A\u5931\u7E2E\u5716",
    "dataAdmin.images.genThumbs": "\u70BA\u9078\u4E2D\u9805\u751F\u6210",
    "dataAdmin.images.deleteImage": "\u522A\u9664\u9078\u4E2D\u914D\u5716",
    "dataAdmin.images.generating": "\u751F\u6210\u4E2D",
    "dataAdmin.images.usedOriginal": "\u5DF2\u7528\u539F\u5716\uFF08\u66F4\u5C0F\uFF09",
    "dataAdmin.images.saved": "\u5DF2\u5132\u5B58",
    "dataAdmin.images.generateFailed": "\u751F\u6210\u5931\u6557",
    "dataAdmin.images.hasThumbs": "\u5F35\u7E2E\u5716",
    "dataAdmin.images.total": "\u5171",
    "dataAdmin.images.items": "\u500B\u8A5E",
    "dataAdmin.images.filtered": "\u7BE9\u9078\u5F8C",
    "dataAdmin.images.selected": "\u9078\u4E2D",
    "dataAdmin.images.thumbNote": "\u7E2E\u5716\u6309\u6A94\u6848\u53BB\u91CD\u7D71\u8A08",
    "dataAdmin.images.colChapter": "\u5E74\u7D1A",
    "dataAdmin.images.colName": "\u4E2D\u6587\u540D",
    "dataAdmin.images.colFile": "\u5716\u7247\u6A94\u6848",
    "dataAdmin.images.colOriginal": "\u539F\u5716",
    "dataAdmin.images.colThumb": "\u7E2E\u5716",
    "dataAdmin.images.colActions": "\u64CD\u4F5C",
    "dataAdmin.images.missing": "\u7F3A",
    "dataAdmin.images.replace": "\u66FF\u63DB",
    "dataAdmin.images.overwrite": "\u8986\u84CB",
    "dataAdmin.images.overwriteAskPrefix": "\u5DF2\u6709\u914D\u5716\uFF0C\u8986\u84CB",
    "dataAdmin.images.overwriteAskSuffix": "\u7684\u5716\uFF1F",
    "dataAdmin.images.import": "\u914D\u5716",
    "dataAdmin.images.imported": "\u5DF2\u532F\u5165",
    "dataAdmin.images.importFailed": "\u532F\u5165\u5931\u6557",
    "dataAdmin.images.genThumb": "\u751F\u6210\u7E2E\u5716",
    "dataAdmin.images.delete": "\u522A\u9664",
    "dataAdmin.images.deleteAskPrefix": "\u522A\u9664",
    "dataAdmin.images.deleteAskSuffix": "\u7684\u914D\u5716\uFF1F",
    "dataAdmin.images.deleteAskDesc": "\u539F\u5716\u548C\u7E2E\u5716\u90FD\u6703\u522A\u9664\u3002",
    "dataAdmin.images.deleted": "\u5DF2\u522A\u9664",
    "dataAdmin.images.noImageSuffix": "\u500B\u672C\u4F86\u5C31\u6C92\u6709\u5716",
    "dataAdmin.images.failed": "\u5931\u6557",
    "dataAdmin.images.generated": "\u5DF2\u751F\u6210",
    "dataAdmin.images.imagesUnit": "\u5F35",
    "dataAdmin.images.copiedNote": "\u5F35\u76F4\u63A5\u7528\u539F\u5716",
    "dataAdmin.voice.project": "\u5C08\u6848",
    "dataAdmin.voice.allChapters": "\u5168\u90E8\u7AE0\u7BC0",
    "dataAdmin.voice.filterAll": "\u5168\u90E8\u72C0\u614B",
    "dataAdmin.voice.filterPending": "\u5F85\u751F\u6210",
    "dataAdmin.voice.filterPartial": "\u90E8\u5206",
    "dataAdmin.voice.filterDone": "\u5DF2\u751F\u6210",
    "dataAdmin.voice.zhVoice": "\u4E2D\u6587\u97F3\u8272",
    "dataAdmin.voice.yueVoice": "\u7CB5\u8A9E\u97F3\u8272",
    "dataAdmin.voice.genYue": "\u7CB5",
    "dataAdmin.voice.enVoice": "\u82F1\u6587\u97F3\u8272",
    "dataAdmin.voice.refreshVoices": "\u91CD\u65B0\u6574\u7406\u97F3\u8272",
    "dataAdmin.voice.refreshingVoices": "\u6B63\u5728\u5F9E\u96F2\u7AEF\u62C9\u53D6\u97F3\u8272...",
    "dataAdmin.voice.voicesRefreshed": "\u96F2\u7AEF\u97F3\u8272\u5DF2\u91CD\u65B0\u6574\u7406",
    "dataAdmin.voice.selectAll": "\u5168\u9078",
    "dataAdmin.voice.deselectAll": "\u5168\u4E0D\u9078",
    "dataAdmin.voice.checkAllZh": "\u5168\u9078\u4E2D",
    "dataAdmin.voice.checkAllEn": "\u5168\u9078\u82F1",
    "dataAdmin.voice.checkAllYue": "\u5168\u9078\u7CB5",
    "dataAdmin.voice.generate": "\u751F\u6210\u9078\u4E2D",
    "dataAdmin.voice.cancel": "\u53D6\u6D88",
    "dataAdmin.voice.cancelling": "\u6B63\u5728\u53D6\u6D88...",
    "dataAdmin.voice.force": "\u5F37\u5236\u91CD\u751F\u6210",
    "dataAdmin.voice.generateDone": "\u751F\u6210\u5B8C\u6210",
    "dataAdmin.voice.generateFailed": "\u751F\u6210\u5931\u6557",
    "dataAdmin.voice.skipped": "\u8DF3\u904E",
    "dataAdmin.voice.generating": "\u751F\u6210\u4E2D",
    "dataAdmin.voice.noTasks": "\u6C92\u6709\u53EF\u751F\u6210\u7684\u52FE\u9078\u9805",
    "dataAdmin.voice.chapter": "\u7AE0\u7BC0",
    "dataAdmin.voice.type": "\u985E\u578B",
    "dataAdmin.voice.partTitle": "\u6A19\u984C",
    "dataAdmin.voice.partContent": "\u6B63\u6587",
    "dataAdmin.voice.zh": "\u4E2D\u6587",
    "dataAdmin.voice.en": "\u82F1\u6587",
    "dataAdmin.voice.genZh": "\u4E2D\u6587",
    "dataAdmin.voice.genEn": "\u82F1\u6587",
    "dataAdmin.voice.status": "\u72C0\u614B",
    "dataAdmin.voice.stDone": "\u5DF2\u751F\u6210",
    "dataAdmin.voice.stPartial": "\u90E8\u5206",
    "dataAdmin.voice.stPending": "\u5F85\u751F\u6210",
    "dataAdmin.voice.none": "\uFF08\u7121\uFF09",
    "dataAdmin.voice.noText": "\u8A72\u689D\u6C92\u6709\u5C0D\u61C9\u6587\u5B57",
    "dataAdmin.voice.previewZh": "\u8A66\u807D\u570B\u8A9E",
    "dataAdmin.voice.previewEn": "\u8A66\u807D\u82F1\u6587",
    "dataAdmin.voice.previewYue": "\u8A66\u807D\u7CB5\u8A9E\uFF08zh-HK \u97F3\u8272\u5373\u6642\u5408\u6210\uFF09",
    "dataAdmin.voice.previewFailed": "\u8A66\u807D\u5931\u6557",
    "dataAdmin.voice.loadFailed": "\u5C08\u6848\u8F09\u5165\u5931\u6557",
    "dataAdmin.voice.noProjects": "\u672A\u627E\u5230\u53EF\u7528\u5C08\u6848\uFF08\u9700 EnglishShorts / BasicEnglish300 / KnowledgeBase \u7684 data.json\uFF09",
    "dataAdmin.voice.itemUnit": "\u689D",
    "dataAdmin.voice.chapterUnit": "\u7AE0",
    "dataAdmin.voice.ready": "\u5C31\u7DD2",
    "dataAdmin.phone.saveDir": "\u5132\u5B58\u76EE\u9304",
    "dataAdmin.phone.pickDir": "\u9078\u64C7\u76EE\u9304",
    "dataAdmin.phone.openDir": "\u958B\u555F\u76EE\u9304",
    "dataAdmin.phone.received": "\u6536\u5230\u6A94\u6848",
    "dataAdmin.phone.colName": "\u6A94\u6848\u540D\u7A31",
    "dataAdmin.phone.colSize": "\u5927\u5C0F",
    "dataAdmin.phone.colTime": "\u6642\u9593",
    "dataAdmin.phone.colAction": "\u64CD\u4F5C",
    "dataAdmin.phone.tabFiles": "\u6A94\u6848\u50B3\u8F38",
    "dataAdmin.phone.empty": "\u9084\u6C92\u6709\u6536\u5230\u6A94\u6848",
    "dataAdmin.phone.preview": "\u9810\u89BD",
    "dataAdmin.phone.previewOther": "\u6B64\u683C\u5F0F\u4E0D\u652F\u63F4\u5167\u5D4C\u9810\u89BD\uFF0C\u53EF\u7528\u7CFB\u7D71\u9810\u8A2D\u7A0B\u5F0F\u958B\u555F",
    "dataAdmin.phone.openWithSystem": "\u7528\u7CFB\u7D71\u7A0B\u5F0F\u958B\u555F",
    "dataAdmin.phone.close": "\u95DC\u9589",
    "dataAdmin.phone.previewFail": "\u9810\u89BD\u5931\u6557",
    "dataAdmin.phone.refresh": "\u91CD\u65B0\u6574\u7406",
    "dataAdmin.phone.emptyDir": "\u76EE\u9304\u88E1\u9084\u6C92\u6709\u6A94\u6848",
    "dataAdmin.phone.extractTitle": "\u6587\u5B57\u64F7\u53D6",
    "dataAdmin.phone.extract": "\u958B\u59CB\u64F7\u53D6",
    "dataAdmin.phone.extractBusy": "\u64F7\u53D6\u4E2D\u2026",
    "dataAdmin.phone.extractDone": "\u64F7\u53D6\u5B8C\u6210",
    "dataAdmin.phone.noImageSelected": "\u8ACB\u5148\u52FE\u9078\u8981\u505A\u6587\u5B57\u64F7\u53D6\u7684\u5716\u7247\u6A94\u6848",
    "dataAdmin.phone.cropRegion": "\u6846\u9078\u5340\u57DF",
    "dataAdmin.phone.cropTitle": "\u6846\u9078\u8FA8\u8B58\u5340\u57DF",
    "dataAdmin.phone.cropHint": "\u5728\u5716\u7247\u4E0A\u62D6\u52D5\u9078\u64C7\u6B63\u6587\uFF0C\u9EDE\u300C\u4F7F\u7528\u6846\u9078\u300D\u5F8C\u53EA\u5C0D\u6846\u5167\u6587\u5B57\u8FA8\u8B58",
    "dataAdmin.phone.cropUse": "\u4F7F\u7528\u6846\u9078",
    "dataAdmin.phone.cropClear": "\u6E05\u9664\u6846\u9078",
    "dataAdmin.phone.cropApplied": "\u5DF2\u6846\u9078",
    "dataAdmin.phone.jsonTitle": "\u64F7\u53D6\u7D50\u679C",
    "dataAdmin.phone.jsonEmpty": "\u9084\u6C92\u6709\u5167\u5BB9\u3002\u9078\u66F8\u8F09\u5165\u73FE\u6709\u5167\u5BB9\uFF0C\u6216\u52FE\u9078\u5716\u7247\u64F7\u53D6\u2014\u2014\u64F7\u53D6\u7D50\u679C\u6703\u8FFD\u52A0\u5230\u73FE\u6709\u5167\u5BB9\u5F8C\u9762",
    "dataAdmin.phone.tabContent": "content JSON\uFF08\u8AB2\u7A0B\u5167\u5BB9\uFF09",
    "dataAdmin.phone.tabData": "data.json \u7AE0\u7BC0\u7247\u6BB5",
    "dataAdmin.phone.dataEmpty": "\u9084\u6C92\u6709\u64F7\u53D6\u7D50\u679C\u3002\u9019\u500B\u7247\u6BB5\u8FFD\u52A0\u5230 data/Books/data.json \u7684 books \u88E1",
    "dataAdmin.phone.saveJson": "\u4FDD\u5B58 JSON",
    "dataAdmin.phone.jsonSaved": "\u5DF2\u4FDD\u5B58",
    "dataAdmin.phone.saveFail": "\u4FDD\u5B58\u5931\u6557",
    "dataAdmin.phone.zoomEdit": "\u653E\u5927\u7DE8\u8F2F",
    "dataAdmin.phone.pickBook": "\u9078\u64C7\u66F8",
    "dataAdmin.phone.bookLoaded": "\u5DF2\u8F09\u5165\u8AB2\u7A0B\u5167\u5BB9",
    "dataAdmin.phone.newBook": "\u65B0\u66F8",
    "dataAdmin.phone.noLibrary": "\u672A\u627E\u5230\u8AB2\u7A0B\u5EAB\uFF0C\u8ACB\u5728\u8A2D\u5B9A\u88E1\u914D\u7F6E\u8AB2\u7A0B\u8CC7\u6599\u76EE\u9304\uFF08img-library/openEDU\uFF09",
    "dataAdmin.phone.loadOverwrite": "\u8F09\u5165\u5C07\u8986\u84CB\u76EE\u524D\u7DE8\u8F2F",
    "dataAdmin.phone.loadOverwriteHint": "\u7DE8\u8F2F\u6846\u88E1\u6709\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF0C\u8F09\u5165\u6240\u9078\u66F8\u7684\u5167\u5BB9\u6703\u8986\u84CB\u5B83\u5011\u3002\u7E7C\u7E8C\u55CE\uFF1F",
    "dataAdmin.phone.continueLoad": "\u7E7C\u7E8C\u8F09\u5165",
    "dataAdmin.phone.cancel": "\u53D6\u6D88",
    "dataAdmin.oneDrive.title": "OneDrive \u8CC7\u6599\u700F\u89BD",
    "dataAdmin.oneDrive.root": "\u76EE\u9304",
    "dataAdmin.oneDrive.chooseRoot": "\u8B8A\u66F4\u76EE\u9304",
    "dataAdmin.oneDrive.refresh": "\u91CD\u65B0\u6574\u7406",
    "dataAdmin.oneDrive.search": "\u641C\u5C0B\u6A94\u6848\u6216\u8CC7\u6599\u593E",
    "dataAdmin.oneDrive.empty": "\u6B64\u8CC7\u6599\u593E\u70BA\u7A7A",
    "dataAdmin.oneDrive.loadFailed": "\u8F09\u5165\u5931\u6557",
    "dataAdmin.oneDrive.openExternal": "\u958B\u555F",
    "dataAdmin.oneDrive.reveal": "\u5B9A\u4F4D",
    "dataAdmin.oneDrive.preview": "\u9810\u89BD",
    "dataAdmin.oneDrive.close": "\u95DC\u9589",
    "dataAdmin.oneDrive.back": "\u8FD4\u56DE\u4E0A\u4E00\u5C64",
    "dataAdmin.oneDrive.rootInvalid": "OneDrive \u76EE\u9304\u4E0D\u5B58\u5728\uFF0C\u8ACB\u6AA2\u67E5 .env \u7684 ONEDRIVE_ROOT",
    "dataAdmin.oneDrive.items": "\u9805",
    "dataAdmin.oneDrive.file": "\u6A94\u6848",
    "dataAdmin.oneDrive.folder": "\u8CC7\u6599\u593E",
    "dataAdmin.oneDrive.readFailed": "\u9810\u89BD\u5931\u6557",
    "dataAdmin.oneDrive.openFailed": "\u958B\u555F\u5931\u6557",
    "dataAdmin.oneDrive.rootChanged": "\u76EE\u9304\u5DF2\u8B8A\u66F4\uFF08\u91CD\u555F\u5F8C\u6062\u5FA9 .env \u8A2D\u5B9A\uFF09"
  },
  "en": {
    "dataAdmin.songs.menu.title": "Song Manager",
    "dataAdmin.songs.menu.desc": "Manage local song resources",
    "dataAdmin.songs.courseZh": "Chinese Songs",
    "dataAdmin.songs.courseEn": "English Songs",
    "dataAdmin.songs.reload": "Refresh",
    "dataAdmin.songs.addLocal": "Add Song",
    "dataAdmin.songs.importOnline": "Import from web",
    "dataAdmin.songs.orphansSuffix": "files are not referenced by data.json",
    "dataAdmin.songs.orphanHint": "These files exist in the directory but are not linked to any song entry. Delete manually to free space.",
    "dataAdmin.songs.colCategory": "Category",
    "dataAdmin.songs.colName": "Name",
    "dataAdmin.songs.colArtist": "Artist",
    "dataAdmin.songs.colAudio": "Audio",
    "dataAdmin.songs.colLyric": "Lyrics",
    "dataAdmin.songs.colActions": "Actions",
    "dataAdmin.songs.none": "None",
    "dataAdmin.songs.has": "Yes",
    "dataAdmin.songs.fileMissing": "Missing",
    "dataAdmin.songs.noArtist": "Unknown",
    "dataAdmin.songs.current": "Current",
    "dataAdmin.songs.songsUnit": "songs",
    "dataAdmin.songs.loadFailed": "Failed to load song data",
    "dataAdmin.songs.delete": "Delete",
    "dataAdmin.songs.deleteEntry": "Delete song & files",
    "dataAdmin.songs.confirmContent": "The audio and lyrics files will also be deleted. This cannot be undone.",
    "dataAdmin.songs.deleteFailed": "Delete failed",
    "dataAdmin.songs.deleted": "Deleted",
    "dataAdmin.songs.edit": "Edit",
    "dataAdmin.songs.editTitle": "Edit Song",
    "dataAdmin.songs.editOk": "Save",
    "dataAdmin.songs.editFailed": "Save failed",
    "dataAdmin.songs.updated": "Saved",
    "dataAdmin.songs.currentAudio": "Current audio",
    "dataAdmin.songs.currentLyric": "Current lyrics",
    "dataAdmin.songs.editNote": "Unselected files are kept as is; replacing a file overwrites the old one.",
    "dataAdmin.songs.editLyric": "Edit Lyrics",
    "dataAdmin.songs.lyricEditorTitle": "Edit Lyrics (Simplified Chinese)",
    "dataAdmin.songs.lyricFillZh": "Normalize :zh Lines",
    "dataAdmin.songs.lyricSave": "Save Lyrics",
    "dataAdmin.songs.lyricHint": "Saved lyrics are normalized automatically: Chinese lines become :zh, and English lines without a translation get an empty :zh line. No automatic translation.",
    "dataAdmin.songs.lyricReadFailed": "Failed to read lyrics",
    "dataAdmin.songs.lyricSaveFailed": "Failed to save lyrics",
    "dataAdmin.songs.addTitle": "Add Local Song",
    "dataAdmin.songs.addOk": "Add",
    "dataAdmin.songs.categoryLabel": "Category",
    "dataAdmin.songs.pickCategory": "Please select a category",
    "dataAdmin.songs.categoryPlaceholder": "Select or search category",
    "dataAdmin.songs.nameLabel": "Song Name",
    "dataAdmin.songs.fillName": "Please enter song name",
    "dataAdmin.songs.enLabel": "English Name",
    "dataAdmin.songs.enPlaceholder": "Optional: official English name, if any",
    "dataAdmin.songs.fillEn": "Please enter English name",
    "dataAdmin.songs.artistLabel": "Artist",
    "dataAdmin.songs.fillArtist": "Please enter artist name",
    "dataAdmin.songs.artistPlaceholder": "Unknown",
    "dataAdmin.songs.pickAudio": "Pick audio file",
    "dataAdmin.songs.pickLyric": "Pick lyrics file",
    "dataAdmin.songs.notSelectedRequired": "Not selected (required)",
    "dataAdmin.songs.notSelectedOptional": "Not selected (optional)",
    "dataAdmin.songs.audioRequired": "Please select an audio file",
    "dataAdmin.songs.addFailed": "Add failed",
    "dataAdmin.songs.added": "Added",
    "dataAdmin.songs.copyNote": "Files will be copied to the openEDU repo directory and written to data.json.",
    "dataAdmin.songs.import.title": "Import from Web",
    "dataAdmin.songs.import.searchPlaceholder": "Search by song name or artist",
    "dataAdmin.songs.import.search": "Search",
    "dataAdmin.songs.import.searching": "Searching...",
    "dataAdmin.songs.import.popularSingers": "Popular singers",
    "dataAdmin.songs.import.noResult": "No songs found",
    "dataAdmin.songs.import.import": "Import",
    "dataAdmin.songs.import.importing": "Importing...",
    "dataAdmin.songs.import.imported": "Imported successfully",
    "dataAdmin.songs.import.importFailed": "Import failed",
    "dataAdmin.songs.import.selectCategory": "Select category",
    "dataAdmin.songs.import.categoryPlaceholder": "Select or type a category",
    "dataAdmin.songs.import.audioMissing": "No audio URL obtained",
    "dataAdmin.songs.import.alreadyExists": "Song already exists",
    "dataAdmin.songs.import.fillAll": "Please fill in all fields",
    "dataAdmin.songs.filterSinger": "Filter by artist",
    "dataAdmin.songs.filterSingerPlaceholder": "Select artist",
    "dataAdmin.songs.filterCategory": "Filter by category",
    "dataAdmin.songs.import.preview": "Preview",
    "dataAdmin.songs.import.back": "Back",
    "dataAdmin.songs.import.audioPreview": "Audio preview",
    "dataAdmin.songs.import.lyricsPreview": "Lyrics preview",
    "dataAdmin.songs.import.lyricsSource": "Lyrics source",
    "dataAdmin.songs.import.sourceGequhai": "Gequhai",
    "dataAdmin.songs.import.sourceLrclib": "LRCLIB",
    "dataAdmin.songs.import.sourceNone": "No synced lyrics found",
    "dataAdmin.songs.import.loading": "Loading\u2026",
    "dataAdmin.songs.import.noLyrics": "No lyrics available",
    "dataAdmin.songs.cancel": "Cancel",
    "dataAdmin.videos.menu.title": "Video Admin",
    "dataAdmin.videos.menu.desc": "Manage English video catalog and transcripts",
    "dataAdmin.videos.loadFailed": "Failed to load video catalog",
    "dataAdmin.videos.problems": "Some chapters failed to load",
    "dataAdmin.videos.current": "Catalog",
    "dataAdmin.videos.videosUnit": "videos",
    "dataAdmin.videos.reload": "Reload",
    "dataAdmin.videos.importOnline": "Import Online",
    "dataAdmin.videos.filterGrade": "Filter by grade",
    "dataAdmin.videos.colGrade": "Grade",
    "dataAdmin.videos.colSeries": "Series \xB7 Ep",
    "dataAdmin.videos.colTitleEn": "English Title",
    "dataAdmin.videos.colTitleZh": "Chinese Title",
    "dataAdmin.videos.colDuration": "Duration",
    "dataAdmin.videos.colChannel": "Channel",
    "dataAdmin.videos.colTranscript": "Transcript",
    "dataAdmin.videos.colActions": "Actions",
    "dataAdmin.videos.hasSubs": "Subs",
    "dataAdmin.videos.noSubs": "No subs",
    "dataAdmin.videos.gotLines": "Transcript fetched",
    "dataAdmin.videos.fetchSubs": "Fetch Subs",
    "dataAdmin.videos.subsFailed": "Fetch transcript failed",
    "dataAdmin.videos.edit": "Edit",
    "dataAdmin.videos.editTitle": "Edit Video",
    "dataAdmin.videos.editOk": "Save",
    "dataAdmin.videos.editFailed": "Save failed",
    "dataAdmin.videos.updated": "Saved",
    "dataAdmin.videos.fillTitleEn": "Please enter English title",
    "dataAdmin.videos.seriesLabel": "Series",
    "dataAdmin.videos.episodeLabel": "Episode",
    "dataAdmin.videos.delete": "Delete",
    "dataAdmin.videos.deleteEntry": "Delete entry & transcript",
    "dataAdmin.videos.confirmContent": "Removes the video from the catalog and deletes its transcript file.",
    "dataAdmin.videos.deleteFailed": "Delete failed",
    "dataAdmin.videos.deleted": "Deleted",
    "dataAdmin.videos.import.title": "Import Video Online",
    "dataAdmin.videos.import.hotSeries": "Popular series (click to search)",
    "dataAdmin.videos.import.searchPlaceholder": "Series name or keyword",
    "dataAdmin.videos.import.search": "Search",
    "dataAdmin.videos.import.noResult": "No results",
    "dataAdmin.videos.import.empty": "No search results",
    "dataAdmin.videos.import.colVideo": "Video",
    "dataAdmin.videos.import.colDuration": "Duration",
    "dataAdmin.videos.import.colActions": "Actions",
    "dataAdmin.videos.import.unknown": "Unknown",
    "dataAdmin.videos.import.open": "Open",
    "dataAdmin.videos.import.import": "Import",
    "dataAdmin.videos.import.save": "Save",
    "dataAdmin.videos.import.gradeLabel": "Grade",
    "dataAdmin.videos.import.gradePlaceholder": "Select grade",
    "dataAdmin.videos.import.needGrade": "Please select a grade",
    "dataAdmin.videos.import.titleEnLabel": "English Title",
    "dataAdmin.videos.import.needTitleEn": "Please enter English title",
    "dataAdmin.videos.import.titleZhLabel": "Chinese Title",
    "dataAdmin.videos.import.seriesLabel": "Series",
    "dataAdmin.videos.import.fetchSubs": "Fetch English transcript right after saving",
    "dataAdmin.videos.import.durationPrefix": "Duration",
    "dataAdmin.videos.import.saved": "Imported",
    "dataAdmin.videos.import.noSubsHint": "no transcript fetched",
    "dataAdmin.videos.batchFetchSubs": "Fetch Selected Subs",
    "dataAdmin.videos.itemsUnit": "videos",
    "dataAdmin.videos.batchFetching": "Fetching",
    "dataAdmin.videos.batchDone": "Batch fetch done",
    "dataAdmin.images.menu.title": "Word Images",
    "dataAdmin.images.menu.desc": "Manage word images and thumbnails",
    "dataAdmin.images.loadFailed": "Failed to load word images",
    "dataAdmin.images.problemsSuffix": "chapters failed to load",
    "dataAdmin.images.allChapters": "All grades",
    "dataAdmin.images.filterNoThumb": "Missing thumbnails (priority)",
    "dataAdmin.images.filterNoImage": "Missing images",
    "dataAdmin.images.filterOk": "Complete",
    "dataAdmin.images.filterAll": "All statuses",
    "dataAdmin.images.searchPlaceholder": "Search name / English",
    "dataAdmin.images.reload": "Reload",
    "dataAdmin.images.genAllMissing": "Generate missing thumbs",
    "dataAdmin.images.genThumbs": "Generate for selected",
    "dataAdmin.images.deleteImage": "Delete selected images",
    "dataAdmin.images.generating": "Generating",
    "dataAdmin.images.usedOriginal": "used original (smaller)",
    "dataAdmin.images.saved": "saved",
    "dataAdmin.images.generateFailed": "generate failed",
    "dataAdmin.images.hasThumbs": "thumbs",
    "dataAdmin.images.total": "Total",
    "dataAdmin.images.items": "words",
    "dataAdmin.images.filtered": "filtered",
    "dataAdmin.images.selected": "selected",
    "dataAdmin.images.thumbNote": "thumb counts deduplicated by file",
    "dataAdmin.images.colChapter": "Grade",
    "dataAdmin.images.colName": "Name",
    "dataAdmin.images.colFile": "Image file",
    "dataAdmin.images.colOriginal": "Original",
    "dataAdmin.images.colThumb": "Thumbnail",
    "dataAdmin.images.colActions": "Actions",
    "dataAdmin.images.missing": "Missing",
    "dataAdmin.images.replace": "Replace",
    "dataAdmin.images.overwrite": "Overwrite",
    "dataAdmin.images.overwriteAskPrefix": "Image exists, overwrite",
    "dataAdmin.images.overwriteAskSuffix": "?",
    "dataAdmin.images.import": "Set Image",
    "dataAdmin.images.imported": "Imported",
    "dataAdmin.images.importFailed": "Import failed",
    "dataAdmin.images.genThumb": "Gen thumb",
    "dataAdmin.images.delete": "Delete",
    "dataAdmin.images.deleteAskPrefix": "Delete image of",
    "dataAdmin.images.deleteAskSuffix": "?",
    "dataAdmin.images.deleteAskDesc": "Both original and thumbnail will be deleted.",
    "dataAdmin.images.deleted": "Deleted",
    "dataAdmin.images.noImageSuffix": "had no image",
    "dataAdmin.images.failed": "failed",
    "dataAdmin.images.generated": "Generated",
    "dataAdmin.images.imagesUnit": "images",
    "dataAdmin.images.copiedNote": "used original directly",
    "dataAdmin.voice.project": "Project",
    "dataAdmin.voice.allChapters": "All chapters",
    "dataAdmin.voice.filterAll": "All statuses",
    "dataAdmin.voice.filterPending": "Pending",
    "dataAdmin.voice.filterPartial": "Partial",
    "dataAdmin.voice.filterDone": "Done",
    "dataAdmin.voice.zhVoice": "ZH voice",
    "dataAdmin.voice.yueVoice": "Yue voice",
    "dataAdmin.voice.genYue": "Yue",
    "dataAdmin.voice.enVoice": "EN voice",
    "dataAdmin.voice.refreshVoices": "Refresh voices",
    "dataAdmin.voice.refreshingVoices": "Fetching voices from cloud...",
    "dataAdmin.voice.voicesRefreshed": "Cloud voices refreshed",
    "dataAdmin.voice.selectAll": "Select all",
    "dataAdmin.voice.deselectAll": "Deselect all",
    "dataAdmin.voice.checkAllZh": "All ZH",
    "dataAdmin.voice.checkAllEn": "All EN",
    "dataAdmin.voice.checkAllYue": "All Yue",
    "dataAdmin.voice.generate": "Generate selected",
    "dataAdmin.voice.cancel": "Cancel",
    "dataAdmin.voice.cancelling": "Cancelling...",
    "dataAdmin.voice.force": "Force regenerate",
    "dataAdmin.voice.generateDone": "Generation done",
    "dataAdmin.voice.generateFailed": "Generation failed",
    "dataAdmin.voice.skipped": "skipped",
    "dataAdmin.voice.generating": "Generating",
    "dataAdmin.voice.noTasks": "No items checked for generation",
    "dataAdmin.voice.chapter": "Chapter",
    "dataAdmin.voice.type": "Type",
    "dataAdmin.voice.partTitle": "Title",
    "dataAdmin.voice.partContent": "Body",
    "dataAdmin.voice.zh": "Chinese",
    "dataAdmin.voice.en": "English",
    "dataAdmin.voice.genZh": "ZH",
    "dataAdmin.voice.genEn": "EN",
    "dataAdmin.voice.status": "Status",
    "dataAdmin.voice.stDone": "Done",
    "dataAdmin.voice.stPartial": "Partial",
    "dataAdmin.voice.stPending": "Pending",
    "dataAdmin.voice.none": "(none)",
    "dataAdmin.voice.noText": "No text for this item",
    "dataAdmin.voice.previewZh": "Preview Mandarin",
    "dataAdmin.voice.previewEn": "Preview English",
    "dataAdmin.voice.previewYue": "Preview Cantonese (zh-HK voice, on-the-fly)",
    "dataAdmin.voice.previewFailed": "Preview failed",
    "dataAdmin.voice.loadFailed": "Failed to load project",
    "dataAdmin.voice.noProjects": "No projects found (needs data.json of EnglishShorts / BasicEnglish300 / KnowledgeBase)",
    "dataAdmin.voice.itemUnit": "items",
    "dataAdmin.voice.chapterUnit": "chapters",
    "dataAdmin.voice.ready": "Ready",
    "dataAdmin.phone.saveDir": "Save directory",
    "dataAdmin.phone.pickDir": "Choose directory",
    "dataAdmin.phone.openDir": "Open directory",
    "dataAdmin.phone.received": "File received",
    "dataAdmin.phone.colName": "Name",
    "dataAdmin.phone.colSize": "Size",
    "dataAdmin.phone.colTime": "Time",
    "dataAdmin.phone.colAction": "Action",
    "dataAdmin.phone.tabFiles": "File Transfer",
    "dataAdmin.phone.empty": "No files received yet",
    "dataAdmin.phone.preview": "Preview",
    "dataAdmin.phone.previewOther": "Inline preview not supported for this format; open it with the system app instead",
    "dataAdmin.phone.openWithSystem": "Open with system app",
    "dataAdmin.phone.close": "Close",
    "dataAdmin.phone.previewFail": "Preview failed",
    "dataAdmin.phone.refresh": "Refresh",
    "dataAdmin.phone.emptyDir": "No files in this directory yet",
    "dataAdmin.phone.extractTitle": "Text Extraction",
    "dataAdmin.phone.extract": "Extract text",
    "dataAdmin.phone.extractBusy": "Extracting\u2026",
    "dataAdmin.phone.extractDone": "Extraction finished",
    "dataAdmin.phone.noImageSelected": "Select image files for text extraction first",
    "dataAdmin.phone.cropRegion": "Select region",
    "dataAdmin.phone.cropTitle": "Select OCR region",
    "dataAdmin.phone.cropHint": "Drag on the image to select the text area; only the selection will be recognized",
    "dataAdmin.phone.cropUse": "Use selection",
    "dataAdmin.phone.cropClear": "Clear selection",
    "dataAdmin.phone.cropApplied": "Selection active",
    "dataAdmin.phone.jsonTitle": "Extraction result",
    "dataAdmin.phone.jsonEmpty": "No content yet. Pick a book to load it, or tick images to extract \u2014 results are appended to the existing content",
    "dataAdmin.phone.tabContent": "content JSON (course content)",
    "dataAdmin.phone.tabData": "data.json chapter snippet",
    "dataAdmin.phone.dataEmpty": "No result yet. This snippet goes into the books array of data/Books/data.json",
    "dataAdmin.phone.saveJson": "Save JSON",
    "dataAdmin.phone.jsonSaved": "Saved",
    "dataAdmin.phone.saveFail": "Save failed",
    "dataAdmin.phone.zoomEdit": "Expand editor",
    "dataAdmin.phone.pickBook": "Pick a book",
    "dataAdmin.phone.bookLoaded": "Course content loaded",
    "dataAdmin.phone.newBook": "New book",
    "dataAdmin.phone.noLibrary": "Library not found. Configure the course data directory (img-library/openEDU) in Preferences",
    "dataAdmin.phone.loadOverwrite": "Loading will overwrite current edits",
    "dataAdmin.phone.loadOverwriteHint": "There are unsaved edits; loading the selected book will overwrite them. Continue?",
    "dataAdmin.phone.continueLoad": "Continue",
    "dataAdmin.phone.cancel": "Cancel",
    "dataAdmin.oneDrive.title": "OneDrive Browser",
    "dataAdmin.oneDrive.root": "Folder",
    "dataAdmin.oneDrive.chooseRoot": "Change folder",
    "dataAdmin.oneDrive.refresh": "Refresh",
    "dataAdmin.oneDrive.search": "Search files or folders",
    "dataAdmin.oneDrive.empty": "This folder is empty",
    "dataAdmin.oneDrive.loadFailed": "Load failed",
    "dataAdmin.oneDrive.openExternal": "Open",
    "dataAdmin.oneDrive.reveal": "Reveal",
    "dataAdmin.oneDrive.preview": "Preview",
    "dataAdmin.oneDrive.close": "Close",
    "dataAdmin.oneDrive.back": "Go up",
    "dataAdmin.oneDrive.rootInvalid": "OneDrive folder not found. Check ONEDRIVE_ROOT in .env",
    "dataAdmin.oneDrive.items": "items",
    "dataAdmin.oneDrive.file": "File",
    "dataAdmin.oneDrive.folder": "Folder",
    "dataAdmin.oneDrive.readFailed": "Preview failed",
    "dataAdmin.oneDrive.openFailed": "Open failed",
    "dataAdmin.oneDrive.rootChanged": "Folder changed (resets to .env after restart)"
  }
};

// shared/dataAdmin/i18n.ts
var messages = {
  "zh-CN": {
    "dataAdmin.menuTitle": "\u6570\u636E\u7BA1\u7406",
    "dataAdmin.menuDesc": "\u672C\u5730\u6570\u636E\u4ED3\u5E93\u4E0E CDN \u955C\u50CF\u5BF9\u7167\uFF0C\u652F\u6301\u76EE\u5F55\u6D4F\u89C8\u3001CDN \u63A2\u6D4B\u3001\u6E05\u7F13\u5B58\u3001\u9884\u89C8\u548C\u6587\u672C\u6BD4\u5BF9\u3002",
    "dataAdmin.title": "\u6570\u636E\u4ED3\u5E93 / CDN \u955C\u50CF",
    "dataAdmin.cdn": "CDN",
    "dataAdmin.probe": "\u63A2\u6D4B CDN",
    "dataAdmin.purge": "\u6E05\u7F13\u5B58",
    "dataAdmin.openBrowser": "\u6D4F\u89C8\u5668\u6253\u5F00",
    "dataAdmin.copyUrl": "\u590D\u5236 URL",
    "dataAdmin.copied": "URL \u5DF2\u590D\u5236",
    "dataAdmin.refresh": "\u5237\u65B0\u76EE\u5F55",
    "dataAdmin.localTree": "\u672C\u5730\u76EE\u5F55",
    "dataAdmin.localInfo": "\u672C\u5730\u8D44\u8BAF",
    "dataAdmin.localPreview": "\u672C\u5730\u9884\u89C8",
    "dataAdmin.cdnInfo": "CDN \u955C\u50CF\u8D44\u8BAF",
    "dataAdmin.cdnPreview": "CDN \u9884\u89C8",
    "dataAdmin.waitFile": "\u8BF7\u9009\u62E9\u6587\u4EF6\u6216\u8D44\u6599\u5939",
    "dataAdmin.waitProbe": "\u70B9\u51FB\u300C\u63A2\u6D4B CDN\u300D\u8F7D\u5165\u9884\u89C8",
    "dataAdmin.selectedFolder": "\u5DF2\u9009\u62E9\u8D44\u6599\u5939",
    "dataAdmin.selectedFile": "\u5DF2\u9009\u62E9\u6587\u4EF6",
    "dataAdmin.probing": "\u63A2\u6D4B\u4E2D...",
    "dataAdmin.probeOk": "\u63A2\u6D4B\u6210\u529F",
    "dataAdmin.probeFail": "\u63A2\u6D4B\u5931\u8D25",
    "dataAdmin.purgeOk": "\u6E05\u7F13\u5B58\u8BF7\u6C42\u6210\u529F",
    "dataAdmin.purgeFail": "\u6E05\u7F13\u5B58\u5931\u8D25",
    "dataAdmin.name": "\u540D\u79F0",
    "dataAdmin.type": "\u7C7B\u578B",
    "dataAdmin.path": "\u76F8\u5BF9\u8DEF\u5F84",
    "dataAdmin.size": "\u5927\u5C0F",
    "dataAdmin.verifiedBytes": "\u5DF2\u9A8C\u8BC1\u5B57\u8282",
    "dataAdmin.modified": "\u4FEE\u6539\u65F6\u95F4",
    "dataAdmin.url": "URL",
    "dataAdmin.status": "\u72B6\u6001",
    "dataAdmin.http": "HTTP",
    "dataAdmin.same": "\u672C\u5730\u4E0E CDN \u5185\u5BB9\u4E00\u81F4",
    "dataAdmin.diff": "\u672C\u5730\u4E0E CDN \u5185\u5BB9\u4E0D\u4E00\u81F4",
    "dataAdmin.truncated": "\u6587\u4EF6\u8FC7\u5927\uFF0C\u4EC5\u6BD4\u8F83\u524D 512KB",
    "dataAdmin.folderHint": "\u8D44\u6599\u5939\u65E0\u9700\u63A2\u6D4B\uFF0C\u8BF7\u9009\u62E9\u6587\u4EF6",
    "dataAdmin.noPreview": "\u6B64\u7C7B\u578B\u4E0D\u63D0\u4F9B\u9884\u89C8\uFF0C\u53EF\u590D\u5236 URL \u5728\u6D4F\u89C8\u5668\u6253\u5F00",
    "dataAdmin.loadFailed": "\u76EE\u5F55\u8F7D\u5165\u5931\u8D25",
    "dataAdmin.readFailed": "\u6587\u4EF6\u8BFB\u53D6\u5931\u8D25",
    "dataAdmin.compare": "\u5185\u5BB9\u6BD4\u5BF9",
    "dataAdmin.elapsed": "\u8017\u65F6",
    "dataAdmin.menu.songs": "\u6B4C\u66F2\u7BA1\u7406",
    "dataAdmin.desc.songs": "\u7BA1\u7406\u4E2D\u6587\u4E0E\u82F1\u6587\u6B4C\u66F2\u8D44\u6E90\u3001\u6B4C\u8BCD\u53CA\u5728\u7EBF\u5BFC\u5165\u3002",
    "dataAdmin.title.songs": "\u6B4C\u66F2\u7BA1\u7406",
    "dataAdmin.menu.videos": "\u89C6\u9891\u7BA1\u7406",
    "dataAdmin.desc.videos": "\u7BA1\u7406\u82F1\u6587\u89C6\u9891\u76EE\u5F55\u3001\u5728\u7EBF\u5BFC\u5165\u4E0E\u5B57\u5E55\u6293\u53D6\u3002",
    "dataAdmin.title.videos": "\u89C6\u9891\u7BA1\u7406",
    "dataAdmin.menu.images": "\u5355\u8BCD\u914D\u56FE",
    "dataAdmin.desc.images": "\u7BA1\u7406 EnglishWord \u8BCD\u6761\u914D\u56FE\u4E0E 400px \u7F29\u7565\u56FE\u3002",
    "dataAdmin.title.images": "\u5355\u8BCD\u914D\u56FE\u7BA1\u7406",
    "dataAdmin.menu.voice": "\u8BED\u97F3\u7BA1\u7406",
    "dataAdmin.desc.voice": "\u6279\u91CF\u751F\u6210\u8BFE\u7A0B\u6717\u8BFB\u97F3\u9891\uFF0C\u5E76\u53EF\u5373\u65F6\u8BD5\u542C\u3002",
    "dataAdmin.title.voice": "\u8BFE\u7A0B\u8BED\u97F3\u7BA1\u7406",
    "dataAdmin.menu.phone": "\u6587\u5B57\u8BC6\u522B",
    "dataAdmin.desc.phone": "\u6307\u5B9A\u6587\u4EF6\u5939\u91CC\u7684\u56FE\u7247\u7528\u672C\u673A\u5927\u6A21\u578B\u9010\u5F20\u63D0\u53D6\u6587\u5B57\uFF0C\u7ED3\u679C\u53EF\u7F16\u8F91\u5E76\u5B58\u5230 openEDU/tmp\u3002",
    "dataAdmin.title.phone": "\u6587\u5B57\u8BC6\u522B",
    "dataAdmin.menu.onedrive": "OneDrive \u6D4F\u89C8",
    "dataAdmin.desc.onedrive": "\u53EA\u8BFB\u6D4F\u89C8 OneDrive \u672C\u5730\u540C\u6B65\u76EE\u5F55\u3002",
    "dataAdmin.title.onedrive": "OneDrive \u8D44\u6599\u6D4F\u89C8",
    "dataAdmin.menu.imagegen": "\u6587\u5B57\u751F\u56FE",
    "dataAdmin.desc.imagegen": "\u8F93\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u7528\u672C\u673A ComfyUI \u670D\u52A1\u751F\u6210\u56FE\u7247\uFF1B\u6A21\u578B\u4E0E\u914D\u7F6E\u6765\u81EA\u53EF\u9009\u6E05\u5355\u3002",
    "dataAdmin.title.imagegen": "\u6587\u5B57\u751F\u6210\u56FE\u7247",
    "dataAdmin.images.deleteFailed": "\u5220\u9664\u5931\u8D25",
    "dataAdmin.phone.loadFailed": "\u52A0\u8F7D\u5931\u8D25",
    "dataAdmin.songs.import.importSuccess": "\u5BFC\u5165\u6210\u529F",
    "dataAdmin.videos.import.importFailed": "\u5BFC\u5165\u5931\u8D25",
    "dataAdmin.videos.import.searching": "\u641C\u7D22\u4E2D...",
    "dataAdmin.songs.editFileUnsupported": "\u7F16\u8F91\u4EC5\u66F4\u65B0\u6B4C\u66F2\u6761\u76EE\uFF1B\u66FF\u6362\u97F3\u9891/\u6B4C\u8BCD\u6587\u4EF6\u8BF7\u5148\u5220\u9664\u540E\u91CD\u65B0\u6DFB\u52A0\u3002",
    "dataAdmin.songs.import.audioNotDownloaded": "\u6761\u76EE\u5DF2\u5BFC\u5165\uFF0C\u4F46\u540E\u7AEF\u672A\u4E0B\u8F7D\u5728\u7EBF\u97F3\u9891\uFF1B\u8BF7\u8865\u5145\u672C\u5730\u97F3\u9891\u6587\u4EF6\u3002",
    "dataAdmin.voice.noProgressNote": "\u63D2\u4EF6\u6CA1\u6709\u8FDB\u5EA6\u4E8B\u4EF6\uFF0C\u751F\u6210\u7ED3\u679C\u53EA\u5728\u8BF7\u6C42\u5B8C\u6210\u540E\u663E\u793A\u3002",
    "dataAdmin.oneDrive.rootChangeFailed": "\u66F4\u6539\u76EE\u5F55\u5931\u8D25",
    "dataAdmin.oneDrive.openDevOnly": "\u5F53\u524D\u73AF\u5883\u53EA\u8FD4\u56DE\u8DEF\u5F84\uFF0C\u4E0D\u4F1A\u8C03\u7528\u7CFB\u7EDF\u7A0B\u5E8F\u3002",
    "dataAdmin.phone.resultFile": "\u7ED3\u679C\u6863\u540D",
    "dataAdmin.phone.resultFileApply": "\u5957\u7528\u6863\u540D",
    "dataAdmin.phone.rename": "\u6539\u540D",
    "dataAdmin.phone.renameDone": "\u5DF2\u6539\u540D",
    "dataAdmin.phone.renameFailed": "\u6539\u540D\u5931\u8D25",
    "dataAdmin.phone.reloadThumbs": "\u91CD\u6293\u9884\u89C8",
    "dataAdmin.phone.delete": "\u5220\u9664",
    "dataAdmin.phone.deleteDone": "\u5DF2\u5220\u9664",
    "dataAdmin.phone.deleteFailed": "\u5220\u9664\u5931\u8D25",
    "dataAdmin.phone.zoomImage": "\u653E\u5927\u9884\u89C8",
    "dataAdmin.phone.sortName": "\u6309\u540D\u79F0\u6392\u5E8F",
    "dataAdmin.phone.sortNameAsc": "\u540D\u79F0 \u2191",
    "dataAdmin.phone.sortNameDesc": "\u540D\u79F0 \u2193",
    "dataAdmin.phone.resultLoaded": "\u5DF2\u8F7D\u5165",
    "dataAdmin.phone.resultNoItems": "\u6863\u91CC\u6CA1\u6709\u53EF\u7F16\u8F91\u7684\u6761\u76EE\uFF0C\u6216 JSON \u65E0\u6CD5\u89E3\u6790",
    "dataAdmin.phone.aiSomeFailed": "\u90E8\u5206\u56FE\u7247\u8BC6\u522B\u5931\u8D25\uFF0C\u8BE6\u60C5\u89C1\u4E0B\u65B9\u6E05\u5355\u3002",
    "dataAdmin.videos.capabilityNote": "\u5728\u7EBF\u641C\u7D22\u3001\u5BFC\u5165\u4E0E\u6293\u5B57\u5E55\u4F9D\u8D56\u540E\u7AEF yt-dlp\uFF1B\u7F3A\u5931\u65F6\u540E\u7AEF\u4F1A\u8FD4\u56DE\u660E\u786E\u9519\u8BEF\u3002",
    "dataAdmin.phone.setSaveDir": "\u6307\u5B9A\u6587\u4EF6\u5939",
    "dataAdmin.phone.saveDirSet": "\u5DF2\u6307\u5B9A\u6587\u4EF6\u5939",
    "dataAdmin.phone.saveDirFail": "\u6307\u5B9A\u6587\u4EF6\u5939\u5931\u8D25",
    "dataAdmin.phone.aiModel": "AI \u6A21\u578B",
    "dataAdmin.phone.aiUrl": "Ollama \u5730\u5740",
    "dataAdmin.phone.aiRefreshModels": "\u5237\u65B0\u6A21\u578B",
    "dataAdmin.phone.aiExtract": "AI \u6587\u5B57\u652B\u53D6",
    "dataAdmin.phone.aiStop": "\u505C\u6B62",
    "dataAdmin.phone.aiNoModel": "\u6CA1\u6709\u5DF2\u5B89\u88C5\u4E14\u652F\u6301 vision \u7684\u6A21\u578B\uFF0C\u8BF7\u5148\u5728 Ollama \u5B89\u88C5\u540E\u5237\u65B0\u6A21\u578B\u3002",
    "dataAdmin.phone.aiModelsFailed": "\u8BFB\u53D6 Ollama \u6A21\u578B\u6E05\u5355\u5931\u8D25",
    "dataAdmin.phone.aiModelsLoaded": "\u53EF\u7528 vision \u6A21\u578B",
    "dataAdmin.phone.aiBusy": "AI \u8BC6\u522B\u4E2D",
    "dataAdmin.phone.aiDone": "\u5B8C\u6210",
    "dataAdmin.phone.aiSkipped": "\u8DF3\u8FC7\u5DF2\u5B8C\u6210",
    "dataAdmin.phone.aiFailed": "\u5931\u8D25",
    "dataAdmin.phone.aiNoText": "\u65E0\u6587\u5B57",
    "dataAdmin.phone.aiStopped": "\u5DF2\u505C\u6B62",
    "dataAdmin.phone.aiNote": "AI \u8BC6\u522B\u4F7F\u7528\u539F\u56FE\u3001temperature 0 \u4E0E\u9010\u5B57\u8F6C\u5199\u63D0\u793A\uFF1B\u7ED3\u679C\u4EE5\u6BCF\u56FE\u4E00\u6761 { filename, content } \u5199\u5165 openEDU/tmp \u4E0B\u53EF\u81EA\u8BA2\u6863\u540D\u7684 JSON\uFF0C\u53F3\u4FA7\u6587\u5B57\u53EF\u76F4\u63A5\u4FEE\u6539\uFF0C\u6539\u5B8C\u70B9\u300C\u4FDD\u5B58 JSON\u300D\u5199\u56DE\u540C\u4E00\u6587\u4EF6\u3002\u4E2D\u65AD\u540E\u518D\u6B21\u70B9\u51FB\u4F1A\u8DF3\u8FC7\u5DF2\u5B8C\u6210\u56FE\u7247\u3002",
    "dataAdmin.phone.aiSelectAll": "\u5168\u9009\u56FE\u7247",
    "dataAdmin.phone.aiResultTitle": "\u652B\u53D6\u6587\u5B57\uFF08\u53EF\u76F4\u63A5\u4FEE\u6539\uFF09",
    "dataAdmin.phone.aiUpdated": "\u5DF2\u66F4\u65B0\u6761\u76EE",
    "dataAdmin.phone.aiUnmatched": "\u672A\u5339\u914D\u7684\u56FE\u7247\u540D",
    "dataAdmin.phone.aiReload": "\u91CD\u65B0\u8F7D\u5165",
    "dataAdmin.phone.aiClear": "\u6E05\u7A7A\u6587\u5B57",
    "dataAdmin.phone.aiLoadFailed": "\u8BFB\u53D6\u7ED3\u679C\u5931\u8D25",
    "dataAdmin.voice.capabilityNote": "\u6279\u91CF\u751F\u6210\u4F9D\u8D56\u540E\u7AEF\u4ECE desktop/node_modules \u52A8\u6001\u52A0\u8F7D msedge-tts\uFF08\u7CA4\u8BED\u8FD8\u9700 opencc-js\uFF09\uFF1B\u7F3A\u5931\u65F6\u540E\u7AEF\u4F1A\u8FD4\u56DE\u660E\u786E\u9519\u8BEF\u3002"
  },
  "zh-TW": {
    "dataAdmin.menuTitle": "\u8CC7\u6599\u7BA1\u7406",
    "dataAdmin.menuDesc": "\u672C\u6A5F\u8CC7\u6599\u5009\u5EAB\u8207 CDN \u93E1\u50CF\u5C0D\u7167\uFF0C\u652F\u63F4\u76EE\u9304\u700F\u89BD\u3001CDN \u63A2\u6E2C\u3001\u6E05\u5FEB\u53D6\u3001\u9810\u89BD\u548C\u6587\u5B57\u6BD4\u5C0D\u3002",
    "dataAdmin.title": "\u8CC7\u6599\u5009\u5EAB / CDN \u93E1\u50CF",
    "dataAdmin.cdn": "CDN",
    "dataAdmin.probe": "\u63A2\u6E2C CDN",
    "dataAdmin.purge": "\u6E05\u5FEB\u53D6",
    "dataAdmin.openBrowser": "\u700F\u89BD\u5668\u958B\u555F",
    "dataAdmin.copyUrl": "\u8907\u88FD URL",
    "dataAdmin.copied": "URL \u5DF2\u8907\u88FD",
    "dataAdmin.refresh": "\u91CD\u65B0\u6574\u7406\u76EE\u9304",
    "dataAdmin.localTree": "\u672C\u6A5F\u76EE\u9304",
    "dataAdmin.localInfo": "\u672C\u6A5F\u8CC7\u8A0A",
    "dataAdmin.localPreview": "\u672C\u6A5F\u9810\u89BD",
    "dataAdmin.cdnInfo": "CDN \u93E1\u50CF\u8CC7\u8A0A",
    "dataAdmin.cdnPreview": "CDN \u9810\u89BD",
    "dataAdmin.waitFile": "\u8ACB\u9078\u64C7\u6A94\u6848\u6216\u8CC7\u6599\u593E",
    "dataAdmin.waitProbe": "\u9EDE\u64CA\u300C\u63A2\u6E2C CDN\u300D\u8F09\u5165\u9810\u89BD",
    "dataAdmin.selectedFolder": "\u5DF2\u9078\u64C7\u8CC7\u6599\u593E",
    "dataAdmin.selectedFile": "\u5DF2\u9078\u64C7\u6A94\u6848",
    "dataAdmin.probing": "\u63A2\u6E2C\u4E2D...",
    "dataAdmin.probeOk": "\u63A2\u6E2C\u6210\u529F",
    "dataAdmin.probeFail": "\u63A2\u6E2C\u5931\u6557",
    "dataAdmin.purgeOk": "\u6E05\u5FEB\u53D6\u8ACB\u6C42\u6210\u529F",
    "dataAdmin.purgeFail": "\u6E05\u5FEB\u53D6\u5931\u6557",
    "dataAdmin.name": "\u540D\u7A31",
    "dataAdmin.type": "\u985E\u578B",
    "dataAdmin.path": "\u76F8\u5C0D\u8DEF\u5F91",
    "dataAdmin.size": "\u5927\u5C0F",
    "dataAdmin.verifiedBytes": "\u5DF2\u9A57\u8B49\u4F4D\u5143\u7D44",
    "dataAdmin.modified": "\u4FEE\u6539\u6642\u9593",
    "dataAdmin.url": "URL",
    "dataAdmin.status": "\u72C0\u614B",
    "dataAdmin.http": "HTTP",
    "dataAdmin.same": "\u672C\u6A5F\u8207 CDN \u5167\u5BB9\u4E00\u81F4",
    "dataAdmin.diff": "\u672C\u6A5F\u8207 CDN \u5167\u5BB9\u4E0D\u4E00\u81F4",
    "dataAdmin.truncated": "\u6A94\u6848\u904E\u5927\uFF0C\u50C5\u6BD4\u8F03\u524D 512KB",
    "dataAdmin.folderHint": "\u8CC7\u6599\u593E\u7121\u9700\u63A2\u6E2C\uFF0C\u8ACB\u9078\u64C7\u6A94\u6848",
    "dataAdmin.noPreview": "\u6B64\u985E\u578B\u4E0D\u63D0\u4F9B\u9810\u89BD\uFF0C\u53EF\u8907\u88FD URL \u5728\u700F\u89BD\u5668\u958B\u555F",
    "dataAdmin.loadFailed": "\u76EE\u9304\u8F09\u5165\u5931\u6557",
    "dataAdmin.readFailed": "\u6A94\u6848\u8B80\u53D6\u5931\u6557",
    "dataAdmin.compare": "\u5167\u5BB9\u6BD4\u5C0D",
    "dataAdmin.elapsed": "\u8017\u6642",
    "dataAdmin.menu.songs": "\u6B4C\u66F2\u7BA1\u7406",
    "dataAdmin.desc.songs": "\u7BA1\u7406\u4E2D\u6587\u8207\u82F1\u6587\u6B4C\u66F2\u8CC7\u6E90\u3001\u6B4C\u8A5E\u53CA\u7DDA\u4E0A\u532F\u5165\u3002",
    "dataAdmin.title.songs": "\u6B4C\u66F2\u7BA1\u7406",
    "dataAdmin.menu.videos": "\u5F71\u7247\u7BA1\u7406",
    "dataAdmin.desc.videos": "\u7BA1\u7406\u82F1\u6587\u5F71\u7247\u76EE\u9304\u3001\u7DDA\u4E0A\u532F\u5165\u8207\u5B57\u5E55\u64F7\u53D6\u3002",
    "dataAdmin.title.videos": "\u5F71\u7247\u7BA1\u7406",
    "dataAdmin.menu.images": "\u55AE\u5B57\u914D\u5716",
    "dataAdmin.desc.images": "\u7BA1\u7406 EnglishWord \u8A5E\u689D\u914D\u5716\u8207 400px \u7E2E\u5716\u3002",
    "dataAdmin.title.images": "\u55AE\u5B57\u914D\u5716\u7BA1\u7406",
    "dataAdmin.menu.voice": "\u8A9E\u97F3\u7BA1\u7406",
    "dataAdmin.desc.voice": "\u6279\u6B21\u7522\u751F\u8AB2\u7A0B\u6717\u8B80\u97F3\u8A0A\uFF0C\u4E26\u53EF\u5373\u6642\u8A66\u807D\u3002",
    "dataAdmin.title.voice": "\u8AB2\u7A0B\u8A9E\u97F3\u7BA1\u7406",
    "dataAdmin.menu.phone": "\u6587\u5B57\u8FA8\u8B58",
    "dataAdmin.desc.phone": "\u6307\u5B9A\u8CC7\u6599\u593E\u88E1\u7684\u5716\u7247\u7528\u672C\u6A5F\u5927\u6A21\u578B\u9010\u5F35\u64F7\u53D6\u6587\u5B57\uFF0C\u7D50\u679C\u53EF\u7DE8\u8F2F\u4E26\u5B58\u5230 openEDU/tmp\u3002",
    "dataAdmin.title.phone": "\u6587\u5B57\u8FA8\u8B58",
    "dataAdmin.menu.onedrive": "OneDrive \u700F\u89BD",
    "dataAdmin.desc.onedrive": "\u552F\u8B80\u700F\u89BD OneDrive \u672C\u6A5F\u540C\u6B65\u76EE\u9304\u3002",
    "dataAdmin.title.onedrive": "OneDrive \u8CC7\u6599\u700F\u89BD",
    "dataAdmin.menu.imagegen": "\u6587\u5B57\u751F\u5716",
    "dataAdmin.desc.imagegen": "\u8F38\u5165\u4E00\u6BB5\u6587\u5B57\uFF0C\u7528\u672C\u6A5F ComfyUI \u670D\u52D9\u7522\u751F\u5716\u7247\uFF1B\u6A21\u578B\u8207\u8A2D\u5B9A\u4F86\u81EA\u53EF\u9078\u6E05\u55AE\u3002",
    "dataAdmin.title.imagegen": "\u6587\u5B57\u751F\u6210\u5716\u7247",
    "dataAdmin.images.deleteFailed": "\u522A\u9664\u5931\u6557",
    "dataAdmin.phone.loadFailed": "\u8F09\u5165\u5931\u6557",
    "dataAdmin.songs.import.importSuccess": "\u532F\u5165\u6210\u529F",
    "dataAdmin.videos.import.importFailed": "\u532F\u5165\u5931\u6557",
    "dataAdmin.videos.import.searching": "\u641C\u5C0B\u4E2D...",
    "dataAdmin.songs.editFileUnsupported": "\u7DE8\u8F2F\u50C5\u66F4\u65B0\u6B4C\u66F2\u689D\u76EE\uFF1B\u66FF\u63DB\u97F3\u8A0A/\u6B4C\u8A5E\u6A94\u6848\u8ACB\u5148\u522A\u9664\u5F8C\u91CD\u65B0\u65B0\u589E\u3002",
    "dataAdmin.songs.import.audioNotDownloaded": "\u689D\u76EE\u5DF2\u532F\u5165\uFF0C\u4F46\u5F8C\u7AEF\u672A\u4E0B\u8F09\u7DDA\u4E0A\u97F3\u8A0A\uFF1B\u8ACB\u88DC\u5145\u672C\u6A5F\u97F3\u8A0A\u6A94\u6848\u3002",
    "dataAdmin.voice.noProgressNote": "\u5916\u639B\u6C92\u6709\u9032\u5EA6\u4E8B\u4EF6\uFF0C\u751F\u6210\u7D50\u679C\u53EA\u6703\u5728\u8ACB\u6C42\u5B8C\u6210\u5F8C\u986F\u793A\u3002",
    "dataAdmin.oneDrive.rootChangeFailed": "\u8B8A\u66F4\u76EE\u9304\u5931\u6557",
    "dataAdmin.oneDrive.openDevOnly": "\u76EE\u524D\u74B0\u5883\u53EA\u56DE\u50B3\u8DEF\u5F91\uFF0C\u4E0D\u6703\u547C\u53EB\u7CFB\u7D71\u7A0B\u5F0F\u3002",
    "dataAdmin.phone.resultFile": "\u7D50\u679C\u6A94\u540D",
    "dataAdmin.phone.resultFileApply": "\u5957\u7528\u6A94\u540D",
    "dataAdmin.phone.rename": "\u6539\u540D",
    "dataAdmin.phone.renameDone": "\u5DF2\u6539\u540D",
    "dataAdmin.phone.renameFailed": "\u6539\u540D\u5931\u6557",
    "dataAdmin.phone.reloadThumbs": "\u91CD\u65B0\u8F09\u5165\u9810\u89BD",
    "dataAdmin.phone.delete": "\u522A\u9664",
    "dataAdmin.phone.deleteDone": "\u5DF2\u522A\u9664",
    "dataAdmin.phone.deleteFailed": "\u522A\u9664\u5931\u6557",
    "dataAdmin.phone.zoomImage": "\u653E\u5927\u9810\u89BD",
    "dataAdmin.phone.sortName": "\u6309\u540D\u7A31\u6392\u5E8F",
    "dataAdmin.phone.sortNameAsc": "\u540D\u7A31 \u2191",
    "dataAdmin.phone.sortNameDesc": "\u540D\u7A31 \u2193",
    "dataAdmin.phone.resultLoaded": "\u5DF2\u8F09\u5165",
    "dataAdmin.phone.resultNoItems": "\u6A94\u6848\u88E1\u6C92\u6709\u53EF\u7DE8\u8F2F\u7684\u689D\u76EE\uFF0C\u6216 JSON \u7121\u6CD5\u89E3\u6790",
    "dataAdmin.phone.aiSomeFailed": "\u90E8\u5206\u5716\u7247\u8FA8\u8B58\u5931\u6557\uFF0C\u8A73\u60C5\u8ACB\u898B\u4E0B\u65B9\u6E05\u55AE\u3002",
    "dataAdmin.videos.capabilityNote": "\u7DDA\u4E0A\u641C\u5C0B\u3001\u532F\u5165\u8207\u6293\u5B57\u5E55\u4F9D\u8CF4\u5F8C\u7AEF yt-dlp\uFF1B\u7F3A\u5931\u6642\u5F8C\u7AEF\u6703\u56DE\u50B3\u660E\u78BA\u932F\u8AA4\u3002",
    "dataAdmin.phone.setSaveDir": "\u6307\u5B9A\u8CC7\u6599\u593E",
    "dataAdmin.phone.saveDirSet": "\u5DF2\u6307\u5B9A\u8CC7\u6599\u593E",
    "dataAdmin.phone.saveDirFail": "\u6307\u5B9A\u8CC7\u6599\u593E\u5931\u6557",
    "dataAdmin.phone.aiModel": "AI \u6A21\u578B",
    "dataAdmin.phone.aiUrl": "Ollama \u4F4D\u5740",
    "dataAdmin.phone.aiRefreshModels": "\u91CD\u65B0\u6574\u7406\u6A21\u578B",
    "dataAdmin.phone.aiExtract": "AI \u6587\u5B57\u64F7\u53D6",
    "dataAdmin.phone.aiStop": "\u505C\u6B62",
    "dataAdmin.phone.aiNoModel": "\u6C92\u6709\u5DF2\u5B89\u88DD\u4E14\u652F\u63F4 vision \u7684\u6A21\u578B\uFF0C\u8ACB\u5148\u5728 Ollama \u5B89\u88DD\u5F8C\u91CD\u65B0\u6574\u7406\u6A21\u578B\u3002",
    "dataAdmin.phone.aiModelsFailed": "\u8B80\u53D6 Ollama \u6A21\u578B\u6E05\u55AE\u5931\u6557",
    "dataAdmin.phone.aiModelsLoaded": "\u53EF\u7528 vision \u6A21\u578B",
    "dataAdmin.phone.aiBusy": "AI \u8FA8\u8B58\u4E2D",
    "dataAdmin.phone.aiDone": "\u5B8C\u6210",
    "dataAdmin.phone.aiSkipped": "\u7565\u904E\u5DF2\u5B8C\u6210",
    "dataAdmin.phone.aiFailed": "\u5931\u6557",
    "dataAdmin.phone.aiNoText": "\u7121\u6587\u5B57",
    "dataAdmin.phone.aiStopped": "\u5DF2\u505C\u6B62",
    "dataAdmin.phone.aiNote": "AI \u8FA8\u8B58\u4F7F\u7528\u539F\u5716\u3001temperature 0 \u8207\u9010\u5B57\u8F49\u5BEB\u63D0\u793A\uFF1B\u7D50\u679C\u4EE5\u6BCF\u5716\u4E00\u7B46 { filename, content } \u5BEB\u5165 openEDU/tmp \u4E0B\u53EF\u81EA\u8A02\u6A94\u540D\u7684 JSON\uFF0C\u53F3\u5074\u6587\u5B57\u53EF\u76F4\u63A5\u4FEE\u6539\uFF0C\u6539\u5B8C\u9EDE\u300C\u4FDD\u5B58 JSON\u300D\u5BEB\u56DE\u540C\u4E00\u6A94\u6848\u3002\u4E2D\u65B7\u5F8C\u518D\u6B21\u9EDE\u64CA\u6703\u7565\u904E\u5DF2\u5B8C\u6210\u5716\u7247\u3002",
    "dataAdmin.phone.aiSelectAll": "\u5168\u9078\u5716\u7247",
    "dataAdmin.phone.aiResultTitle": "\u64F7\u53D6\u6587\u5B57\uFF08\u53EF\u76F4\u63A5\u4FEE\u6539\uFF09",
    "dataAdmin.phone.aiUpdated": "\u5DF2\u66F4\u65B0\u9805\u76EE",
    "dataAdmin.phone.aiUnmatched": "\u672A\u5C0D\u61C9\u7684\u5716\u7247\u540D",
    "dataAdmin.phone.aiReload": "\u91CD\u65B0\u8F09\u5165",
    "dataAdmin.phone.aiClear": "\u6E05\u7A7A\u6587\u5B57",
    "dataAdmin.phone.aiLoadFailed": "\u8B80\u53D6\u7D50\u679C\u5931\u6557",
    "dataAdmin.voice.capabilityNote": "\u6279\u6B21\u751F\u6210\u4F9D\u8CF4\u5F8C\u7AEF\u5F9E desktop/node_modules \u52D5\u614B\u8F09\u5165 msedge-tts\uFF08\u7CB5\u8A9E\u9084\u9700 opencc-js\uFF09\uFF1B\u7F3A\u5931\u6642\u5F8C\u7AEF\u6703\u56DE\u50B3\u660E\u78BA\u932F\u8AA4\u3002"
  },
  en: {
    "dataAdmin.menuTitle": "Data Admin",
    "dataAdmin.menuDesc": "Compare the local data repository with CDN mirrors: browse directories, probe CDNs, purge caches, preview files and compare text.",
    "dataAdmin.title": "Data Repo / CDN Mirror",
    "dataAdmin.cdn": "CDN",
    "dataAdmin.probe": "Probe CDN",
    "dataAdmin.purge": "Purge Cache",
    "dataAdmin.openBrowser": "Open in Browser",
    "dataAdmin.copyUrl": "Copy URL",
    "dataAdmin.copied": "URL copied",
    "dataAdmin.refresh": "Refresh Tree",
    "dataAdmin.localTree": "Local Repository",
    "dataAdmin.localInfo": "Local Info",
    "dataAdmin.localPreview": "Local Preview",
    "dataAdmin.cdnInfo": "CDN Mirror Info",
    "dataAdmin.cdnPreview": "CDN Preview",
    "dataAdmin.waitFile": "Select a file or folder",
    "dataAdmin.waitProbe": 'Click "Probe CDN" to load the preview',
    "dataAdmin.selectedFolder": "Folder selected",
    "dataAdmin.selectedFile": "File selected",
    "dataAdmin.probing": "Probing...",
    "dataAdmin.probeOk": "Probe OK",
    "dataAdmin.probeFail": "Probe failed",
    "dataAdmin.purgeOk": "Cache purge requested",
    "dataAdmin.purgeFail": "Cache purge failed",
    "dataAdmin.name": "Name",
    "dataAdmin.type": "Type",
    "dataAdmin.path": "Relative path",
    "dataAdmin.size": "Size",
    "dataAdmin.verifiedBytes": "Verified bytes",
    "dataAdmin.modified": "Modified",
    "dataAdmin.url": "URL",
    "dataAdmin.status": "Status",
    "dataAdmin.http": "HTTP",
    "dataAdmin.same": "Local and CDN content match",
    "dataAdmin.diff": "Local and CDN content differ",
    "dataAdmin.truncated": "Large file: first 512KB compared only",
    "dataAdmin.folderHint": "Folders are not probed; select a file",
    "dataAdmin.noPreview": "No preview for this type; copy the URL to open it in a browser",
    "dataAdmin.loadFailed": "Failed to load directory",
    "dataAdmin.readFailed": "Failed to read file",
    "dataAdmin.compare": "Compare",
    "dataAdmin.elapsed": "Elapsed",
    "dataAdmin.menu.songs": "Songs",
    "dataAdmin.desc.songs": "Manage Chinese/English songs, lyrics and online imports.",
    "dataAdmin.title.songs": "Song Manager",
    "dataAdmin.menu.videos": "Videos",
    "dataAdmin.desc.videos": "Manage the English video catalog, online imports and transcripts.",
    "dataAdmin.title.videos": "Video Manager",
    "dataAdmin.menu.images": "Word Images",
    "dataAdmin.desc.images": "Manage EnglishWord images and 400px thumbnails.",
    "dataAdmin.title.images": "Word Image Manager",
    "dataAdmin.menu.voice": "Voice",
    "dataAdmin.desc.voice": "Batch-generate course narration and preview voices instantly.",
    "dataAdmin.title.voice": "Course Voice Manager",
    "dataAdmin.menu.phone": "Text Recognition",
    "dataAdmin.desc.phone": "Extract text from images in a local folder with a local vision model; edit results and save to openEDU/tmp.",
    "dataAdmin.title.phone": "Text Recognition",
    "dataAdmin.menu.onedrive": "OneDrive Browser",
    "dataAdmin.desc.onedrive": "Read-only browser for the local OneDrive sync folder.",
    "dataAdmin.title.onedrive": "OneDrive Browser",
    "dataAdmin.menu.imagegen": "Text to Image",
    "dataAdmin.desc.imagegen": "Turn text into an image with a local ComfyUI server; models come from an optional list.",
    "dataAdmin.title.imagegen": "Text to Image",
    "dataAdmin.images.deleteFailed": "Delete failed",
    "dataAdmin.phone.loadFailed": "Load failed",
    "dataAdmin.songs.import.importSuccess": "Imported successfully",
    "dataAdmin.videos.import.importFailed": "Import failed",
    "dataAdmin.videos.import.searching": "Searching...",
    "dataAdmin.songs.editFileUnsupported": "Editing updates metadata only; delete and re-add the song to replace audio or lyrics files.",
    "dataAdmin.songs.import.audioNotDownloaded": "Entry imported, but the backend did not download the online audio; add a local audio file to finish.",
    "dataAdmin.voice.noProgressNote": "The plugin has no progress events; results appear only after the request completes.",
    "dataAdmin.oneDrive.rootChangeFailed": "Failed to change folder",
    "dataAdmin.oneDrive.openDevOnly": "This environment returns the path only; no system app is launched.",
    "dataAdmin.phone.resultFile": "Result file",
    "dataAdmin.phone.resultFileApply": "Apply name",
    "dataAdmin.phone.rename": "Rename",
    "dataAdmin.phone.renameDone": "Renamed",
    "dataAdmin.phone.renameFailed": "Rename failed",
    "dataAdmin.phone.reloadThumbs": "Reload previews",
    "dataAdmin.phone.delete": "Delete",
    "dataAdmin.phone.deleteDone": "Deleted",
    "dataAdmin.phone.deleteFailed": "Delete failed",
    "dataAdmin.phone.zoomImage": "View large image",
    "dataAdmin.phone.sortName": "Sort by name",
    "dataAdmin.phone.sortNameAsc": "Name \u2191",
    "dataAdmin.phone.sortNameDesc": "Name \u2193",
    "dataAdmin.phone.resultLoaded": "Loaded",
    "dataAdmin.phone.resultNoItems": "No editable entries in the file, or the JSON cannot be parsed",
    "dataAdmin.phone.aiSomeFailed": "Some images failed recognition; see the list below.",
    "dataAdmin.videos.capabilityNote": "Online search, import and transcript fetching need backend yt-dlp; the backend returns a clear error when it is missing.",
    "dataAdmin.phone.setSaveDir": "Set folder",
    "dataAdmin.phone.saveDirSet": "Folder set",
    "dataAdmin.phone.saveDirFail": "Could not set folder",
    "dataAdmin.phone.aiModel": "AI model",
    "dataAdmin.phone.aiUrl": "Ollama URL",
    "dataAdmin.phone.aiRefreshModels": "Refresh models",
    "dataAdmin.phone.aiExtract": "AI text extraction",
    "dataAdmin.phone.aiStop": "Stop",
    "dataAdmin.phone.aiNoModel": "No installed vision model. Install one in Ollama and refresh models.",
    "dataAdmin.phone.aiModelsFailed": "Could not load Ollama models",
    "dataAdmin.phone.aiModelsLoaded": "Vision models",
    "dataAdmin.phone.aiBusy": "AI reading",
    "dataAdmin.phone.aiDone": "Done",
    "dataAdmin.phone.aiSkipped": "skipped",
    "dataAdmin.phone.aiFailed": "failed",
    "dataAdmin.phone.aiNoText": "no text",
    "dataAdmin.phone.aiStopped": "Stopped",
    "dataAdmin.phone.aiNote": 'AI extraction sends the original image with temperature 0 and a strict transcription prompt. Each image is written as one { filename, content } entry into a renameable JSON file in openEDU/tmp; edit the text on the right and click "Save JSON" to write it back. Clicking again resumes by skipping finished images.',
    "dataAdmin.phone.aiSelectAll": "Select all images",
    "dataAdmin.phone.aiResultTitle": "Extracted text (editable)",
    "dataAdmin.phone.aiUpdated": "updated",
    "dataAdmin.phone.aiUnmatched": "unmatched",
    "dataAdmin.phone.aiReload": "Reload",
    "dataAdmin.phone.aiClear": "Clear text",
    "dataAdmin.phone.aiLoadFailed": "Could not read result",
    "dataAdmin.voice.capabilityNote": "Batch generation needs backend msedge-tts loaded from desktop/node_modules (Cantonese also needs opencc-js); the backend returns a clear error when either is missing."
  }
};
var allMessages = {
  "zh-CN": { ...messages["zh-CN"], ...legacyMessages["zh-CN"] },
  "zh-TW": { ...messages["zh-TW"], ...legacyMessages["zh-TW"] },
  en: { ...messages.en, ...legacyMessages.en }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, allMessages, ctx.t);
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
      const messages3 = Array.isArray(status.messages) ? JSON.stringify(status.messages) : "";
      throw new ComfyError("execution", messages3.slice(0, 400) || "execution error");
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

// plugins/image-gen/src/i18n.ts
var messages2 = {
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
function createT2(ctx) {
  return createPluginTranslator(ctx.locale, messages2, ctx.t);
}

// plugins/image-gen/src/index.tsx
var ENTRY_ID = "image-gen";
var ROUTE = "/admin/data/imagegen";
var ICON = "\u{1F5BC}\uFE0F";
var MENU_KEY = "dataAdmin.menu.imagegen";
var DESC_KEY = "dataAdmin.desc.imagegen";
var TITLE_KEY = "dataAdmin.title.imagegen";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dataApi = ctx.getApi("data-admin-core");
    if (!dataApi) throw new Error(`${ENTRY_ID} requires the platform data admin API`);
    const contentApi = ctx.getApi("content-core");
    const modelsUrl = contentApi?.assetUrl("AI", "image-models.json") ?? null;
    const t = createT(ctx);
    dataApi.registerDataEntry({
      id: ENTRY_ID,
      title: t(MENU_KEY),
      route: ROUTE,
      icon: ICON,
      description: t(DESC_KEY)
    });
    ctx.registerRoute({
      path: ROUTE,
      title: t(TITLE_KEY),
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(ImageGenPage, { t: createT2(routeCtx), locale: routeCtx.locale, modelsUrl })
    });
    cleanup = () => dataApi.unregisterDataEntry(ENTRY_ID);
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
