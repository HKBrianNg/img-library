// plugins/data-admin-phone/manifest.json
var manifest_default = {
  id: "data-admin-phone",
  name: "Phone Files Admin",
  nameI18n: {
    "zh-CN": "\u624B\u673A\u6587\u4EF6",
    "zh-TW": "\u624B\u6A5F\u6A94\u6848",
    en: "Phone Files Admin"
  },
  version: "1.0.0",
  entitlement: "data-admin",
  publisher: "OpenEDU Labs",
  description: "\u624B\u673A\u6587\u4EF6\uFF1A\u624B\u673A\u8FDE\u63A5\u3001\u6863\u6848\u4F20\u8F93\u3001\u56FE\u7247 OCR \u4E0E\u8BFE\u7A0B\u5E93\u7F16\u8F91\u3002",
  descriptionI18n: {
    "zh-CN": "\u624B\u673A\u6587\u4EF6\uFF1A\u624B\u673A\u8FDE\u63A5\u3001\u6863\u6848\u4F20\u8F93\u3001\u56FE\u7247 OCR \u4E0E\u8BFE\u7A0B\u5E93\u7F16\u8F91\u3002",
    "zh-TW": "\u624B\u6A5F\u6A94\u6848\uFF1A\u624B\u6A5F\u9023\u7DDA\u3001\u6A94\u6848\u50B3\u8F38\u3001\u5716\u7247 OCR \u8207\u8AB2\u7A0B\u5EAB\u7DE8\u8F2F\u3002",
    en: "Manage phone connection, file transfer, image OCR and course library editing."
  },
  icon: "\u{1F4F1}",
  downloads: 600,
  rating: 4.6,
  ratingCount: 12,
  publishedAt: "2026-12-10",
  lastUpdated: "2026-12-10",
  categories: [
    "data-admin",
    "management"
  ],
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
    "dataAdmin.phone.openFolder": "\u6253\u5F00\u6240\u5728\u6587\u4EF6\u5939",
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
    "dataAdmin.phone.dirHint": "\u52FE\u9009\u56FE\u7247\u540E\u70B9\u300C\u5F00\u59CB\u63D0\u53D6\u300D\uFF0C\u975E\u56FE\u7247\u6587\u4EF6\u4E0D\u53EF\u52FE\u9009",
    "dataAdmin.phone.ocrLangSc": "\u7B80\u4F53\u4E2D\u6587 + \u82F1\u6587",
    "dataAdmin.phone.ocrLangTc": "\u7E41\u9AD4\u4E2D\u6587 + \u82F1\u6587",
    "dataAdmin.phone.ocrLangEn": "English",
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
    "dataAdmin.phone.camera.title": "\u624B\u673A\u76F8\u673A",
    "dataAdmin.phone.camera.step1": "\u7B2C 1 \u6B65\uFF1A\u624B\u673A\u548C\u7535\u8111\u8FDE\u540C\u4E00\u4E2A Wi-Fi",
    "dataAdmin.phone.camera.step2": "\u7B2C 2 \u6B65\uFF1A\u7528\u624B\u673A\u626B\u4E0B\u9762\u7684\u4E8C\u7EF4\u7801\uFF08\u6216\u8F93\u5165\u7F51\u5740\uFF09",
    "dataAdmin.phone.camera.step3": "\u7B2C 3 \u6B65\uFF1A\u5728\u624B\u673A\u4E0A\u5141\u8BB8\u76F8\u673A\u6743\u9650\uFF0C\u753B\u9762\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC",
    "dataAdmin.phone.camera.urlLabel": "\u624B\u673A\u6D4F\u89C8\u5668\u6253\u5F00\u8FD9\u4E2A\u7F51\u5740\uFF1A",
    "dataAdmin.phone.camera.waiting": "\u7B49\u5F85\u624B\u673A\u8FDE\u63A5\u2026",
    "dataAdmin.phone.camera.connected": "\u5DF2\u8FDE\u63A5\u624B\u673A\u76F8\u673A",
    "dataAdmin.phone.camera.disconnected": "\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u5237\u65B0\u624B\u673A\u9875\u9762\u91CD\u8BD5",
    "dataAdmin.phone.camera.certHint": "\u624B\u673A\u6D4F\u89C8\u5668\u63D0\u793A\u300C\u4E0D\u5B89\u5168 / \u8BC1\u4E66\u65E0\u6548\u300D\u65F6\uFF1A\u70B9\u300C\u9AD8\u7EA7\u300D\u2192\u300C\u7EE7\u7EED\u8BBF\u95EE\u300D\u5373\u53EF\uFF0C\u8FD9\u662F\u672C\u673A\u81EA\u7B7E\u540D\u8BC1\u4E66\uFF0C\u5C5E\u6B63\u5E38\u73B0\u8C61",
    "dataAdmin.phone.camera.httpsFailed": "\u8FDE\u63A5\u670D\u52A1\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u91CD\u542F\u5E94\u7528\u91CD\u8BD5",
    "dataAdmin.phone.camera.noVideo": "\u5C1A\u672A\u6536\u5230\u5F71\u50CF",
    "dataAdmin.phone.camera.noLan": "\u7535\u8111\u8FD8\u6CA1\u68C0\u6D4B\u5230\u5C40\u57DF\u7F51\u5730\u5740\u3002\u8BF7\u8BA9\u7535\u8111\u8FDE\u4E0A Wi-Fi\uFF08\u6216\u6709\u7EBF\u7F51\u7EDC\uFF09\uFF0C\u518D\u70B9\u300C\u91CD\u65B0\u68C0\u6D4B\u300D\u3002\u624B\u673A\u4E0D\u80FD\u626B 127.0.0.1\u3002",
    "dataAdmin.phone.camera.recheck": "\u91CD\u65B0\u68C0\u6D4B",
    "dataAdmin.phone.camera.chooseIp": "\u8FDE\u4E0D\u4E0A\u65F6\uFF0C\u8BD5\u8BD5\u7535\u8111\u7684\u5176\u4ED6\u5730\u5740\uFF1A",
    "dataAdmin.phone.camera.wifiHint": "\u624B\u673A\u548C\u7535\u8111\u5FC5\u987B\u8FDE\u540C\u4E00\u4E2A Wi-Fi",
    "dataAdmin.phone.camera.rotate": "\u65CB\u8F6C 90\xB0",
    "dataAdmin.phone.camera.resetRotation": "\u590D\u4F4D",
    "dataAdmin.phone.camera.photo": "\u62CD\u7167",
    "dataAdmin.phone.camera.record": "\u5F00\u59CB\u5F55\u50CF",
    "dataAdmin.phone.camera.stopRecord": "\u505C\u6B62\u5F55\u50CF",
    "dataAdmin.phone.camera.openFolder": "\u6253\u5F00\u5B58\u6863\u6587\u4EF6\u5939",
    "dataAdmin.phone.camera.saved": "\u5DF2\u4FDD\u5B58",
    "dataAdmin.phone.camera.needVideo": "\u8BF7\u5148\u8FDE\u63A5\u624B\u673A\u76F8\u673A",
    "dataAdmin.phone.camera.tabConnect": "\u8FDE\u63A5",
    "dataAdmin.phone.camera.tabVideo": "\u5F71\u50CF\u4E0E\u8BC6\u522B",
    "dataAdmin.phone.camera.ocr": "\u8BC6\u522B\u753B\u9762\u6587\u5B57",
    "dataAdmin.phone.camera.ocrBusy": "\u8BC6\u522B\u4E2D\u2026",
    "dataAdmin.phone.camera.ocrEmpty": "\u672A\u8BC6\u522B\u5230\u6587\u5B57",
    "dataAdmin.phone.camera.copyText": "\u590D\u5236",
    "dataAdmin.phone.camera.saveText": "\u4FDD\u5B58\u6587\u5B57",
    "dataAdmin.phone.camera.copied": "\u5DF2\u590D\u5236",
    "dataAdmin.phone.camera.ocrTrad": "\u7E41\u9AD4\u8B58\u5225",
    "dataAdmin.phone.camera.ocrFail": "\u8BC6\u522B\u5931\u8D25",
    "dataAdmin.phone.camera.ocrLangSc": "\u7B80\u4F53\u4E2D\u6587",
    "dataAdmin.phone.camera.ocrLangTc": "\u7E41\u9AD4\u4E2D\u6587",
    "dataAdmin.phone.camera.ocrLangEn": "English",
    "dataAdmin.phone.camera.ocrLowQuality": "\u8BC6\u522B\u8D28\u91CF\u504F\u4F4E\uFF0C\u8BF7\u628A\u6587\u5B57\u62CD\u5927\u3001\u62CD\u6B63\u3001\u5149\u7EBF\u5145\u8DB3\u540E\u518D\u8BD5",
    "dataAdmin.phone.camera.ocrPhotoTitle": "\u4ECE\u7167\u7247\u6846\u9009\u8BC6\u522B",
    "dataAdmin.phone.camera.ocrPhotoHint": "\u5148\u62CD\u4E00\u5F20\u7167\u7247\uFF0C\u5373\u53EF\u5728\u8FD9\u91CC\u6846\u9009\u8BC6\u522B",
    "dataAdmin.phone.camera.ocrSelectHint": "\u5728\u7167\u7247\u4E0A\u62D6\u51FA\u8981\u8BC6\u522B\u7684\u533A\u57DF",
    "dataAdmin.phone.camera.ocrRecognizeSel": "\u8BC6\u522B\u6240\u9009\u533A\u57DF",
    "dataAdmin.phone.camera.ocrClearSel": "\u6E05\u9664\u9009\u533A",
    "dataAdmin.phone.camera.pageTitle": "OpenEDU \u76F8\u673A\u8FDE\u63A5",
    "dataAdmin.phone.camera.phoneStart": "\u5141\u8BB8\u76F8\u673A\u6743\u9650\u540E\uFF0C\u753B\u9762\u4F1A\u81EA\u52A8\u4F20\u5230\u7535\u8111",
    "dataAdmin.phone.camera.phoneDenied": "\u76F8\u673A\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u8BBE\u7F6E\u91CC\u5141\u8BB8\u540E\u91CD\u8BD5",
    "dataAdmin.phone.camera.phoneFailed": "\u65E0\u6CD5\u6253\u5F00\u76F8\u673A\uFF0C\u8BF7\u91CD\u8BD5",
    "dataAdmin.phone.camera.phoneConnecting": "\u6B63\u5728\u8FDE\u63A5\u7535\u8111\u2026",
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
    "dataAdmin.phone.openFolder": "\u958B\u555F\u6240\u5728\u8CC7\u6599\u593E",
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
    "dataAdmin.phone.dirHint": "\u52FE\u9078\u5716\u7247\u5F8C\u9EDE\u300C\u958B\u59CB\u64F7\u53D6\u300D\uFF0C\u975E\u5716\u7247\u6A94\u6848\u4E0D\u53EF\u52FE\u9078",
    "dataAdmin.phone.ocrLangSc": "\u7C21\u9AD4\u4E2D\u6587 + \u82F1\u6587",
    "dataAdmin.phone.ocrLangTc": "\u7E41\u9AD4\u4E2D\u6587 + \u82F1\u6587",
    "dataAdmin.phone.ocrLangEn": "English",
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
    "dataAdmin.phone.camera.title": "\u624B\u6A5F\u76F8\u6A5F",
    "dataAdmin.phone.camera.step1": "\u7B2C 1 \u6B65\uFF1A\u624B\u6A5F\u548C\u96FB\u8166\u9023\u540C\u4E00\u500B Wi-Fi",
    "dataAdmin.phone.camera.step2": "\u7B2C 2 \u6B65\uFF1A\u7528\u624B\u6A5F\u6383\u4E0B\u9762\u7684\u4E8C\u7DAD\u78BC\uFF08\u6216\u8F38\u5165\u7DB2\u5740\uFF09",
    "dataAdmin.phone.camera.step3": "\u7B2C 3 \u6B65\uFF1A\u5728\u624B\u6A5F\u4E0A\u5141\u8A31\u76F8\u6A5F\u6B0A\u9650\uFF0C\u756B\u9762\u6703\u81EA\u52D5\u51FA\u73FE\u5728\u9019\u88E1",
    "dataAdmin.phone.camera.urlLabel": "\u624B\u6A5F\u700F\u89BD\u5668\u6253\u958B\u9019\u500B\u7DB2\u5740\uFF1A",
    "dataAdmin.phone.camera.waiting": "\u7B49\u5F85\u624B\u6A5F\u9023\u63A5\u2026",
    "dataAdmin.phone.camera.connected": "\u5DF2\u9023\u63A5\u624B\u6A5F\u76F8\u6A5F",
    "dataAdmin.phone.camera.disconnected": "\u9023\u63A5\u5DF2\u65B7\u958B\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406\u624B\u6A5F\u9801\u9762\u91CD\u8A66",
    "dataAdmin.phone.camera.certHint": "\u624B\u6A5F\u700F\u89BD\u5668\u63D0\u793A\u300C\u4E0D\u5B89\u5168 / \u6191\u8B49\u7121\u6548\u300D\u6642\uFF1A\u9EDE\u300C\u9032\u968E\u300D\u2192\u300C\u7E7C\u7E8C\u8A2A\u554F\u300D\u5373\u53EF\uFF0C\u9019\u662F\u672C\u6A5F\u81EA\u7C3D\u6191\u8B49\uFF0C\u5C6C\u6B63\u5E38\u73FE\u8C61",
    "dataAdmin.phone.camera.httpsFailed": "\u9023\u63A5\u670D\u52D9\u555F\u52D5\u5931\u6557\uFF0C\u8ACB\u91CD\u555F\u61C9\u7528\u7A0B\u5F0F\u91CD\u8A66",
    "dataAdmin.phone.camera.noVideo": "\u5C1A\u672A\u6536\u5230\u5F71\u50CF",
    "dataAdmin.phone.camera.noLan": "\u96FB\u8166\u9084\u6C92\u6AA2\u6E2C\u5230\u5340\u57DF\u7DB2\u8DEF\u4F4D\u5740\u3002\u8ACB\u8B93\u96FB\u8166\u9023\u4E0A Wi-Fi\uFF08\u6216\u6709\u7DDA\u7DB2\u8DEF\uFF09\uFF0C\u518D\u9EDE\u300C\u91CD\u65B0\u6AA2\u6E2C\u300D\u3002\u624B\u6A5F\u4E0D\u80FD\u6383 127.0.0.1\u3002",
    "dataAdmin.phone.camera.recheck": "\u91CD\u65B0\u6AA2\u6E2C",
    "dataAdmin.phone.camera.chooseIp": "\u9023\u4E0D\u4E0A\u6642\uFF0C\u8A66\u8A66\u96FB\u8166\u7684\u5176\u4ED6\u4F4D\u5740\uFF1A",
    "dataAdmin.phone.camera.wifiHint": "\u624B\u6A5F\u548C\u96FB\u8166\u5FC5\u9808\u9023\u540C\u4E00\u500B Wi-Fi",
    "dataAdmin.phone.camera.rotate": "\u65CB\u8F49 90\xB0",
    "dataAdmin.phone.camera.resetRotation": "\u91CD\u8A2D",
    "dataAdmin.phone.camera.photo": "\u62CD\u7167",
    "dataAdmin.phone.camera.record": "\u958B\u59CB\u9304\u5F71",
    "dataAdmin.phone.camera.stopRecord": "\u505C\u6B62\u9304\u5F71",
    "dataAdmin.phone.camera.openFolder": "\u6253\u958B\u5B58\u6A94\u8CC7\u6599\u593E",
    "dataAdmin.phone.camera.saved": "\u5DF2\u4FDD\u5B58",
    "dataAdmin.phone.camera.needVideo": "\u8ACB\u5148\u9023\u63A5\u624B\u6A5F\u76F8\u6A5F",
    "dataAdmin.phone.camera.tabConnect": "\u9023\u63A5",
    "dataAdmin.phone.camera.tabVideo": "\u5F71\u50CF\u8207\u8B58\u5225",
    "dataAdmin.phone.camera.ocr": "\u8B58\u5225\u756B\u9762\u6587\u5B57",
    "dataAdmin.phone.camera.ocrBusy": "\u8B58\u5225\u4E2D\u2026",
    "dataAdmin.phone.camera.ocrEmpty": "\u672A\u8B58\u5225\u5230\u6587\u5B57",
    "dataAdmin.phone.camera.copyText": "\u8907\u88FD",
    "dataAdmin.phone.camera.saveText": "\u4FDD\u5B58\u6587\u5B57",
    "dataAdmin.phone.camera.copied": "\u5DF2\u8907\u88FD",
    "dataAdmin.phone.camera.ocrTrad": "\u7E41\u9AD4\u8B58\u5225",
    "dataAdmin.phone.camera.ocrFail": "\u8B58\u5225\u5931\u6557",
    "dataAdmin.phone.camera.ocrLangSc": "\u7C21\u9AD4\u4E2D\u6587",
    "dataAdmin.phone.camera.ocrLangTc": "\u7E41\u9AD4\u4E2D\u6587",
    "dataAdmin.phone.camera.ocrLangEn": "English",
    "dataAdmin.phone.camera.ocrLowQuality": "\u8B58\u5225\u54C1\u8CEA\u504F\u4F4E\uFF0C\u8ACB\u628A\u6587\u5B57\u62CD\u5927\u3001\u62CD\u6B63\u3001\u5149\u7DDA\u5145\u8DB3\u5F8C\u518D\u8A66",
    "dataAdmin.phone.camera.ocrPhotoTitle": "\u5F9E\u7167\u7247\u6846\u9078\u8B58\u5225",
    "dataAdmin.phone.camera.ocrPhotoHint": "\u5148\u62CD\u4E00\u5F35\u7167\u7247\uFF0C\u5373\u53EF\u5728\u9019\u88E1\u6846\u9078\u8B58\u5225",
    "dataAdmin.phone.camera.ocrSelectHint": "\u5728\u7167\u7247\u4E0A\u62D6\u51FA\u8981\u8B58\u5225\u7684\u5340\u57DF",
    "dataAdmin.phone.camera.ocrRecognizeSel": "\u8B58\u5225\u6240\u9078\u5340\u57DF",
    "dataAdmin.phone.camera.ocrClearSel": "\u6E05\u9664\u9078\u5340",
    "dataAdmin.phone.camera.pageTitle": "OpenEDU \u76F8\u6A5F\u9023\u63A5",
    "dataAdmin.phone.camera.phoneStart": "\u5141\u8A31\u76F8\u6A5F\u6B0A\u9650\u5F8C\uFF0C\u756B\u9762\u6703\u81EA\u52D5\u50B3\u5230\u96FB\u8166",
    "dataAdmin.phone.camera.phoneDenied": "\u76F8\u6A5F\u6B0A\u9650\u88AB\u62D2\u7D55\uFF0C\u8ACB\u5728\u700F\u89BD\u5668\u8A2D\u5B9A\u88E1\u5141\u8A31\u5F8C\u91CD\u8A66",
    "dataAdmin.phone.camera.phoneFailed": "\u7121\u6CD5\u6253\u958B\u76F8\u6A5F\uFF0C\u8ACB\u91CD\u8A66",
    "dataAdmin.phone.camera.phoneConnecting": "\u6B63\u5728\u9023\u63A5\u96FB\u8166\u2026",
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
    "dataAdmin.phone.openFolder": "Open folder",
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
    "dataAdmin.phone.dirHint": 'Tick images then click "Extract text"; non-image files cannot be selected',
    "dataAdmin.phone.ocrLangSc": "Simplified Chinese + English",
    "dataAdmin.phone.ocrLangTc": "Traditional Chinese + English",
    "dataAdmin.phone.ocrLangEn": "English",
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
    "dataAdmin.phone.camera.title": "Phone Camera",
    "dataAdmin.phone.camera.step1": "Step 1: Connect your phone to the same Wi-Fi as this computer",
    "dataAdmin.phone.camera.step2": "Step 2: Scan the QR code below (or type the URL) on your phone",
    "dataAdmin.phone.camera.step3": "Step 3: Allow camera access on the phone; the picture appears here automatically",
    "dataAdmin.phone.camera.urlLabel": "Open this URL in the phone browser:",
    "dataAdmin.phone.camera.waiting": "Waiting for your phone\u2026",
    "dataAdmin.phone.camera.connected": "Phone camera connected",
    "dataAdmin.phone.camera.disconnected": "Disconnected. Refresh the phone page and try again",
    "dataAdmin.phone.camera.certHint": 'If the phone browser warns about an invalid certificate: tap "Advanced" \u2192 "Proceed". This is a self-signed certificate generated on this computer \u2014 it is normal',
    "dataAdmin.phone.camera.httpsFailed": "Failed to start the relay service. Restart the app and try again",
    "dataAdmin.phone.camera.noVideo": "No video yet",
    "dataAdmin.phone.camera.noLan": 'No LAN address detected on this computer. Connect the computer to Wi-Fi (or Ethernet), then tap "Recheck". A phone can never open 127.0.0.1.',
    "dataAdmin.phone.camera.recheck": "Recheck",
    "dataAdmin.phone.camera.chooseIp": "If the phone cannot connect, try another address of this computer:",
    "dataAdmin.phone.camera.wifiHint": "The phone and the computer must be on the same Wi-Fi",
    "dataAdmin.phone.camera.rotate": "Rotate 90\xB0",
    "dataAdmin.phone.camera.resetRotation": "Reset",
    "dataAdmin.phone.camera.photo": "Take photo",
    "dataAdmin.phone.camera.record": "Start recording",
    "dataAdmin.phone.camera.stopRecord": "Stop recording",
    "dataAdmin.phone.camera.openFolder": "Open captures folder",
    "dataAdmin.phone.camera.saved": "Saved",
    "dataAdmin.phone.camera.needVideo": "Connect the phone camera first",
    "dataAdmin.phone.camera.tabConnect": "Connect",
    "dataAdmin.phone.camera.tabVideo": "Video & OCR",
    "dataAdmin.phone.camera.ocr": "Recognize text",
    "dataAdmin.phone.camera.ocrBusy": "Recognizing\u2026",
    "dataAdmin.phone.camera.ocrEmpty": "No text found",
    "dataAdmin.phone.camera.copyText": "Copy",
    "dataAdmin.phone.camera.saveText": "Save text",
    "dataAdmin.phone.camera.copied": "Copied",
    "dataAdmin.phone.camera.ocrTrad": "Traditional Chinese",
    "dataAdmin.phone.camera.ocrFail": "Recognition failed",
    "dataAdmin.phone.camera.ocrLangSc": "Simplified + English",
    "dataAdmin.phone.camera.ocrLangTc": "Traditional + English",
    "dataAdmin.phone.camera.ocrLangEn": "English only",
    "dataAdmin.phone.camera.ocrLowQuality": "Low recognition quality. Hold text larger, straight and well-lit, then try again",
    "dataAdmin.phone.camera.ocrPhotoTitle": "Select & recognize from photo",
    "dataAdmin.phone.camera.ocrPhotoHint": "Take a photo first, then select an area here to recognize",
    "dataAdmin.phone.camera.ocrSelectHint": "Drag on the photo to select the text area",
    "dataAdmin.phone.camera.ocrRecognizeSel": "Recognize selection",
    "dataAdmin.phone.camera.ocrClearSel": "Clear",
    "dataAdmin.phone.camera.pageTitle": "OpenEDU Camera",
    "dataAdmin.phone.camera.phoneStart": "Allow camera access and the live video will show up on your computer",
    "dataAdmin.phone.camera.phoneDenied": "Camera permission denied. Allow it in browser settings and retry",
    "dataAdmin.phone.camera.phoneFailed": "Could not open the camera. Please try again",
    "dataAdmin.phone.camera.phoneConnecting": "Connecting to the computer\u2026",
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
    "dataAdmin.menu.phone": "\u624B\u673A\u6587\u4EF6",
    "dataAdmin.desc.phone": "\u624B\u673A\u8FDE\u63A5\u3001\u6863\u6848\u4F20\u8F93\u3001\u56FE\u7247 OCR \u4E0E\u8BFE\u7A0B\u5E93\u7F16\u8F91\u3002",
    "dataAdmin.title.phone": "\u624B\u673A\u6587\u4EF6\u7BA1\u7406",
    "dataAdmin.menu.onedrive": "OneDrive \u6D4F\u89C8",
    "dataAdmin.desc.onedrive": "\u53EA\u8BFB\u6D4F\u89C8 OneDrive \u672C\u5730\u540C\u6B65\u76EE\u5F55\u3002",
    "dataAdmin.title.onedrive": "OneDrive \u8D44\u6599\u6D4F\u89C8",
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
    "dataAdmin.phone.openDevOnly": "\u5F53\u524D\u73AF\u5883\u53EA\u8FD4\u56DE\u8DEF\u5F84\uFF0C\u4E0D\u4F1A\u8C03\u7528\u7CFB\u7EDF\u6587\u4EF6\u7BA1\u7406\u5668\u3002",
    "dataAdmin.phone.ocrSomeFailed": "\u90E8\u5206\u56FE\u7247\u8BC6\u522B\u5931\u8D25\uFF0C\u8BE6\u60C5\u89C1\u4E0B\u65B9\u7ED3\u679C\u3002",
    "dataAdmin.videos.capabilityNote": "\u5728\u7EBF\u641C\u7D22\u3001\u5BFC\u5165\u4E0E\u6293\u5B57\u5E55\u4F9D\u8D56\u540E\u7AEF yt-dlp\uFF1B\u7F3A\u5931\u65F6\u540E\u7AEF\u4F1A\u8FD4\u56DE\u660E\u786E\u9519\u8BEF\u3002",
    "dataAdmin.phone.ocrNote": "OCR \u4F9D\u8D56\u540E\u7AEF tesseract\uFF1B\u7F3A\u5931\u65F6\u540E\u7AEF\u4F1A\u8FD4\u56DE\u660E\u786E\u9519\u8BEF\u3002",
    "dataAdmin.phone.relayDevNote": "dev \u73AF\u5883\u6CA1\u6709 relay/\u6444\u50CF\u5934\u80FD\u529B\uFF0C\u8FD9\u91CC\u53EA\u663E\u793A\u540E\u7AEF\u8FD4\u56DE\u7684\u72B6\u6001\u4E0E\u8DEF\u5F84\u3002",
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
    "dataAdmin.phone.aiNote": "AI \u8BC6\u522B\u4F7F\u7528\u539F\u56FE\u3001temperature 0 \u4E0E\u9010\u5B57\u8F6C\u5199\u63D0\u793A\uFF0C\u7ED3\u679C\u9010\u5F20\u5199\u8FDB\u6240\u9009 content.json\uFF1B\u4E2D\u65AD\u540E\u518D\u6B21\u70B9\u51FB\u4F1A\u8DF3\u8FC7\u5DF2\u5B8C\u6210\u56FE\u7247\u3002",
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
    "dataAdmin.menu.phone": "\u624B\u6A5F\u6A94\u6848",
    "dataAdmin.desc.phone": "\u624B\u6A5F\u9023\u7DDA\u3001\u6A94\u6848\u50B3\u8F38\u3001\u5716\u7247 OCR \u8207\u8AB2\u7A0B\u5EAB\u7DE8\u8F2F\u3002",
    "dataAdmin.title.phone": "\u624B\u6A5F\u6A94\u6848\u7BA1\u7406",
    "dataAdmin.menu.onedrive": "OneDrive \u700F\u89BD",
    "dataAdmin.desc.onedrive": "\u552F\u8B80\u700F\u89BD OneDrive \u672C\u6A5F\u540C\u6B65\u76EE\u9304\u3002",
    "dataAdmin.title.onedrive": "OneDrive \u8CC7\u6599\u700F\u89BD",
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
    "dataAdmin.phone.openDevOnly": "\u76EE\u524D\u74B0\u5883\u53EA\u56DE\u50B3\u8DEF\u5F91\uFF0C\u4E0D\u6703\u547C\u53EB\u7CFB\u7D71\u6A94\u6848\u7BA1\u7406\u54E1\u3002",
    "dataAdmin.phone.ocrSomeFailed": "\u90E8\u5206\u5716\u7247\u8FA8\u8B58\u5931\u6557\uFF0C\u8A73\u60C5\u8ACB\u898B\u4E0B\u65B9\u7D50\u679C\u3002",
    "dataAdmin.videos.capabilityNote": "\u7DDA\u4E0A\u641C\u5C0B\u3001\u532F\u5165\u8207\u6293\u5B57\u5E55\u4F9D\u8CF4\u5F8C\u7AEF yt-dlp\uFF1B\u7F3A\u5931\u6642\u5F8C\u7AEF\u6703\u56DE\u50B3\u660E\u78BA\u932F\u8AA4\u3002",
    "dataAdmin.phone.ocrNote": "OCR \u4F9D\u8CF4\u5F8C\u7AEF tesseract\uFF1B\u7F3A\u5931\u6642\u5F8C\u7AEF\u6703\u56DE\u50B3\u660E\u78BA\u932F\u8AA4\u3002",
    "dataAdmin.phone.relayDevNote": "dev \u74B0\u5883\u6C92\u6709 relay/\u651D\u5F71\u6A5F\u80FD\u529B\uFF0C\u9019\u88E1\u53EA\u986F\u793A\u5F8C\u7AEF\u56DE\u50B3\u7684\u72C0\u614B\u8207\u8DEF\u5F91\u3002",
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
    "dataAdmin.phone.aiNote": "AI \u8FA8\u8B58\u4F7F\u7528\u539F\u5716\u3001temperature 0 \u8207\u9010\u5B57\u8F49\u5BEB\u63D0\u793A\uFF0C\u7D50\u679C\u9010\u5F35\u5BEB\u5165\u6240\u9078 content.json\uFF1B\u4E2D\u65B7\u5F8C\u518D\u6B21\u9EDE\u64CA\u6703\u7565\u904E\u5DF2\u5B8C\u6210\u5716\u7247\u3002",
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
    "dataAdmin.menu.phone": "Phone Files",
    "dataAdmin.desc.phone": "Phone connection, transfers, image OCR and course library editing.",
    "dataAdmin.title.phone": "Phone File Manager",
    "dataAdmin.menu.onedrive": "OneDrive Browser",
    "dataAdmin.desc.onedrive": "Read-only browser for the local OneDrive sync folder.",
    "dataAdmin.title.onedrive": "OneDrive Browser",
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
    "dataAdmin.phone.openDevOnly": "This environment returns the path only; no system file manager is launched.",
    "dataAdmin.phone.ocrSomeFailed": "Some images failed OCR; see the details below.",
    "dataAdmin.videos.capabilityNote": "Online search, import and transcript fetching need backend yt-dlp; the backend returns a clear error when it is missing.",
    "dataAdmin.phone.ocrNote": "OCR needs backend tesseract; the backend returns a clear error when it is missing.",
    "dataAdmin.phone.relayDevNote": "The dev environment has no relay/camera capability; only backend status and paths are shown here.",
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
    "dataAdmin.phone.aiNote": "AI extraction sends the original image with temperature 0 and a strict transcription prompt. Each result is written to the selected content.json immediately; clicking again resumes by skipping finished images.",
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

// shared/dataAdmin/adminApi.ts
async function adminCall(api, namespace, action, params) {
  const raw = await api.adminRequest(namespace, action, params);
  if (raw && typeof raw === "object") {
    const wrapped = raw;
    if ("data" in raw && "ok" in raw) {
      if (wrapped.ok === false) {
        throw new Error(typeof wrapped.error === "string" ? wrapped.error : `${namespace}.${action} failed`);
      }
      return wrapped.data ?? {};
    }
  }
  return raw;
}
function asRecord(value) {
  return value && typeof value === "object" ? value : {};
}
function asArray(value) {
  return Array.isArray(value) ? value : [];
}
function asString(value, fallback = "") {
  return typeof value === "string" ? value : value === void 0 || value === null ? fallback : String(value);
}
function pickRows(value, ...keys) {
  const record = asRecord(value);
  for (const key of keys) {
    if (Array.isArray(record[key])) return record[key];
  }
  if (Array.isArray(value)) return value;
  const nested = asRecord(record.data);
  for (const key of keys) {
    if (Array.isArray(nested[key])) return nested[key];
  }
  if (Array.isArray(nested.rows)) return nested.rows;
  return [];
}
function pickText(value, ...keys) {
  const record = asRecord(value);
  const nested = asRecord(record.data);
  for (const key of keys) {
    if (typeof record[key] === "string") return record[key];
    if (typeof nested[key] === "string") return nested[key];
  }
  return "";
}
function errorMessage(error) {
  if (error instanceof Error) return error.message;
  return asString(error, "Unknown error");
}

// shared/dataAdmin/phoneAi.ts
var DEFAULT_OLLAMA_URL = "http://localhost:11434";
var AI_MODEL_KEY = "openedu-phone-ai.model.v1";
var AI_URL_KEY = "openedu-phone-ai.url.v1";
var TRANSCRIBE_PROMPT = [
  "Transcribe every character of text visible in this image, exactly as printed.",
  "Preserve the original language, script, punctuation, line breaks and reading order.",
  "Do not describe the image. Do not translate, correct, summarize, or add words, headings, bullet points or commentary.",
  "For a character you cannot read with confidence, write [?] instead of guessing.",
  "If the image contains no text at all, reply exactly: NO TEXT"
].join(" ");
function baseUrl(url) {
  return url.trim().replace(/\/+$/, "") || DEFAULT_OLLAMA_URL;
}
async function fetchVisionModels(url) {
  const response = await fetch(`${baseUrl(url)}/api/tags`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = asRecord(await response.json());
  const models = Array.isArray(data.models) ? data.models : [];
  return models.flatMap((entry) => {
    const row = asRecord(entry);
    const capabilities = Array.isArray(row.capabilities) ? row.capabilities : [];
    const name = asString(row.name);
    if (!name || !capabilities.includes("vision")) return [];
    return [{ name, size: Number(row.size ?? 0) }];
  });
}
async function transcribeImage(url, model, imageBase64Value, signal) {
  const response = await fetch(`${baseUrl(url)}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: TRANSCRIBE_PROMPT, images: [imageBase64Value] }],
      stream: false,
      keep_alive: "5m",
      options: { temperature: 0 }
    }),
    signal
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (data.error) throw new Error(data.error);
  const text = (data.message?.content ?? "").trim();
  if (text === "NO TEXT") return { text: "", empty: true };
  if (!text) throw new Error("ollama.emptyResult");
  return { text, empty: false };
}
function imageBase64(dataUrl) {
  const match = /^data:[^;]+;base64,([\s\S]*)$/.exec(dataUrl.trim());
  return match ? match[1].replace(/\s/g, "") : "";
}
function appendBookItems(jsonText, newItems, bookTitle) {
  let parsed = null;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
  }
  if (Array.isArray(parsed)) {
    return JSON.stringify([...parsed, ...newItems], null, 2);
  }
  const book = parsed && typeof parsed === "object" ? parsed : {};
  const chapters = Array.isArray(book.chapters) ? [...book.chapters] : [];
  if (chapters.length) {
    const last = chapters.length - 1;
    chapters[last] = {
      ...chapters[last],
      content: [
        ...Array.isArray(chapters[last].content) ? chapters[last].content : [],
        ...newItems
      ]
    };
    return JSON.stringify({ ...book, chapters }, null, 2);
  }
  return JSON.stringify(
    {
      ...book,
      title: book.title || bookTitle,
      chapters: [{ title: { zh: bookTitle, en: book.titleEn || "" }, content: newItems }]
    },
    null,
    2
  );
}
function collectDoneImages(jsonText) {
  const done = /* @__PURE__ */ new Set();
  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return done;
  }
  const chapters = asRecord(parsed).chapters;
  const items = Array.isArray(parsed) ? parsed : (Array.isArray(chapters) ? chapters : []).flatMap((chapter) => {
    const content = asRecord(chapter).content;
    return Array.isArray(content) ? content : [];
  });
  const add = (value) => {
    asString(value).split(",").map((name) => name.trim()).filter(Boolean).forEach((name) => done.add(name));
  };
  items.forEach((item) => {
    const row = asRecord(item);
    add(asRecord(row.content).imageLink ?? row.imageLink);
  });
  return done;
}
function readSetting(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}
function writeSetting(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
  }
}

// shared/dataAdmin/ui.tsx
var boxStyle = {
  border: "1px solid rgba(128,128,128,.22)",
  borderRadius: 6,
  padding: 8,
  background: "rgba(127,127,127,.05)"
};
function StyledButton({
  onClick,
  children,
  title,
  disabled,
  variant = "default"
}) {
  const style = {
    border: variant === "primary" ? "1px solid #1677ff" : "1px solid #d9d9d9",
    background: variant === "primary" ? "#1677ff" : "transparent",
    color: variant === "primary" ? "#fff" : "inherit",
    borderRadius: 6,
    padding: "5px 12px",
    fontSize: 13,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1,
    whiteSpace: "nowrap"
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick, title, disabled, style }, children);
}
function EmptyHint({ text }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 36, color: "#9ca3af", fontSize: 12 } }, text);
}

// shared/dataAdmin/uiAdmin.tsx
var inputStyle = {
  border: "1px solid rgba(128,128,128,.35)",
  borderRadius: 6,
  padding: "5px 8px",
  fontSize: 13,
  background: "rgba(127,127,127,.06)",
  color: "inherit",
  minWidth: 0
};
var selectStyle = { ...inputStyle, cursor: "pointer" };
var textareaStyle = { ...inputStyle, fontFamily: "Consolas, Menlo, monospace", lineHeight: 1.5 };
var toolbarStyle = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, flexShrink: 0 };
var mutedStyle = { fontSize: 12, opacity: 0.7 };
function PageFrame({
  children,
  status,
  error
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexDirection: "column", height: "100%", minHeight: 0, padding: 12, gap: 10, boxSizing: "border-box" } }, error ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "8px 10px", borderRadius: 6, background: "rgba(255,77,79,.14)", color: "#ff7875", fontSize: 12, flexShrink: 0, wordBreak: "break-word" } }, error) : null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" } }, children), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flexShrink: 0, fontSize: 12, padding: "5px 10px", borderRadius: 4, background: "rgba(22,119,255,.12)", whiteSpace: "pre-wrap", maxHeight: 90, overflow: "auto" } }, status));
}
function Select({
  value,
  options,
  onChange,
  style,
  ariaLabel
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "select",
    {
      "aria-label": ariaLabel,
      value,
      onChange: (event) => onChange(event.target.value),
      style: { ...selectStyle, ...style }
    },
    options.map((option) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: option.value, value: option.value }, option.label))
  );
}
function Modal({
  title,
  onClose,
  children,
  width = 720
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      role: "presentation",
      onClick: onClose,
      style: { position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1e3, padding: 16 }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        role: "dialog",
        "aria-label": title,
        onClick: (event) => event.stopPropagation(),
        style: { width: "100%", maxWidth: width, maxHeight: "88vh", overflow: "auto", borderRadius: 10, padding: 16, background: "var(--panel-bg, #fff)", color: "inherit", boxShadow: "0 12px 40px rgba(0,0,0,.25)" }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { style: { fontSize: 14 } }, title), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: onClose }, "\u2715")),
      children
    )
  );
}
function DataTable({
  columns,
  rows,
  rowKey,
  empty,
  selectedKeys,
  onSelectionChange
}) {
  const cell = { padding: "5px 7px", borderBottom: "1px solid rgba(128,128,128,.16)", fontSize: 12, verticalAlign: "top" };
  const header = { ...cell, position: "sticky", top: 0, background: "rgba(127,127,127,.12)", zIndex: 1, fontWeight: 600 };
  const toggle = onSelectionChange ? (key) => {
    const set = new Set(selectedKeys ?? []);
    if (set.has(key)) set.delete(key);
    else set.add(key);
    onSelectionChange([...set]);
  } : void 0;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { ...boxStyle, flex: 1, minHeight: 0, overflow: "auto", padding: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("thead", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("tr", null, toggle ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("th", { style: { ...header, width: 30 } }) : null, columns.map((column) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("th", { key: column.key, style: { ...header, width: column.width } }, column.title)))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("tbody", null, rows.map((row) => {
    const key = rowKey(row);
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("tr", { key }, toggle ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("td", { style: cell }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "input",
      {
        type: "checkbox",
        "aria-label": `select ${key}`,
        checked: (selectedKeys ?? []).includes(key),
        onChange: () => toggle(key)
      }
    )) : null, columns.map((column) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("td", { key: column.key, style: cell }, column.render ? column.render(row) : String(row[column.key] ?? ""))));
  }))), rows.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(EmptyHint, { text: empty }) : null);
}
function SelectAllButton({ label, checked, onChange }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { style: { display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { type: "checkbox", checked, onChange: (event) => onChange(event.target.checked) }), label);
}
function ProgressLine({ done, total, text }) {
  const percent = total > 0 ? Math.round(done / total * 100) : 0;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, flexShrink: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 3 } }, text || `${done} / ${total}`), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { height: 6, borderRadius: 3, background: "rgba(128,128,128,.2)", overflow: "hidden" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { height: "100%", width: `${percent}%`, background: "#1677ff" } })));
}
function Tabs({
  tabs,
  active,
  onChange
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 4, borderBottom: "1px solid rgba(128,128,128,.22)", flexShrink: 0 } }, tabs.map((tab) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      key: tab.value,
      type: "button",
      onClick: () => onChange(tab.value),
      style: {
        border: "none",
        borderBottom: active === tab.value ? "2px solid #1677ff" : "2px solid transparent",
        background: "transparent",
        color: "inherit",
        padding: "6px 14px",
        cursor: "pointer",
        fontSize: 13,
        fontWeight: active === tab.value ? 600 : 400
      }
    },
    tab.label
  )));
}

// shared/dataAdmin/PhonePage.tsx
var OCR_LANGS = [
  { value: "chi_tra+eng", label: "\u7E41\u4F53\u4E2D\u6587 + English" },
  { value: "chi_sim+eng", label: "\u7B80\u4F53\u4E2D\u6587 + English" },
  { value: "eng", label: "English" }
];
var IMAGE_RE = /\.(png|jpe?g|webp|bmp)$/i;
function normalizeFile(value) {
  const row = asRecord(value);
  return {
    file: asString(row.rel ?? row.file ?? row.path ?? row.name),
    name: asString(row.name ?? row.fileName),
    size: Number(row.size ?? 0),
    mtime: Number(row.mtime ?? row.mtimeMs ?? 0)
  };
}
function formatSize(bytes) {
  if (!bytes || bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function dataUrlFrom(value) {
  if (typeof value === "string") return value;
  const row = asRecord(value);
  const nested = asRecord(row.data);
  return pickText(value, "dataUrl", "dataURL", "url") || pickText(nested, "dataUrl", "dataURL", "url");
}
function PhonePage({ dataApi, t }) {
  const [tab, setTab] = useState("connect");
  const [phoneState, setPhoneState] = useState(null);
  const [relay, setRelay] = useState(null);
  const [selectedIp, setSelectedIp] = useState("");
  const [dirPath, setDirPath] = useState("");
  const [dirInput, setDirInput] = useState("");
  const [files, setFiles] = useState([]);
  const [thumbs, setThumbs] = useState({});
  const thumbRequested = useRef(/* @__PURE__ */ new Set());
  const [selectedKeys, setSelectedKeys] = useState([]);
  const [ocrLang, setOcrLang] = useState(OCR_LANGS[0].value);
  const [ocrText, setOcrText] = useState("");
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [chapters, setChapters] = useState([]);
  const [currentBook, setCurrentBook] = useState("");
  const [contentJson, setContentJson] = useState("");
  const [dataJson, setDataJson] = useState("");
  const [jsonKind, setJsonKind] = useState("content");
  const [savedFile, setSavedFile] = useState("");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [aiModels, setAiModels] = useState([]);
  const [aiModel, setAiModel] = useState(() => readSetting(AI_MODEL_KEY, ""));
  const [aiUrl, setAiUrl] = useState(() => readSetting(AI_URL_KEY, DEFAULT_OLLAMA_URL));
  const [aiRunning, setAiRunning] = useState(false);
  const aiAbortRef = useRef(null);
  const loadState = useCallback(async () => {
    setError("");
    try {
      const result = await adminCall(dataApi, "phone", "state");
      const row = asRecord(result);
      const state = { ...row };
      setPhoneState(state);
      const dir = asString(state.dir ?? state.saveDir);
      if (dir) {
        setDirPath(dir);
        setDirInput(dir);
        await loadDirFn(dir);
      }
    } catch (reason) {
      setError(`${t("dataAdmin.phone.loadFailed", "\u72B6\u6001\u8BFB\u53D6\u5931\u8D25")}: ${errorMessage(reason)}`);
    }
  }, [dataApi, t]);
  const loadRelay = useCallback(async () => {
    setError("");
    try {
      const result = await adminCall(dataApi, "phone", "relayInfo");
      const row = asRecord(result);
      const info = {
        url: asString(row.url),
        port: Number(row.port ?? 0),
        ip: asString(row.ip),
        ips: asArray(row.ips).map((item) => asString(item)),
        valid: row.valid === true || row.enabled === true || row.connected === true
      };
      setRelay(info);
      setSelectedIp((previous) => info.ips.includes(previous) ? previous : info.ip);
      const detail = asString(row.message);
      setStatus(`${t("dataAdmin.phone.camera.urlLabel", "Relay")}: ${info.url || "\u2014"}${detail ? ` \xB7 ${detail}` : ""}`);
    } catch (reason) {
      setRelay(null);
      setError(`${t("dataAdmin.phone.camera.disconnected", "Relay unavailable")}: ${errorMessage(reason)}`);
    }
  }, [dataApi, t]);
  const loadDirFn = useCallback(async (dir) => {
    setError("");
    try {
      const rel = dir && !/^[A-Za-z]:[\\/]/.test(dir) && !dir.startsWith("/") ? dir : "";
      const result = await adminCall(dataApi, "phone", "listDir", rel ? { rel } : void 0);
      const row = asRecord(result);
      const list = pickRows(result, "entries", "files", "items").map(normalizeFile);
      setDirPath(asString(row.dir ?? rel ?? asRecord(row.data).dir));
      setFiles(list);
      setStatus(`${t("dataAdmin.phone.saveDir", "Directory")}: ${asString(row.dir ?? rel ?? "saveDir")} \xB7 ${list.length}`);
    } catch (reason) {
      setFiles([]);
      setError(`${t("dataAdmin.phone.loadFailed", "Failed to load")}: ${errorMessage(reason)}`);
    }
  }, [dataApi, t]);
  const loadLibrary = useCallback(async () => {
    setError("");
    try {
      const result = await adminCall(dataApi, "phone", "checkLibrary");
      const books = pickRows(result, "chapters", "books", "items").map((item) => {
        const book = asRecord(item);
        return { name: asString(book.name), en: asString(book.en), contentLink: asString(book.contentLink) };
      }).filter((book) => Boolean(book.contentLink));
      setChapters(books);
      if (books.length > 0) setCurrentBook((previous) => previous || books[0].contentLink);
      const dataResult = await adminCall(dataApi, "phone", "readBookFile", { kind: "data", file: "data" });
      setDataJson(pickText(dataResult, "json", "content", "text"));
      setStatus(`${t("dataAdmin.phone.pickBook", "Course library")}: ${books.length}`);
    } catch (reason) {
      setChapters([]);
      setError(`${t("dataAdmin.phone.noLibrary", "Course library unavailable")}: ${errorMessage(reason)}`);
    }
  }, [dataApi, t]);
  useEffect(() => {
    void loadState();
    void loadRelay();
    void loadLibrary();
    void adminCall(dataApi, "phone", "attach").catch(() => void 0);
    return () => {
      void adminCall(dataApi, "phone", "detach").catch(() => void 0);
    };
  }, [dataApi, loadState, loadRelay, loadLibrary]);
  useEffect(() => {
    void loadAiModels();
  }, []);
  useEffect(() => writeSetting(AI_MODEL_KEY, aiModel), [aiModel]);
  useEffect(() => writeSetting(AI_URL_KEY, aiUrl), [aiUrl]);
  useEffect(() => {
    let alive = true;
    void (async () => {
      for (const file of files) {
        if (!/\.(png|jpe?g|webp|bmp)$/i.test(file.name) || thumbRequested.current.has(file.file)) continue;
        thumbRequested.current.add(file.file);
        try {
          const raw = await adminCall(dataApi, "phone", "getThumb", { file: file.file });
          if (alive) setThumbs((previous) => ({ ...previous, [file.file]: dataUrlFrom(raw) }));
        } catch {
          if (alive) setThumbs((previous) => ({ ...previous, [file.file]: "" }));
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [files, dataApi]);
  const selectedFiles = useMemo(() => files.filter((file) => selectedKeys.includes(file.file)), [files, selectedKeys]);
  const readContent = async (link) => {
    setCurrentBook(link);
    setJsonKind("content");
    try {
      const result = await adminCall(dataApi, "phone", "readBookFile", { kind: "content", link });
      setContentJson(pickText(result, "json", "content", "text"));
      setStatus(`${t("dataAdmin.phone.tabContent", "content.json")}: ${link}`);
    } catch (reason) {
      setError(`${t("dataAdmin.phone.loadOverwrite", "Read failed")}: ${errorMessage(reason)}`);
    }
  };
  const doOcr = async () => {
    const targets = selectedFiles.filter((file) => /\.(png|jpe?g|webp|bmp)$/i.test(file.name));
    if (targets.length === 0) {
      setError(t("dataAdmin.phone.noImageSelected") ?? t("dataAdmin.phone.empty"));
      return;
    }
    setBusy(true);
    setError("");
    setProgress({ done: 0, total: targets.length });
    const chunks = [];
    let failed = 0;
    for (let index = 0; index < targets.length; index += 1) {
      const file = targets[index];
      try {
        const result = await adminCall(dataApi, "phone", "ocr", { file: file.file, lang: ocrLang });
        const text = pickText(result, "text", "content");
        if (!text) failed += 1;
        chunks.push(`${file.name}
${text || t("dataAdmin.phone.camera.ocrEmpty")}`.trim());
      } catch (reason) {
        failed += 1;
        chunks.push(`${file.name}
${errorMessage(reason)}`.trim());
      }
      setProgress({ done: index + 1, total: targets.length });
    }
    setOcrText(chunks.join("\n\n"));
    setStatus(`${t("dataAdmin.phone.extractDone", "OCR")}: ${targets.length - failed}/${targets.length}`);
    if (failed > 0) setError(t("dataAdmin.phone.ocrSomeFailed"));
    setBusy(false);
  };
  const loadAiModels = useCallback(async () => {
    try {
      const list = await fetchVisionModels(aiUrl);
      setAiModels(list);
      setAiModel(
        (previous) => list.some((item) => item.name === previous) ? previous : list[0]?.name ?? ""
      );
      setStatus(`${t("dataAdmin.phone.aiModelsLoaded")}: ${list.length}`);
    } catch (reason) {
      setAiModels([]);
      setError(`${t("dataAdmin.phone.aiModelsFailed")}: ${errorMessage(reason)}`);
    }
  }, [aiUrl, t]);
  const applySaveDir = async () => {
    const dir = dirInput.trim();
    if (!dir) return;
    setBusy(true);
    setError("");
    try {
      const result = await adminCall(dataApi, "phone", "setSaveDir", { dir });
      setStatus(`${t("dataAdmin.phone.saveDirSet")}: ${pickText(result, "saveDir", "dir") || dir}`);
      await loadState();
    } catch (reason) {
      setError(`${t("dataAdmin.phone.saveDirFail")}: ${errorMessage(reason)}`);
    } finally {
      setBusy(false);
    }
  };
  const runAiOcr = async () => {
    if (aiRunning || busy) return;
    if (!aiModel) {
      setError(t("dataAdmin.phone.aiNoModel"));
      return;
    }
    const targets = selectedFiles.filter((file) => IMAGE_RE.test(file.name));
    if (targets.length === 0) {
      setError(t("dataAdmin.phone.noImageSelected") ?? t("dataAdmin.phone.empty"));
      return;
    }
    const rawBase = dirPath.split(/[\\/]/).filter(Boolean).pop() || "ocr";
    const dirBase = rawBase === "." || !/^[\w\u4e00-\u9fa5.-]+$/.test(rawBase) ? "ocr" : rawBase;
    const bookTitle = chapters.find((chapter) => chapter.contentLink === currentBook)?.name || dirBase;
    const isBook = Boolean(currentBook);
    const targetFile = currentBook || `${dirBase}.json`;
    const readTarget = () => adminCall(
      dataApi,
      "phone",
      "readBookFile",
      isBook ? { kind: "content", link: currentBook } : { file: targetFile }
    );
    const writeTarget = (json2) => adminCall(
      dataApi,
      "phone",
      isBook ? "writeBookFile" : "saveJson",
      isBook ? { kind: "content", link: currentBook, json: json2 } : { file: targetFile, json: json2 }
    );
    setAiRunning(true);
    setError("");
    setOcrText("");
    let json = contentJson;
    try {
      const result = await readTarget();
      json = pickText(result, "json", "content", "text");
    } catch {
      json = "";
    }
    setContentJson(json);
    const done = collectDoneImages(json);
    const pending = targets.filter((file) => !done.has(file.name));
    const skipped = targets.length - pending.length;
    const controller = new AbortController();
    aiAbortRef.current = controller;
    setProgress({ done: 0, total: pending.length });
    const log = [];
    let succeeded = 0;
    let failed = 0;
    let emptyCount = 0;
    let stopped = false;
    for (let index = 0; index < pending.length; index += 1) {
      if (controller.signal.aborted) {
        stopped = true;
        break;
      }
      const file = pending[index];
      setStatus(`${t("dataAdmin.phone.aiBusy")}: ${index + 1}/${pending.length} \xB7 ${file.name}`);
      try {
        const raw = await adminCall(dataApi, "phone", "readImage", { file: file.file });
        const encoded = imageBase64(dataUrlFrom(raw));
        if (!encoded) throw new Error("ollama.badImage");
        const result = await transcribeImage(aiUrl, aiModel, encoded, controller.signal);
        const items = [
          { title: { zh: "", en: "" }, content: { zh: result.text, en: "", imageLink: file.name } }
        ];
        json = appendBookItems(json, items, bookTitle);
        await writeTarget(json);
        setContentJson(json);
        if (result.empty) {
          emptyCount += 1;
          log.push(`${file.name}: ${t("dataAdmin.phone.aiNoText")}`);
        } else {
          succeeded += 1;
        }
      } catch (reason) {
        if (controller.signal.aborted) {
          stopped = true;
          break;
        }
        failed += 1;
        log.push(`${file.name}: ${errorMessage(reason)}`);
      }
      setProgress({ done: index + 1, total: pending.length });
    }
    aiAbortRef.current = null;
    setAiRunning(false);
    setOcrText(log.join("\n"));
    setSavedFile(targetFile);
    setStatus(
      `${t("dataAdmin.phone.aiDone")}: ${succeeded}/${pending.length} \xB7 ${t("dataAdmin.phone.aiSkipped")}: ${skipped}` + (failed ? ` \xB7 ${t("dataAdmin.phone.aiFailed")}: ${failed}` : "") + (emptyCount ? ` \xB7 ${t("dataAdmin.phone.aiNoText")}: ${emptyCount}` : "") + (stopped ? ` \xB7 ${t("dataAdmin.phone.aiStopped")}` : "")
    );
    if (failed) setError(t("dataAdmin.phone.ocrSomeFailed"));
  };
  const stopAiOcr = () => {
    aiAbortRef.current?.abort();
    setStatus(t("dataAdmin.phone.aiStopped"));
  };
  const saveJson = async () => {
    setBusy(true);
    setError("");
    try {
      const result = jsonKind === "data" ? await adminCall(dataApi, "phone", "writeBookFile", { kind: "data", file: "data", json: dataJson }) : currentBook ? await adminCall(dataApi, "phone", "writeBookFile", { kind: "content", link: currentBook, json: contentJson }) : await adminCall(dataApi, "phone", "saveJson", { file: `${dirPath.split(/[\\/]/).pop() || "ocr"}.json`, json: contentJson });
      const file = pickText(result, "file", "path");
      setSavedFile(file);
      setStatus(`${t("dataAdmin.phone.jsonSaved", "Saved")}: ${file}`);
    } catch (reason) {
      setError(`${t("dataAdmin.phone.saveFail", "Save failed")}: ${errorMessage(reason)}`);
    } finally {
      setBusy(false);
    }
  };
  const openPath = async (path) => {
    if (!path) return;
    try {
      const result = await adminCall(dataApi, "phone", "showFile", { path, file: path });
      const detail = pickText(result, "message");
      setStatus(`${pickText(result, "path", "file") || path}${detail ? ` \xB7 ${detail}` : ""} \xB7 ${t("dataAdmin.phone.openDevOnly")}`);
    } catch (reason) {
      setError(`${t("dataAdmin.phone.openFolder", "Open failed")}: ${errorMessage(reason)}`);
    }
  };
  const relayUrl = relay && relay.valid ? relay.url || (selectedIp && relay.port ? `https://${selectedIp}:${relay.port}/` : "") : "";
  const editorText = jsonKind === "data" ? dataJson : contentJson;
  const setEditorText = (value) => {
    if (jsonKind === "data") setDataJson(value);
    else setContentJson(value);
  };
  const fileColumns = [
    {
      key: "thumb",
      title: t("dataAdmin.phone.preview", "\u9884\u89C8"),
      width: 56,
      render: (file) => thumbs[file.file] ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("img", { src: thumbs[file.file], alt: file.name, style: { width: 42, height: 42, objectFit: "cover", borderRadius: 4 } }) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, "\u{1F4C4}")
    },
    { key: "name", title: t("dataAdmin.phone.colName", "\u540D\u79F0"), render: (file) => file.name },
    { key: "size", title: t("dataAdmin.phone.colSize", "\u5927\u5C0F"), width: 80, render: (file) => formatSize(file.size) },
    { key: "at", title: t("dataAdmin.phone.colTime", "\u65F6\u95F4"), width: 140, render: (file) => file.mtime ? new Date(file.mtime).toLocaleString() : "\u2014" }
  ];
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(PageFrame, { status, error }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Tabs,
    {
      tabs: [{ value: "connect", label: `\u{1F517} ${t("dataAdmin.phone.camera.tabConnect", "\u8FDE\u63A5")}` }, { value: "files", label: `\u{1F4C1} ${t("dataAdmin.phone.tabFiles", "\u6863\u6848\u4F20\u8F93")}` }],
      active: tab,
      onChange: setTab
    }
  ), tab === "connect" ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { overflow: "auto", paddingRight: 4 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", { style: { fontSize: 15, margin: "8px 0" } }, t("dataAdmin.phone.camera.title", "\u624B\u673A\u6587\u4EF6\u4F20\u8F93")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: mutedStyle }, t("dataAdmin.phone.dirHint", "\u624B\u673A\u8FDE\u63A5\u540E\uFF0C\u6587\u4EF6\u4F1A\u4FDD\u5B58\u5230\u540E\u7AEF\u663E\u793A\u7684\u76EE\u5F55\u3002")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: mutedStyle }, t("dataAdmin.phone.relayDevNote")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gridTemplateColumns: "120px 1fr", gap: "6px 10px", fontSize: 13 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, t("dataAdmin.phone.camera.urlLabel", "\u7F51\u5740")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { wordBreak: "break-all" } }, relayUrl || "\u2014"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, t("dataAdmin.phone.saveDir", "\u4FDD\u5B58\u76EE\u5F55")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { wordBreak: "break-all" } }, asString(phoneState?.dir ?? phoneState?.saveDir) || "\u2014"), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, t("dataAdmin.phone.camera.connected", "\u72B6\u6001")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, relay?.valid ? t("dataAdmin.phone.camera.connected") : t("dataAdmin.phone.camera.disconnected"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { ...toolbarStyle, marginTop: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, t("dataAdmin.phone.camera.chooseIp", "IP")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Select,
    {
      value: selectedIp,
      options: (relay?.ips ?? []).map((ip) => ({ value: ip, label: ip })),
      onChange: setSelectedIp,
      style: { width: 200 }
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void loadRelay() }, t("dataAdmin.phone.camera.recheck", "\u91CD\u65B0\u68C0\u67E5"))), relayUrl && /* @__PURE__ */ __OPENEDU_REACT__.createElement("pre", { style: { ...textareaStyle, marginTop: 12 } }, relayUrl), !relay && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#ff7875", fontSize: 12, marginTop: 12 } }, t("dataAdmin.phone.camera.noLan", t("dataAdmin.phone.camera.disconnected")), ": ", error)) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 12, flex: 1, minHeight: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: toolbarStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { style: { ...inputStyle, flex: 1 }, placeholder: t("dataAdmin.phone.saveDir", "Directory"), value: dirInput, onChange: (event) => setDirInput(event.target.value) }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void applySaveDir(), disabled: busy || aiRunning }, t("dataAdmin.phone.setSaveDir")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void loadDirFn(dirInput) }, t("dataAdmin.phone.refresh", "\u5237\u65B0")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void openPath(dirPath) }, t("dataAdmin.phone.openFolder", "\u6253\u5F00\u76EE\u5F55"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: toolbarStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, t("dataAdmin.phone.aiModel")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Select,
    {
      value: aiModel,
      options: aiModels.map((item) => ({ value: item.name, label: item.name })),
      onChange: setAiModel,
      style: { width: 180 }
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void loadAiModels(), disabled: aiRunning }, t("dataAdmin.phone.aiRefreshModels")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { variant: "primary", onClick: () => void runAiOcr(), disabled: busy || aiRunning || !aiModel || selectedKeys.length === 0 }, t("dataAdmin.phone.aiExtract")), aiRunning && /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: stopAiOcr }, t("dataAdmin.phone.aiStop"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: toolbarStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, t("dataAdmin.phone.aiUrl")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("input", { style: { ...inputStyle, flex: 1 }, value: aiUrl, onChange: (event) => setAiUrl(event.target.value) })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: toolbarStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(SelectAllButton, { label: t("dataAdmin.phone.extract", "OCR"), checked: selectedKeys.length === files.length && files.length > 0, onChange: (checked) => setSelectedKeys(checked ? files.map((file) => file.file) : []) }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(Select, { value: ocrLang, options: OCR_LANGS, onChange: setOcrLang, style: { width: 160 } }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void doOcr(), disabled: busy || aiRunning || selectedKeys.length === 0 }, t("dataAdmin.phone.extract", "OCR"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: mutedStyle }, t("dataAdmin.phone.aiNote")), !aiModels.length && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: mutedStyle }, t("dataAdmin.phone.aiNoModel")), progress.total > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(ProgressLine, { done: progress.done, total: progress.total, text: aiRunning ? t("dataAdmin.phone.aiBusy") : t("dataAdmin.phone.extractBusy", "OCR") }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(DataTable, { columns: fileColumns, rows: files, rowKey: (file) => file.file, selectedKeys, onSelectionChange: setSelectedKeys, empty: t("dataAdmin.phone.emptyDir", "No files") })), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { width: 420, flexShrink: 0, display: "flex", flexDirection: "column", gap: 8, minHeight: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: toolbarStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Select,
    {
      value: jsonKind === "data" ? "" : currentBook,
      options: [{ value: "", label: t("dataAdmin.phone.pickBook", "New book") }, ...chapters.map((chapter) => ({ value: chapter.contentLink ?? "", label: chapter.name || chapter.contentLink || "" }))],
      onChange: (value) => void readContent(value),
      style: { width: 200 }
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(Select, { value: jsonKind, options: [{ value: "content", label: t("dataAdmin.phone.tabContent", "content.json") }, { value: "data", label: t("dataAdmin.phone.tabData", "data.json") }], onChange: (value) => setJsonKind(value), style: { width: 120 } }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => setZoomOpen(true) }, t("dataAdmin.phone.zoomEdit", "\u653E\u5927\u7F16\u8F91"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("textarea", { style: { ...textareaStyle, flex: 1, minHeight: 180, resize: "none" }, value: editorText, onChange: (event) => setEditorText(event.target.value) }), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: toolbarStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { variant: "primary", onClick: () => void saveJson(), disabled: busy }, t("dataAdmin.phone.saveJson", "\u4FDD\u5B58 JSON")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, savedFile || "")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: toolbarStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => void loadLibrary() }, t("dataAdmin.phone.refresh", "\u5237\u65B0\u8BFE\u7A0B\u5E93")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => setOcrText("") }, t("dataAdmin.phone.camera.ocrClearSel", "\u6E05\u7A7A OCR"))), ocrText && /* @__PURE__ */ __OPENEDU_REACT__.createElement("textarea", { readOnly: true, style: { ...textareaStyle, height: 100 }, value: ocrText }))), zoomOpen && /* @__PURE__ */ __OPENEDU_REACT__.createElement(Modal, { title: t("dataAdmin.phone.zoomEdit", "\u653E\u5927\u7F16\u8F91"), onClose: () => setZoomOpen(false), width: 960 }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("textarea", { style: { ...textareaStyle, width: "100%", minHeight: 480 }, value: editorText, onChange: (event) => setEditorText(event.target.value) }), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { onClick: () => setZoomOpen(false) }, t("dataAdmin.songs.cancel")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(StyledButton, { variant: "primary", onClick: () => void saveJson(), disabled: busy }, t("dataAdmin.phone.saveJson", "\u4FDD\u5B58 JSON")))));
}

// plugins/data-admin-phone/src/index.tsx
var PLUGIN_ID = "data-admin-phone";
var ROUTE = "/admin/data/phone";
var ICON = "\u{1F4F1}";
var MENU_KEY = "dataAdmin.menu.phone";
var DESC_KEY = "dataAdmin.desc.phone";
var TITLE_KEY = "dataAdmin.title.phone";
var cleanup;
var plugin = {
  id: PLUGIN_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dataApi = ctx.getApi("data-admin-core");
    if (!dataApi) throw new Error(`${PLUGIN_ID} requires the platform data admin API`);
    const t = createT(ctx);
    dataApi.registerDataEntry({
      id: PLUGIN_ID,
      title: t(MENU_KEY),
      route: ROUTE,
      icon: ICON,
      description: t(DESC_KEY)
    });
    ctx.registerRoute({
      path: ROUTE,
      title: t(TITLE_KEY),
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(PhonePage, { dataApi, t: createT(routeCtx) })
    });
    cleanup = () => dataApi.unregisterDataEntry(PLUGIN_ID);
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
