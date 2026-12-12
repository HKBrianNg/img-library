// plugins/english-video/manifest.json
var manifest_default = {
  id: "english-video",
  name: "Learn via Videos",
  nameI18n: {
    "zh-CN": "\u770B\u77ED\u7247\u5B66\u82F1\u6587",
    "zh-TW": "\u770B\u77ED\u7247\u5B78\u82F1\u6587",
    en: "Learn via Videos"
  },
  version: "1.0.0",
  entitlement: "english",
  publisher: "OpenEDU Labs",
  description: "\u6309\u5E74\u7EA7\u6311\u9009\u82F1\u6587\u77ED\u7247\uFF0C\u8FB9\u770B\u8FB9\u7EC3\u3002",
  descriptionI18n: {
    "zh-CN": "\u6309\u5E74\u7EA7\u6311\u9009\u82F1\u6587\u77ED\u7247\uFF0C\u8FB9\u770B\u8FB9\u7EC3\u3002",
    "zh-TW": "\u6309\u5E74\u7D1A\u6311\u9078\u82F1\u6587\u77ED\u7247\uFF0C\u908A\u770B\u908A\u7DF4\u3002",
    en: "Watch and practice by grade."
  },
  icon: "\u{1F3AC}",
  downloads: 3e3,
  rating: 4.8,
  ratingCount: 21,
  publishedAt: "2026-12-10",
  lastUpdated: "2026-12-10",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/EnglishVideo/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/EnglishVideo",
  categories: ["english", "learning"],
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

// shared/english/i18n.ts
var menuZh = {
  "english.menu.wordbank.title": "\u82F1\u6587\u5B57\u5E93",
  "english.menu.wordbank.desc": "\u5206\u7EA7\u5355\u8BCD\uFF0C\u770B\u56FE\u8BB0\u8BCD\uFF0C\u5355\u8BCD\u62FC\u5199\u7EC3\u4E60",
  "english.menu.300.title": "\u57FA\u7840\u82F1\u6587300\u53E5",
  "english.menu.300.desc": "300\u53E5\u5E7C\u513F\u5E38\u7528\u82F1\u8BED",
  "english.menu.video.title": "\u770B\u77ED\u7247\u5B66\u82F1\u6587",
  "english.menu.video.desc": "\u6309\u5E74\u7EA7\u6311\u9009\u82F1\u6587\u77ED\u7247\uFF0C\u8FB9\u770B\u8FB9\u7EC3",
  "english.menu.short.title": "\u82F1\u6587\u77ED\u53E5",
  "english.menu.short.desc": "native \u8131\u53E3\u800C\u51FA\u7684\u4E24\u4E09\u8BCD\u53E3\u8BED\u53CD\u5E94"
};
var menuZhTW = {
  "english.menu.wordbank.title": "\u82F1\u6587\u5B57\u5EAB",
  "english.menu.wordbank.desc": "\u5206\u7D1A\u55AE\u5B57\uFF0C\u770B\u5716\u8A18\u8A5E\uFF0C\u55AE\u5B57\u62FC\u5BEB\u7DF4\u7FD2",
  "english.menu.300.title": "\u57FA\u790E\u82F1\u6587300\u53E5",
  "english.menu.300.desc": "300\u53E5\u5E7C\u5152\u5E38\u7528\u82F1\u8A9E",
  "english.menu.video.title": "\u770B\u77ED\u7247\u5B78\u82F1\u6587",
  "english.menu.video.desc": "\u6309\u5E74\u7D1A\u6311\u9078\u82F1\u6587\u77ED\u7247\uFF0C\u908A\u770B\u908A\u7DF4",
  "english.menu.short.title": "\u82F1\u6587\u77ED\u53E5",
  "english.menu.short.desc": "native \u812B\u53E3\u800C\u51FA\u7684\u5169\u4E09\u8A5E\u53E3\u8A9E\u53CD\u61C9"
};
var menuEn = {
  "english.menu.wordbank.title": "Word Bank",
  "english.menu.wordbank.desc": "Graded vocabulary, picture word learning and spelling practice",
  "english.menu.300.title": "300 Basic Sentences",
  "english.menu.300.desc": "300 common sentences for kids",
  "english.menu.video.title": "Learn via Videos",
  "english.menu.video.desc": "Watch and practice by grade",
  "english.menu.short.title": "Short Phrases",
  "english.menu.short.desc": "Native short spoken phrases"
};
var wordZh = {
  "englishword.title": "\u82F1\u6587\u5B57\u5E93",
  "englishword.description": "\u82F1\u6587\u5B57\u5E93",
  "englishword.backToLobby": "\u8FD4\u56DE\u4E66\u7C4D",
  "englishword.loading": "\u52A0\u8F7D\u4E2D...",
  "englishword.error": "\u9519\u8BEF",
  "englishword.noData": "\u6682\u65E0\u6570\u636E",
  "englishword.loadingWords": "\u52A0\u8F7D\u5355\u8BCD\u4E2D...",
  "englishword.noWords": "\u6682\u65E0\u5355\u8BCD",
  "englishword.uncategorized": "\u672A\u5206\u7C7B",
  "englishword.clickToReadEn": "\u70B9\u51FB\u6717\u8BFB\u82F1\u6587",
  "englishword.clickToReadZh": "\u70B9\u51FB\u6717\u8BFB\u4E2D\u6587",
  "englishword.clickToReadYue": "\u70B9\u51FB\u6717\u8BFB\u7CA4\u8BED",
  "englishword.zhReadNormal": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u666E\u901A\u8BDD",
  "englishword.zhReadYue": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u7CA4\u8BED",
  "englishword.zhReadTip": "\u5207\u6362\u4E2D\u6587\u8BFB\u97F3\uFF08\u70B9\u5361\u7247\u91CC\u7684\u4E2D\u6587\u8BCD\u3001\u4E2D\u6587\u4F8B\u53E5\u90FD\u4F1A\u8DDF\u968F\uFF09",
  "englishword.searchImage": "\u70B9\u51FB\u56FE\u7247\uFF0C\u7528 Bing \u56FE\u7247\u641C\u7D22\u8BE5\u8BCD",
  "englishword.grade.kindergarten": "\u5E7C\u7A1A\u56ED",
  "englishword.grade.primary3": "\u5C0F\u5B663\u5E74\u7EA7",
  "englishword.grade.primary4": "\u5C0F\u5B664\u5E74\u7EA7",
  "englishword.grade.primary5": "\u5C0F\u5B665\u5E74\u7EA7",
  "englishword.grade.primary6": "\u5C0F\u5B666\u5E74\u7EA7",
  "englishword.grade.secondary1": "\u4E2D\u5B661\u5E74\u7EA7",
  "englishword.group.color": "\u989C\u8272",
  "englishword.group.animal": "\u52A8\u7269",
  "englishword.group.fruit": "\u6C34\u679C",
  "englishword.group.vegetable": "\u852C\u83DC",
  "englishword.group.number": "\u6570\u5B57",
  "englishword.group.body": "\u8EAB\u4F53",
  "englishword.group.bodyParts": "\u8EAB\u4F53\u90E8\u4F4D",
  "englishword.group.family": "\u5BB6\u5EAD",
  "englishword.group.familyMembers": "\u5BB6\u5EAD\u6210\u5458",
  "englishword.group.food": "\u98DF\u7269",
  "englishword.group.clothes": "\u8863\u670D",
  "englishword.group.clothing": "\u670D\u9970",
  "englishword.group.school": "\u5B66\u6821",
  "englishword.group.weather": "\u5929\u6C14",
  "englishword.group.transport": "\u4EA4\u901A",
  "englishword.group.vehicles": "\u4EA4\u901A\u5DE5\u5177",
  "englishword.group.shape": "\u5F62\u72B6",
  "englishword.group.colorAndShape": "\u989C\u8272\u4E0E\u5F62\u72B6",
  "englishword.group.people": "\u4EBA\u7269",
  "englishword.group.politeExpressions": "\u793C\u8C8C\u7528\u8BED",
  "englishword.group.drinksStaples": "\u996E\u54C1\u4E3B\u98DF",
  "englishword.group.farmAnimals": "\u519C\u573A\u52A8\u7269",
  "englishword.group.wildAnimals": "\u91CE\u751F\u52A8\u7269",
  "englishword.group.homeFurniture": "\u5BB6\u5C45\u5BB6\u5177",
  "englishword.group.weatherPhenomena": "\u5929\u8C61\u5929\u6C14",
  "englishword.group.timePeriods": "\u65F6\u95F4\u65F6\u6BB5",
  "englishword.group.toys": "\u73A9\u5177",
  "englishword.group.playgroundFacilities": "\u6E38\u4E50\u8BBE\u65BD",
  "englishword.group.householdItems": "\u5BB6\u5C45\u7528\u54C1",
  "englishword.group.toiletries": "\u6D17\u62A4\u7528\u54C1",
  "englishword.group.schoolPlaces": "\u6821\u56ED\u573A\u6240",
  "englishword.group.schoolPeople": "\u6821\u56ED\u4EBA\u7269",
  "englishword.group.stationery": "\u6587\u5177",
  "englishword.group.schoolFurniture": "\u6821\u56ED\u5BB6\u5177",
  "englishword.group.teachingAids": "\u6559\u5177",
  "englishword.group.naturalScenery": "\u81EA\u7136\u666F\u7269",
  "englishword.group.seasons": "\u56DB\u5B63",
  "englishword.group.months": "\u6708\u4EFD",
  "englishword.group.weekdays": "\u661F\u671F",
  "englishword.group.actionVerbs": "\u52A8\u4F5C\u52A8\u8BCD",
  "englishword.group.positionPrepositions": "\u65B9\u4F4D\u4ECB\u8BCD",
  "englishword.group.emotionAdjectives": "\u60C5\u7EEA\u5F62\u5BB9\u8BCD",
  "englishword.group.jobs": "\u804C\u4E1A",
  "englishword.group.festivalScenes": "\u8282\u65E5\u573A\u666F",
  "englishword.group.livingPlaces": "\u751F\u6D3B\u573A\u6240",
  "englishword.group.place": "\u573A\u6240",
  "englishword.group.classroomItems": "\u6559\u5BA4\u7269\u54C1",
  "englishword.group.beverages": "\u996E\u54C1",
  "englishword.group.homeItems": "\u5BB6\u5C45\u7269\u54C1",
  "englishword.group.adjective": "\u5F62\u5BB9\u8BCD",
  "englishword.group.preposition": "\u4ECB\u8BCD",
  "englishword.group.heavenlyPhenomena": "\u5929\u8C61",
  "englishword.group.time": "\u65F6\u95F4",
  "englishword.group.object": "\u7269\u54C1",
  "englishword.group.responseWords": "\u5E94\u7B54\u8BCD",
  "englishword.group.linkingVerb": "\u7CFB\u52A8\u8BCD",
  "englishword.group.verb": "\u52A8\u8BCD",
  "englishword.group.noun": "\u540D\u8BCD",
  "englishword.group.collectiveNoun": "\u96C6\u5408\u540D\u8BCD",
  "englishword.group.roomParts": "\u623F\u95F4\u90E8\u4EF6",
  "englishword.group.electricalAppliance": "\u7535\u5668",
  "englishword.group.dailyNecessities": "\u65E5\u7528\u54C1",
  "englishword.group.sportsEquipment": "\u8FD0\u52A8\u5668\u6750",
  "englishword.group.collectible": "\u6536\u85CF\u54C1",
  "englishword.group.personalDescription": "\u4E2A\u4EBA\u63CF\u8FF0",
  "englishword.group.dailyActivities": "\u65E5\u5E38\u6D3B\u52A8",
  "englishword.group.plantParts": "\u690D\u7269\u90E8\u4F4D",
  "englishword.group.insect": "\u6606\u866B",
  "englishword.group.bird": "\u9E1F\u7C7B",
  "englishword.group.aquaticAnimal": "\u6C34\u751F\u52A8\u7269",
  "englishword.group.landSmallAnimal": "\u9646\u751F\u5C0F\u52A8\u7269",
  "englishword.group.nut": "\u575A\u679C",
  "englishword.group.fruitVegetable": "\u679C\u852C",
  "englishword.group.meat": "\u8089\u7C7B",
  "englishword.group.seafoodIngredient": "\u6C34\u4EA7\u98DF\u6750",
  "englishword.group.dairyProduct": "\u4E73\u5236\u54C1",
  "englishword.group.sweetSeasoning": "\u751C\u8C03\u5473\u6599",
  "englishword.group.condiment": "\u8C03\u5473\u54C1",
  "englishword.group.kitchenUtensil": "\u53A8\u623F\u7528\u54C1",
  "englishword.group.kitchenAppliance": "\u53A8\u623F\u7535\u5668",
  "englishword.group.bedroomFurniture": "\u5367\u5BA4\u5BB6\u5177",
  "englishword.group.bedroomSupplies": "\u5367\u5BA4\u7528\u54C1",
  "englishword.group.homeSoftDecoration": "\u5BB6\u5C45\u8F6F\u88C5",
  "englishword.group.accessory": "\u914D\u9970",
  "englishword.group.bagLuggage": "\u7BB1\u5305",
  "englishword.group.roadFacility": "\u9053\u8DEF\u8BBE\u65BD",
  "englishword.group.publicPlace": "\u516C\u5171\u573A\u6240",
  "englishword.group.shopStore": "\u5546\u94FA",
  "englishword.group.artTool": "\u7F8E\u672F\u5DE5\u5177",
  "englishword.group.teachingTool": "\u6559\u5B66\u5DE5\u5177",
  "englishword.group.book": "\u4E66\u672C",
  "englishword.group.readingMaterial": "\u8BFB\u7269",
  "englishword.group.schoolFacility": "\u5B66\u6821\u8BBE\u65BD",
  "englishword.group.sportsGear": "\u4F53\u80B2\u5668\u6750",
  "englishword.group.sportsAccessory": "\u4F53\u80B2\u914D\u9970",
  "englishword.group.superCharacter": "\u8D85\u7EA7\u89D2\u8272",
  "englishword.group.adverb": "\u526F\u8BCD",
  "englishword.group.adverbOfPlace": "\u65B9\u4F4D\u526F\u8BCD",
  "englishword.group.conjunctiveAdverb": "\u8FDE\u63A5\u526F\u8BCD",
  "englishword.expandAll": "\u5168\u90E8\u5C55\u5F00",
  "englishword.collapseAll": "\u5168\u90E8\u6298\u53E0",
  "englishword.statusPending": "\u5F85\u5B66\u4E60",
  "englishword.statusLearning": "\u5B66\u4E60\u4E2D",
  "englishword.statusMastered": "\u5DF2\u5B66\u4F1A",
  "englishword.filterAll": "\u5168\u90E8",
  "englishword.filterNoMatch": "\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u6761\u4EF6\u7684\u5355\u8BCD",
  "englishword.quizProgress": "\u5B66\u4E60\u8FDB\u5EA6",
  // 测验相关
  "englishword.quizButton": "\u6D4B\u9A8C",
  "englishword.quizNotEnough": "\u5B66\u4E60\u4E2D\u7684\u5355\u8BCD\u4E0D\u8DB3 10 \u4E2A\uFF0C\u65E0\u6CD5\u6D4B\u9A8C",
  "englishword.quizTitle": "\u8BCD\u6C47\u6D4B\u9A8C",
  "englishword.quizIntro": "\u672C\u6B21\u6D4B\u9A8C\u5171 3 \u5377\uFF0C30 \u9898\uFF0C\u6EE1\u5206 100 \u5206",
  "englishword.quizIntroDetail": "\u7B2C1\u5377\uFF1A\u542C\u97F3\u9009\u8BCD\uFF08\u6BCF\u98982\u5206\uFF09\u2192 \u7B2C2\u5377\uFF1A\u8BA4\u8BCD\u9009\u4E49\uFF08\u6BCF\u98984\u5206\uFF09\u2192 \u7B2C3\u5377\uFF1A\u62FC\u5199\u586B\u7A7A\uFF08\u6BCF\u98984\u5206\uFF09",
  "englishword.quizStart": "\u5F00\u59CB\u6D4B\u9A8C",
  "englishword.quizExit": "\u9000\u51FA",
  "englishword.quizListening": "\u542C\u97F3\u9009\u8BCD",
  "englishword.quizRecognition": "\u8BA4\u8BCD\u9009\u4E49",
  "englishword.quizWriting": "\u62FC\u5199\u586B\u7A7A",
  "englishword.quizNext": "\u4E0B\u4E00\u9898",
  "englishword.quizResult": "\u6D4B\u9A8C\u7ED3\u679C",
  "englishword.quizCorrectCount": "\u7B54\u5BF9",
  "englishword.quizQuestions": "\u9898",
  "englishword.quizWords": "\u8BCD",
  "englishword.quizUpload": "\u4E0A\u4F20\u7ED3\u679C",
  "englishword.quizClose": "\u5173\u95ED",
  "englishword.quizWritingHint": "\u6309 Enter \u63D0\u4EA4\u5E76\u8FDB\u5165\u4E0B\u4E00\u9898"
};
var wordZhTW = {
  "englishword.title": "\u82F1\u6587\u5B57\u5EAB",
  "englishword.description": "\u82F1\u6587\u5B57\u5EAB",
  "englishword.backToLobby": "\u8FD4\u56DE\u66F8\u7C4D",
  "englishword.loading": "\u8F09\u5165\u4E2D...",
  "englishword.error": "\u932F\u8AA4",
  "englishword.noData": "\u66AB\u7121\u8CC7\u6599",
  "englishword.loadingWords": "\u8F09\u5165\u55AE\u5B57\u4E2D...",
  "englishword.noWords": "\u66AB\u7121\u55AE\u5B57",
  "englishword.uncategorized": "\u672A\u5206\u985E",
  "englishword.clickToReadEn": "\u9EDE\u64CA\u6717\u8B80\u82F1\u6587",
  "englishword.clickToReadZh": "\u9EDE\u64CA\u6717\u8B80\u4E2D\u6587",
  "englishword.clickToReadYue": "\u9EDE\u64CA\u6717\u8B80\u7CB5\u8A9E",
  "englishword.zhReadNormal": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u570B\u8A9E",
  "englishword.zhReadYue": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u7CB5\u8A9E",
  "englishword.zhReadTip": "\u5207\u63DB\u4E2D\u6587\u8B80\u97F3\uFF08\u9EDE\u5361\u7247\u88E1\u7684\u4E2D\u6587\u8A5E\u3001\u4E2D\u6587\u4F8B\u53E5\u90FD\u6703\u8DDF\u96A8\uFF09",
  "englishword.searchImage": "\u9EDE\u64CA\u5716\u7247\uFF0C\u7528 Bing \u5716\u7247\u641C\u5C0B\u8A72\u8A5E",
  "englishword.grade.kindergarten": "\u5E7C\u7A1A\u5712",
  "englishword.grade.primary3": "\u5C0F\u5B783\u5E74\u7D1A",
  "englishword.grade.primary4": "\u5C0F\u5B784\u5E74\u7D1A",
  "englishword.grade.primary5": "\u5C0F\u5B785\u5E74\u7D1A",
  "englishword.grade.primary6": "\u5C0F\u5B786\u5E74\u7D1A",
  "englishword.grade.secondary1": "\u4E2D\u5B781\u5E74\u7D1A",
  "englishword.group.color": "\u984F\u8272",
  "englishword.group.animal": "\u52D5\u7269",
  "englishword.group.fruit": "\u6C34\u679C",
  "englishword.group.vegetable": "\u852C\u83DC",
  "englishword.group.number": "\u6578\u5B57",
  "englishword.group.body": "\u8EAB\u9AD4",
  "englishword.group.bodyParts": "\u8EAB\u9AD4\u90E8\u4F4D",
  "englishword.group.family": "\u5BB6\u5EAD",
  "englishword.group.familyMembers": "\u5BB6\u5EAD\u6210\u54E1",
  "englishword.group.food": "\u98DF\u7269",
  "englishword.group.clothes": "\u8863\u670D",
  "englishword.group.clothing": "\u670D\u98FE",
  "englishword.group.school": "\u5B78\u6821",
  "englishword.group.weather": "\u5929\u6C23",
  "englishword.group.transport": "\u4EA4\u901A",
  "englishword.group.vehicles": "\u4EA4\u901A\u5DE5\u5177",
  "englishword.group.shape": "\u5F62\u72C0",
  "englishword.group.colorAndShape": "\u984F\u8272\u8207\u5F62\u72C0",
  "englishword.group.people": "\u4EBA\u7269",
  "englishword.group.politeExpressions": "\u79AE\u8C8C\u7528\u8A9E",
  "englishword.group.drinksStaples": "\u98F2\u54C1\u4E3B\u98DF",
  "englishword.group.farmAnimals": "\u8FB2\u5834\u52D5\u7269",
  "englishword.group.wildAnimals": "\u91CE\u751F\u52D5\u7269",
  "englishword.group.homeFurniture": "\u5BB6\u5C45\u5BB6\u5177",
  "englishword.group.weatherPhenomena": "\u5929\u8C61\u5929\u6C23",
  "englishword.group.timePeriods": "\u6642\u9593\u6642\u6BB5",
  "englishword.group.toys": "\u73A9\u5177",
  "englishword.group.playgroundFacilities": "\u904A\u6A02\u8A2D\u65BD",
  "englishword.group.householdItems": "\u5BB6\u5C45\u7528\u54C1",
  "englishword.group.toiletries": "\u6D17\u8B77\u7528\u54C1",
  "englishword.group.schoolPlaces": "\u6821\u5712\u5834\u6240",
  "englishword.group.schoolPeople": "\u6821\u5712\u4EBA\u7269",
  "englishword.group.stationery": "\u6587\u5177",
  "englishword.group.schoolFurniture": "\u6821\u5712\u5BB6\u5177",
  "englishword.group.teachingAids": "\u6559\u5177",
  "englishword.group.naturalScenery": "\u81EA\u7136\u666F\u7269",
  "englishword.group.seasons": "\u56DB\u5B63",
  "englishword.group.months": "\u6708\u4EFD",
  "englishword.group.weekdays": "\u661F\u671F",
  "englishword.group.actionVerbs": "\u52D5\u4F5C\u52D5\u8A5E",
  "englishword.group.positionPrepositions": "\u65B9\u4F4D\u4ECB\u8A5E",
  "englishword.group.emotionAdjectives": "\u60C5\u7DD2\u5F62\u5BB9\u8A5E",
  "englishword.group.jobs": "\u8077\u696D",
  "englishword.group.festivalScenes": "\u7BC0\u65E5\u5834\u666F",
  "englishword.group.livingPlaces": "\u751F\u6D3B\u5834\u6240",
  "englishword.group.place": "\u5834\u6240",
  "englishword.group.classroomItems": "\u6559\u5BA4\u7269\u54C1",
  "englishword.group.beverages": "\u98F2\u54C1",
  "englishword.group.homeItems": "\u5BB6\u5C45\u7269\u54C1",
  "englishword.group.adjective": "\u5F62\u5BB9\u8A5E",
  "englishword.group.preposition": "\u4ECB\u8A5E",
  "englishword.group.heavenlyPhenomena": "\u5929\u8C61",
  "englishword.group.time": "\u6642\u9593",
  "englishword.group.object": "\u7269\u54C1",
  "englishword.group.responseWords": "\u61C9\u7B54\u8A5E",
  "englishword.group.linkingVerb": "\u7E6B\u52D5\u8A5E",
  "englishword.group.verb": "\u52D5\u8A5E",
  "englishword.group.noun": "\u540D\u8A5E",
  "englishword.group.collectiveNoun": "\u96C6\u5408\u540D\u8A5E",
  "englishword.group.roomParts": "\u623F\u9593\u90E8\u4EF6",
  "englishword.group.electricalAppliance": "\u96FB\u5668",
  "englishword.group.dailyNecessities": "\u65E5\u7528\u54C1",
  "englishword.group.sportsEquipment": "\u904B\u52D5\u5668\u6750",
  "englishword.group.collectible": "\u6536\u85CF\u54C1",
  "englishword.group.personalDescription": "\u500B\u4EBA\u63CF\u8FF0",
  "englishword.group.dailyActivities": "\u65E5\u5E38\u6D3B\u52D5",
  "englishword.group.plantParts": "\u690D\u7269\u90E8\u4F4D",
  "englishword.group.insect": "\u6606\u87F2",
  "englishword.group.bird": "\u9CE5\u985E",
  "englishword.group.aquaticAnimal": "\u6C34\u751F\u52D5\u7269",
  "englishword.group.landSmallAnimal": "\u9678\u751F\u5C0F\u52D5\u7269",
  "englishword.group.nut": "\u5805\u679C",
  "englishword.group.fruitVegetable": "\u679C\u852C",
  "englishword.group.meat": "\u8089\u985E",
  "englishword.group.seafoodIngredient": "\u6C34\u7522\u98DF\u6750",
  "englishword.group.dairyProduct": "\u4E73\u88FD\u54C1",
  "englishword.group.sweetSeasoning": "\u751C\u8ABF\u5473\u6599",
  "englishword.group.condiment": "\u8ABF\u5473\u54C1",
  "englishword.group.kitchenUtensil": "\u5EDA\u623F\u7528\u54C1",
  "englishword.group.kitchenAppliance": "\u5EDA\u623F\u96FB\u5668",
  "englishword.group.bedroomFurniture": "\u81E5\u5BA4\u5BB6\u5177",
  "englishword.group.bedroomSupplies": "\u81E5\u5BA4\u7528\u54C1",
  "englishword.group.homeSoftDecoration": "\u5BB6\u5C45\u8EDF\u88DD",
  "englishword.group.accessory": "\u914D\u98FE",
  "englishword.group.bagLuggage": "\u7BB1\u5305",
  "englishword.group.roadFacility": "\u9053\u8DEF\u8A2D\u65BD",
  "englishword.group.publicPlace": "\u516C\u5171\u5834\u6240",
  "englishword.group.shopStore": "\u5546\u92EA",
  "englishword.group.artTool": "\u7F8E\u8853\u5DE5\u5177",
  "englishword.group.teachingTool": "\u6559\u5B78\u5DE5\u5177",
  "englishword.group.book": "\u66F8\u672C",
  "englishword.group.readingMaterial": "\u8B80\u7269",
  "englishword.group.schoolFacility": "\u5B78\u6821\u8A2D\u65BD",
  "englishword.group.sportsGear": "\u9AD4\u80B2\u5668\u6750",
  "englishword.group.sportsAccessory": "\u9AD4\u80B2\u914D\u98FE",
  "englishword.group.superCharacter": "\u8D85\u7D1A\u89D2\u8272",
  "englishword.group.adverb": "\u526F\u8A5E",
  "englishword.group.adverbOfPlace": "\u65B9\u4F4D\u526F\u8A5E",
  "englishword.group.conjunctiveAdverb": "\u9023\u63A5\u526F\u8A5E",
  "englishword.expandAll": "\u5168\u90E8\u5C55\u958B",
  "englishword.collapseAll": "\u5168\u90E8\u6536\u5408",
  "englishword.statusPending": "\u5F85\u5B78\u7FD2",
  "englishword.statusLearning": "\u5B78\u7FD2\u4E2D",
  "englishword.statusMastered": "\u5DF2\u5B78\u6703",
  "englishword.filterAll": "\u5168\u90E8",
  "englishword.filterNoMatch": "\u6C92\u6709\u7B26\u5408\u7BE9\u9078\u689D\u4EF6\u7684\u55AE\u5B57",
  "englishword.quizProgress": "\u5B78\u7FD2\u9032\u5EA6",
  // 測驗相關
  "englishword.quizButton": "\u6E2C\u9A57",
  "englishword.quizNotEnough": "\u5B78\u7FD2\u4E2D\u7684\u55AE\u5B57\u4E0D\u8DB3 10 \u500B\uFF0C\u7121\u6CD5\u6E2C\u9A57",
  "englishword.quizTitle": "\u8A5E\u5F59\u6E2C\u9A57",
  "englishword.quizIntro": "\u672C\u6B21\u6E2C\u9A57\u5171 3 \u5377\uFF0C30 \u984C\uFF0C\u6EFF\u5206 100 \u5206",
  "englishword.quizIntroDetail": "\u7B2C1\u5377\uFF1A\u807D\u97F3\u9078\u8A5E\uFF08\u6BCF\u984C2\u5206\uFF09\u2192 \u7B2C2\u5377\uFF1A\u8A8D\u8A5E\u9078\u7FA9\uFF08\u6BCF\u984C4\u5206\uFF09\u2192 \u7B2C3\u5377\uFF1A\u62FC\u5BEB\u586B\u7A7A\uFF08\u6BCF\u984C4\u5206\uFF09",
  "englishword.quizStart": "\u958B\u59CB\u6E2C\u9A57",
  "englishword.quizExit": "\u96E2\u958B",
  "englishword.quizListening": "\u807D\u97F3\u9078\u8A5E",
  "englishword.quizRecognition": "\u8A8D\u8A5E\u9078\u7FA9",
  "englishword.quizWriting": "\u62FC\u5BEB\u586B\u7A7A",
  "englishword.quizNext": "\u4E0B\u4E00\u984C",
  "englishword.quizResult": "\u6E2C\u9A57\u7D50\u679C",
  "englishword.quizCorrectCount": "\u7B54\u5C0D",
  "englishword.quizQuestions": "\u984C",
  "englishword.quizWords": "\u8A5E",
  "englishword.quizUpload": "\u4E0A\u50B3\u7D50\u679C",
  "englishword.quizClose": "\u95DC\u9589",
  "englishword.quizWritingHint": "\u6309 Enter \u63D0\u4EA4\u4E26\u9032\u5165\u4E0B\u4E00\u984C"
};
var wordEn = {
  "englishword.title": "English Words",
  "englishword.description": "English Words",
  "englishword.backToLobby": "Back to Books",
  "englishword.loading": "Loading...",
  "englishword.error": "Error",
  "englishword.noData": "No data",
  "englishword.loadingWords": "Loading words...",
  "englishword.noWords": "No words found",
  "englishword.uncategorized": "Uncategorized",
  "englishword.clickToReadEn": "Click to read English",
  "englishword.clickToReadZh": "Click to read Chinese",
  "englishword.clickToReadYue": "Click to read in Cantonese",
  "englishword.zhReadNormal": "ZH reading: Mandarin",
  "englishword.zhReadYue": "ZH reading: Cantonese",
  "englishword.zhReadTip": "Switch Chinese reading (applies to tapping the Chinese word and sentence)",
  "englishword.searchImage": "Click the image to search this word on Bing Images",
  "englishword.grade.kindergarten": "Kindergarten",
  "englishword.grade.primary3": "Primary 3",
  "englishword.grade.primary4": "Primary 4",
  "englishword.grade.primary5": "Primary 5",
  "englishword.grade.primary6": "Primary 6",
  "englishword.grade.secondary1": "Secondary 1",
  "englishword.group.color": "Colors",
  "englishword.group.animal": "Animals",
  "englishword.group.fruit": "Fruits",
  "englishword.group.vegetable": "Vegetables",
  "englishword.group.number": "Numbers",
  "englishword.group.body": "Body",
  "englishword.group.bodyParts": "Body Parts",
  "englishword.group.family": "Family",
  "englishword.group.familyMembers": "Family Members",
  "englishword.group.food": "Food",
  "englishword.group.clothes": "Clothes",
  "englishword.group.clothing": "Clothing",
  "englishword.group.school": "School",
  "englishword.group.weather": "Weather",
  "englishword.group.transport": "Transportation",
  "englishword.group.vehicles": "Vehicles",
  "englishword.group.shape": "Shapes",
  "englishword.group.colorAndShape": "Colors & Shapes",
  "englishword.group.people": "People",
  "englishword.group.politeExpressions": "Polite Expressions",
  "englishword.group.drinksStaples": "Drinks & Staples",
  "englishword.group.farmAnimals": "Farm Animals",
  "englishword.group.wildAnimals": "Wild Animals",
  "englishword.group.homeFurniture": "Home Furniture",
  "englishword.group.weatherPhenomena": "Weather & Phenomena",
  "englishword.group.timePeriods": "Time Periods",
  "englishword.group.toys": "Toys",
  "englishword.group.playgroundFacilities": "Playground Facilities",
  "englishword.group.householdItems": "Household Items",
  "englishword.group.toiletries": "Toiletries",
  "englishword.group.schoolPlaces": "School Places",
  "englishword.group.schoolPeople": "School People",
  "englishword.group.stationery": "Stationery",
  "englishword.group.schoolFurniture": "School Furniture",
  "englishword.group.teachingAids": "Teaching Aids",
  "englishword.group.naturalScenery": "Natural Scenery",
  "englishword.group.seasons": "Four Seasons",
  "englishword.group.months": "Months",
  "englishword.group.weekdays": "Weekdays",
  "englishword.group.actionVerbs": "Action Verbs",
  "englishword.group.positionPrepositions": "Position Prepositions",
  "englishword.group.emotionAdjectives": "Emotion Adjectives",
  "englishword.group.jobs": "Jobs",
  "englishword.group.festivalScenes": "Festival Scenes",
  "englishword.group.livingPlaces": "Living Places",
  "englishword.group.place": "Place",
  "englishword.group.classroomItems": "Classroom Items",
  "englishword.group.beverages": "Beverages",
  "englishword.group.homeItems": "Home Items",
  "englishword.group.adjective": "Adjective",
  "englishword.group.preposition": "Preposition",
  "englishword.group.heavenlyPhenomena": "Heavenly Phenomena",
  "englishword.group.time": "Time",
  "englishword.group.object": "Object",
  "englishword.group.responseWords": "Response Words",
  "englishword.group.linkingVerb": "Linking Verb",
  "englishword.group.verb": "Verb",
  "englishword.group.noun": "Noun",
  "englishword.group.collectiveNoun": "Collective Noun",
  "englishword.group.roomParts": "Room Parts",
  "englishword.group.electricalAppliance": "Electrical Appliance",
  "englishword.group.dailyNecessities": "Daily Necessities",
  "englishword.group.sportsEquipment": "Sports Equipment",
  "englishword.group.collectible": "Collectible",
  "englishword.group.personalDescription": "Personal Description",
  "englishword.group.dailyActivities": "Daily Activities",
  "englishword.group.plantParts": "Plant Parts",
  "englishword.group.insect": "Insect",
  "englishword.group.bird": "Bird",
  "englishword.group.aquaticAnimal": "Aquatic Animal",
  "englishword.group.landSmallAnimal": "Land Small Animal",
  "englishword.group.nut": "Nut",
  "englishword.group.fruitVegetable": "Fruits & Vegetables",
  "englishword.group.meat": "Meat",
  "englishword.group.seafoodIngredient": "Seafood Ingredients",
  "englishword.group.dairyProduct": "Dairy Products",
  "englishword.group.sweetSeasoning": "Sweet Seasonings",
  "englishword.group.condiment": "Condiments",
  "englishword.group.kitchenUtensil": "Kitchen Utensils",
  "englishword.group.kitchenAppliance": "Kitchen Appliances",
  "englishword.group.bedroomFurniture": "Bedroom Furniture",
  "englishword.group.bedroomSupplies": "Bedroom Supplies",
  "englishword.group.homeSoftDecoration": "Home Soft Decoration",
  "englishword.group.accessory": "Accessories",
  "englishword.group.bagLuggage": "Bags & Luggage",
  "englishword.group.roadFacility": "Road Facilities",
  "englishword.group.publicPlace": "Public Places",
  "englishword.group.shopStore": "Shops & Stores",
  "englishword.group.artTool": "Art Tools",
  "englishword.group.teachingTool": "Teaching Tools",
  "englishword.group.book": "Books",
  "englishword.group.readingMaterial": "Reading Materials",
  "englishword.group.schoolFacility": "School Facilities",
  "englishword.group.sportsGear": "Sports Gear",
  "englishword.group.sportsAccessory": "Sports Accessories",
  "englishword.group.superCharacter": "Super Characters",
  "englishword.group.adverb": "Adverb",
  "englishword.group.adverbOfPlace": "Adverb of Place",
  "englishword.group.conjunctiveAdverb": "Conjunctive Adverb",
  "englishword.expandAll": "Expand All",
  "englishword.collapseAll": "Collapse All",
  "englishword.statusPending": "Not Learned",
  "englishword.statusLearning": "Learning",
  "englishword.statusMastered": "Mastered",
  "englishword.filterAll": "All",
  "englishword.filterNoMatch": "No words match this filter",
  "englishword.quizProgress": "Learning Progress",
  // 测验相关
  "englishword.quizButton": "Quiz",
  "englishword.quizNotEnough": "Not enough learning words. Need at least 10 to start a quiz.",
  "englishword.quizTitle": "Word Quiz",
  "englishword.quizIntro": "This quiz has 3 sections, 30 questions, total 100 points.",
  "englishword.quizIntroDetail": "Section 1: Listen & Choose (2 pts each) \u2192 Section 2: Recognize (4 pts each) \u2192 Section 3: Spelling (4 pts each)",
  "englishword.quizStart": "Start Quiz",
  "englishword.quizExit": "Exit",
  "englishword.quizListening": "Listen & Choose",
  "englishword.quizRecognition": "Recognize",
  "englishword.quizWriting": "Fill in the Blank",
  "englishword.quizNext": "Next",
  "englishword.quizResult": "Quiz Result",
  "englishword.quizCorrectCount": "Correct",
  "englishword.quizQuestions": "questions",
  "englishword.quizWords": "words",
  "englishword.quizUpload": "Upload Result",
  "englishword.quizWritingHint": "Press Enter to submit and go to next"
};
var basicZh = {
  // 这是「回到上一层（书籍卡片墙）」，不是回首页。
  // 回首页的按钮在头部最右，固定不随页面滚动。
  "basicenglish300.backToLobby": "\u8FD4\u56DE\u4E66\u7C4D",
  "basicEnglish300.title": "\u57FA\u7840\u82F1\u6587300\u53E5",
  "basicEnglish300.description": "300\u53E5\u5E7C\u513F\u5E38\u7528\u82F1\u8BED",
  // 学习 / 测验 / 状态 相关
  "basicenglish300.learnButton": "\u53E5\u5B50\u5B66\u4E60",
  "basicenglish300.learnTitle": "\u53E5\u5B50\u5B66\u4E60",
  "basicenglish300.learnClickToFlip": "\u70B9\u51FB\u7FFB\u9762\u770B\u82F1\u6587",
  "basicenglish300.learnClickToBack": "\u70B9\u51FB\u7FFB\u56DE\u4E2D\u6587",
  "basicenglish300.learnEmpty": "\u8FD8\u6CA1\u6709\u300C\u5B66\u4E60\u4E2D\u300D\u7684\u53E5\u5B50\u53EF\u5B66\u4E60\u3002\u5148\u628A\u53E5\u5B50\u6807\u8BB0\u4E3A\u5B66\u4E60\u4E2D\u518D\u8BD5\u3002",
  "basicenglish300.prev": "\u4E0A\u4E00\u53E5",
  "basicenglish300.next": "\u4E0B\u4E00\u53E5",
  "basicenglish300.readEnglish": "\u8BFB\u82F1\u6587",
  "basicenglish300.quizButton": "\u6D4B\u9A8C",
  "basicenglish300.quizTitle": "\u53E5\u5B50\u6D4B\u9A8C",
  "basicenglish300.quizIntro": "\u672C\u6B21\u6D4B\u9A8C\u5171 3 \u5377\uFF0C\u6EE1\u5206 100 \u5206",
  "basicenglish300.quizStart": "\u5F00\u59CB\u6D4B\u9A8C",
  "basicenglish300.zhReadNormal": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u666E\u901A\u8BDD",
  "basicenglish300.zhReadYue": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u7CA4\u8BED",
  "basicenglish300.zhReadTip": "\u5207\u6362\u4E2D\u6587\u8BFB\u97F3\uFF08\u70B9\u5217\u8868\u91CC\u7684\u4E2D\u6587\u5373\u6309\u6B64\u6717\u8BFB\uFF09",
  "basicenglish300.quizExit": "\u9000\u51FA",
  "basicenglish300.quizListening": "\u542C\u97F3\u9009\u53E5",
  "basicenglish300.quizRecognition": "\u8BA4\u53E5\u9009\u4E49",
  "basicenglish300.quizWriting": "\u770B\u4E2D\u6587\u5199\u5168\u53E5",
  "basicenglish300.quizWritingPrompt": "\u8BF7\u628A\u4E0A\u9762\u7684\u4E2D\u6587\u7FFB\u8BD1\u6210\u82F1\u6587\u6574\u53E5",
  "basicenglish300.quizWritingPlaceholder": "\u8F93\u5165\u5B8C\u6574\u7684\u82F1\u6587\u53E5\u5B50",
  "basicenglish300.quizWritingHint": "\u6309 Enter \u63D0\u4EA4\u5E76\u8FDB\u5165\u4E0B\u4E00\u9898",
  "basicenglish300.quizResult": "\u6D4B\u9A8C\u7ED3\u679C",
  "basicenglish300.quizCorrectCount": "\u7B54\u5BF9",
  "basicenglish300.quizQuestions": "\u9898",
  "basicenglish300.quizUpload": "\u4E0A\u4F20\u7ED3\u679C",
  "basicenglish300.quizLessons": "\u53E5",
  "basicenglish300.quizClose": "\u5173\u95ED",
  "basicenglish300.quizEmpty": "\u5B66\u4E60\u4E2D\u7684\u53E5\u5B50\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u5F00\u59CB\u6D4B\u9A8C",
  "basicenglish300.filterNoMatch": "\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u6761\u4EF6\u7684\u53E5\u5B50",
  "basicenglish300.viewDetail": "\u8BE6\u60C5",
  "basicenglish300.close": "\u5173\u95ED",
  // 课程标识（与 LearningResults 复用）
  "basicenglish300.courseName": "\u57FA\u7840\u82F1\u6587300\u53E5"
};
var basicZhTW = {
  // 這是「回到上一層（書籍卡片牆）」，不是回首頁。
  // 回首頁的按鈕在頂部最右，固定不隨頁面捲動。
  "basicenglish300.backToLobby": "\u8FD4\u56DE\u66F8\u7C4D",
  "basicEnglish300.title": "\u57FA\u790E\u82F1\u6587 300 \u53E5",
  "basicEnglish300.description": "300 \u53E5\u5E7C\u5152\u5E38\u7528\u82F1\u8A9E",
  // 學習 / 測驗 / 狀態 相關
  "basicenglish300.learnButton": "\u53E5\u5B50\u5B78\u7FD2",
  "basicenglish300.learnTitle": "\u53E5\u5B50\u5B78\u7FD2",
  "basicenglish300.learnClickToFlip": "\u9EDE\u64CA\u7FFB\u9762\u770B\u82F1\u6587",
  "basicenglish300.learnClickToBack": "\u9EDE\u64CA\u7FFB\u56DE\u4E2D\u6587",
  "basicenglish300.learnEmpty": "\u9084\u6C92\u6709\u300C\u5B78\u7FD2\u4E2D\u300D\u7684\u53E5\u5B50\u53EF\u5B78\u7FD2\u3002\u5148\u628A\u53E5\u5B50\u6A19\u8A18\u70BA\u5B78\u7FD2\u4E2D\u518D\u8A66\u3002",
  "basicenglish300.prev": "\u4E0A\u4E00\u53E5",
  "basicenglish300.next": "\u4E0B\u4E00\u53E5",
  "basicenglish300.readEnglish": "\u8B80\u82F1\u6587",
  "basicenglish300.quizButton": "\u6E2C\u9A57",
  "basicenglish300.quizTitle": "\u53E5\u5B50\u6E2C\u9A57",
  "basicenglish300.quizIntro": "\u672C\u6B21\u6E2C\u9A57\u5171 3 \u5377\uFF0C\u6EFF\u5206 100 \u5206",
  "basicenglish300.quizStart": "\u958B\u59CB\u6E2C\u9A57",
  "basicenglish300.zhReadNormal": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u570B\u8A9E",
  "basicenglish300.zhReadYue": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u7CB5\u8A9E",
  "basicenglish300.zhReadTip": "\u5207\u63DB\u4E2D\u6587\u8B80\u97F3\uFF08\u9EDE\u5217\u8868\u88E1\u7684\u4E2D\u6587\u5373\u6309\u6B64\u6717\u8B80\uFF09",
  "basicenglish300.quizExit": "\u96E2\u958B",
  "basicenglish300.quizListening": "\u807D\u97F3\u9078\u53E5",
  "basicenglish300.quizRecognition": "\u8A8D\u53E5\u9078\u7FA9",
  "basicenglish300.quizWriting": "\u770B\u4E2D\u6587\u5BEB\u5168\u53E5",
  "basicenglish300.quizWritingPrompt": "\u8ACB\u628A\u4E0A\u9762\u7684\u4E2D\u6587\u7FFB\u8B6F\u6210\u82F1\u6587\u6574\u53E5",
  "basicenglish300.quizWritingPlaceholder": "\u8F38\u5165\u5B8C\u6574\u7684\u82F1\u6587\u53E5\u5B50",
  "basicenglish300.quizWritingHint": "\u6309 Enter \u63D0\u4EA4\u4E26\u9032\u5165\u4E0B\u4E00\u984C",
  "basicenglish300.quizResult": "\u6E2C\u9A57\u7D50\u679C",
  "basicenglish300.quizCorrectCount": "\u7B54\u5C0D",
  "basicenglish300.quizQuestions": "\u984C",
  "basicenglish300.quizUpload": "\u4E0A\u50B3\u7D50\u679C",
  "basicenglish300.quizLessons": "\u53E5",
  "basicenglish300.quizClose": "\u95DC\u9589",
  "basicenglish300.quizEmpty": "\u5B78\u7FD2\u4E2D\u7684\u53E5\u5B50\u4E0D\u8DB3\uFF0C\u7121\u6CD5\u958B\u59CB\u6E2C\u9A57",
  "basicenglish300.filterNoMatch": "\u6C92\u6709\u7B26\u5408\u7BE9\u9078\u689D\u4EF6\u7684\u53E5\u5B50",
  "basicenglish300.viewDetail": "\u8A73\u60C5",
  "basicenglish300.close": "\u95DC\u9589",
  // 課程識別（與 LearningResults 複用）
  "basicenglish300.courseName": "\u57FA\u790E\u82F1\u6587 300 \u53E5"
};
var basicEn = {
  "basicenglish300.backToLobby": "Back to Books",
  "basicEnglish300.title": "300 Basic English Sentences ",
  "basicEnglish300.description": "300 Basic English Sentences",
  "basicenglish300.learnButton": "Learn",
  "basicenglish300.learnTitle": "Sentence Learning",
  "basicenglish300.learnClickToFlip": "Tap to reveal English",
  "basicenglish300.learnClickToBack": "Tap to see Chinese",
  "basicenglish300.learnEmpty": 'No "learning" sentences yet. Mark some as learning first.',
  "basicenglish300.prev": "Prev",
  "basicenglish300.next": "Next",
  "basicenglish300.readEnglish": "Read English",
  "basicenglish300.quizButton": "Quiz",
  "basicenglish300.quizTitle": "Sentence Quiz",
  "basicenglish300.quizIntro": "3 phases \xB7 100 points total",
  "basicenglish300.quizStart": "Start",
  "basicenglish300.zhReadNormal": "ZH reading: Mandarin",
  "basicenglish300.zhReadYue": "ZH reading: Cantonese",
  "basicenglish300.zhReadTip": "Switch Chinese reading (applies to tapping the Chinese line in the list)",
  "basicenglish300.quizExit": "Exit",
  "basicenglish300.quizListening": "Listen & Pick",
  "basicenglish300.quizRecognition": "Recognize & Pick",
  "basicenglish300.quizWriting": "Type the Full Sentence",
  "basicenglish300.quizWritingPrompt": "Translate the Chinese above into a full English sentence",
  "basicenglish300.quizWritingPlaceholder": "Type the full English sentence",
  "basicenglish300.quizWritingHint": "Press Enter to submit and go to the next",
  "basicenglish300.quizResult": "Result",
  "basicenglish300.quizCorrectCount": "Correct",
  "basicenglish300.quizQuestions": "questions",
  "basicenglish300.quizUpload": "Upload Result",
  "basicenglish300.quizLessons": "sentences",
  "basicenglish300.quizClose": "Close",
  "basicenglish300.quizEmpty": 'Not enough "learning" sentences to start the quiz',
  "basicenglish300.filterNoMatch": "No sentences match the filter",
  "basicenglish300.viewDetail": "Detail",
  "basicenglish300.close": "Close",
  "basicenglish300.courseName": "300 Basic English"
};
var videoZh = {
  "englishVideo.title": "\u770B\u77ED\u7247\u5B66\u82F1\u6587",
  "englishVideo.description": "\u6309\u5E74\u7EA7\u6311\u9009\u82F1\u6587\u77ED\u7247\uFF0C\u8FB9\u770B\u8FB9\u7EC3",
  "englishVideo.backToLobby": "\u8FD4\u56DE\u4E66\u7C4D",
  "englishVideo.loading": "\u52A0\u8F7D\u4E2D...",
  "englishVideo.error": "\u52A0\u8F7D\u5931\u8D25\uFF1A",
  "englishVideo.noData": "\u6682\u65E0\u77ED\u7247\u6570\u636E",
  // 卡片
  "englishVideo.watch": "\u53BB\u89C2\u770B",
  "englishVideo.episodeDuration": "\u5355\u96C6",
  "englishVideo.ageRange": "\u5E74\u9F84",
  "englishVideo.producer": "\u51FA\u54C1",
  "englishVideo.platform": "\u5E73\u53F0",
  "englishVideo.noLines": "\u6682\u65E0\u53F0\u8BCD\uFF0C\u4E0D\u652F\u6301\u5B66\u4E60\u4E0E\u6D4B\u9A8C",
  "englishVideo.learn": "\u5B66\u4E60",
  "englishVideo.quiz": "\u6D4B\u9A8C",
  // 观看页（站内播放 + 台词）
  "englishVideo.backToList": "\u8FD4\u56DE\u5217\u8868",
  "englishVideo.transcript": "\u53F0\u8BCD",
  "englishVideo.noTranscript": "\u8FD9\u90E8\u77ED\u7247\u6682\u65E0\u53F0\u8BCD",
  "englishVideo.cannotEmbed": "\u8FD9\u6761\u94FE\u63A5\u4E0D\u652F\u6301\u7AD9\u5185\u64AD\u653E",
  "englishVideo.cannotEmbedTip": "\u6570\u636E\u91CC\u5B58\u7684\u662F\u641C\u7D22\u9875\u6216\u5360\u4F4D\u94FE\u63A5\uFF0C\u8BF7\u6253\u5F00\u539F\u7F51\u9875\u89C2\u770B",
  "englishVideo.openOriginal": "\u6253\u5F00\u539F\u94FE\u63A5",
  "englishVideo.embedFailed": "\u7AD9\u5185\u64AD\u653E\u5668\u88AB\u89C6\u9891\u7F51\u7AD9\u62D2\u7EDD",
  "englishVideo.embedFailedTip": "\u89C6\u9891\u7F51\u7AD9\u8FD4\u56DE\u64AD\u653E\u5668\u914D\u7F6E\u9519\u8BEF\uFF08153\uFF09\u3002\u53EF\u76F4\u63A5\u6253\u5F00\u539F\u89C6\u9891\uFF0C\u6216\u5728\u8FD9\u91CC\u8FDE\u7EED\u6717\u8BFB\u53F0\u8BCD\u3002",
  "englishVideo.openInBrowser": "\u5728\u6D4F\u89C8\u5668\u64AD\u653E",
  "englishVideo.readTranscript": "\u6717\u8BFB\u5168\u90E8\u53F0\u8BCD",
  // 台词跟随播放
  "englishVideo.followPlayback": "\u8DDF\u968F\u64AD\u653E",
  "englishVideo.jumpHere": "\u8DF3\u5230\u8FD9\u53E5\u64AD\u653E",
  // 学习模式（台词）
  "englishVideo.learnTitle": "\u53F0\u8BCD\u5B66\u4E60",
  "englishVideo.showEn": "\u663E\u793A\u82F1\u6587",
  "englishVideo.hideEn": "\u9690\u85CF\u82F1\u6587",
  "englishVideo.speak": "\u6717\u8BFB",
  "englishVideo.transcriptLoading": "\u53F0\u8BCD\u52A0\u8F7D\u4E2D...",
  "englishVideo.transcriptEmpty": "\u8FD9\u90E8\u77ED\u7247\u6682\u65E0\u53F0\u8BCD",
  // 填空练习
  "englishVideo.practice": "\u586B\u7A7A\u7EC3\u4E60",
  "englishVideo.practiceTitle": "\u586B\u7A7A\u7EC3\u4E60",
  "englishVideo.practiceTip": "\u770B\u4E2D\u6587\uFF0C\u628A\u53E5\u5B50\u91CC\u7F3A\u5C11\u7684\u82F1\u6587\u8865\u4E0A",
  "englishVideo.practicePlaceholder": "\u8F93\u5165\u7F3A\u5C11\u7684\u82F1\u6587",
  "englishVideo.practiceHint": "\u6309 Enter \u68C0\u67E5",
  "englishVideo.practiceCorrect": "\u6B63\u786E\uFF01",
  "englishVideo.practiceWrong": "\u4E0D\u5BF9\uFF0C\u518D\u8BD5\u4E00\u6B21",
  "englishVideo.practiceAnswer": "\u7B54\u6848\uFF1A",
  "englishVideo.practiceNext": "\u4E0B\u4E00\u53E5",
  "englishVideo.practicePrev": "\u4E0A\u4E00\u53E5",
  "englishVideo.practiceFinish": "\u5B8C\u6210",
  "englishVideo.practiceProgress": "\u7B2C {current} / {total} \u53E5",
  "englishVideo.practiceCorrectCount": "\u7B54\u5BF9",
  "englishVideo.practiceReveal": "\u770B\u7B54\u6848",
  "englishVideo.practiceClose": "\u5173\u95ED",
  // 生字表
  "englishVideo.vocab": "\u751F\u5B57",
  "englishVideo.vocabTitle": "\u751F\u5B57\u8868",
  "englishVideo.vocabSearch": "\u641C\u7D22\u5355\u8BCD\u6216\u4E2D\u6587",
  "englishVideo.vocabFreq": "\u51FA\u73B0 {n} \u6B21",
  "englishVideo.vocabExample": "\u4F8B\u53E5",
  "englishVideo.vocabFrom": "\u51FA\u81EA",
  "englishVideo.vocabGlossedOnly": "\u53EA\u770B\u5DF2\u91CA\u4E49",
  "englishVideo.vocabNoGloss": "\u5F85\u8865\u5145",
  "englishVideo.vocabCount": "\u5171 {n} \u8BCD",
  "englishVideo.vocabAll": "\u5168\u90E8",
  "englishVideo.vocabSortFreq": "\u6309\u9891\u6B21",
  "englishVideo.vocabSortAlpha": "\u6309\u5B57\u6BCD",
  "englishVideo.vocabEmpty": "\u6CA1\u6709\u5339\u914D\u7684\u5355\u8BCD",
  "englishVideo.vocabLoading": "\u751F\u5B57\u8868\u52A0\u8F7D\u4E2D...",
  "englishVideo.vocabSpeak": "\u6717\u8BFB",
  "englishVideo.vocabInEp": "\u672C\u96C6\u51FA\u73B0"
};
var videoZhTW = {
  "englishVideo.title": "\u770B\u77ED\u7247\u5B78\u82F1\u6587",
  "englishVideo.description": "\u6309\u5E74\u7D1A\u6311\u9078\u82F1\u6587\u77ED\u7247\uFF0C\u908A\u770B\u908A\u7DF4",
  "englishVideo.backToLobby": "\u8FD4\u56DE\u66F8\u7C4D",
  "englishVideo.loading": "\u8F09\u5165\u4E2D...",
  "englishVideo.error": "\u8F09\u5165\u5931\u6557\uFF1A",
  "englishVideo.noData": "\u66AB\u7121\u77ED\u7247\u8CC7\u6599",
  // 卡片
  "englishVideo.watch": "\u524D\u5F80\u89C0\u770B",
  "englishVideo.episodeDuration": "\u55AE\u96C6",
  "englishVideo.ageRange": "\u5E74\u9F61",
  "englishVideo.producer": "\u51FA\u54C1",
  "englishVideo.platform": "\u5E73\u53F0",
  "englishVideo.noLines": "\u66AB\u7121\u53F0\u8A5E\uFF0C\u4E0D\u652F\u63F4\u5B78\u7FD2\u8207\u6E2C\u9A57",
  "englishVideo.learn": "\u5B78\u7FD2",
  "englishVideo.quiz": "\u6E2C\u9A57",
  // 觀看頁（站內播放 + 台詞）
  "englishVideo.backToList": "\u8FD4\u56DE\u5217\u8868",
  "englishVideo.transcript": "\u53F0\u8A5E",
  "englishVideo.noTranscript": "\u9019\u90E8\u77ED\u7247\u66AB\u7121\u53F0\u8A5E",
  "englishVideo.cannotEmbed": "\u9019\u689D\u9023\u7D50\u4E0D\u652F\u63F4\u7AD9\u5167\u64AD\u653E",
  "englishVideo.cannotEmbedTip": "\u8CC7\u6599\u88E1\u5B58\u7684\u662F\u641C\u5C0B\u9801\u6216\u4F54\u4F4D\u9023\u7D50\uFF0C\u8ACB\u958B\u555F\u539F\u7DB2\u9801\u89C0\u770B",
  "englishVideo.openOriginal": "\u958B\u555F\u539F\u9023\u7D50",
  "englishVideo.embedFailed": "\u7AD9\u5167\u64AD\u653E\u5668\u88AB\u5F71\u7247\u7DB2\u7AD9\u62D2\u7D55",
  "englishVideo.embedFailedTip": "\u5F71\u7247\u7DB2\u7AD9\u56DE\u50B3\u64AD\u653E\u5668\u8A2D\u5B9A\u932F\u8AA4\uFF08153\uFF09\u3002\u53EF\u76F4\u63A5\u958B\u555F\u539F\u5F71\u7247\uFF0C\u6216\u5728\u9019\u88E1\u9023\u7E8C\u6717\u8B80\u53F0\u8A5E\u3002",
  "englishVideo.openInBrowser": "\u5728\u700F\u89BD\u5668\u64AD\u653E",
  "englishVideo.readTranscript": "\u6717\u8B80\u5168\u90E8\u53F0\u8A5E",
  // 台詞跟隨播放
  "englishVideo.followPlayback": "\u8DDF\u96A8\u64AD\u653E",
  "englishVideo.jumpHere": "\u8DF3\u5230\u9019\u53E5\u64AD\u653E",
  // 學習模式（台詞）
  "englishVideo.learnTitle": "\u53F0\u8A5E\u5B78\u7FD2",
  "englishVideo.showEn": "\u986F\u793A\u82F1\u6587",
  "englishVideo.hideEn": "\u96B1\u85CF\u82F1\u6587",
  "englishVideo.speak": "\u6717\u8B80",
  "englishVideo.transcriptLoading": "\u53F0\u8A5E\u8F09\u5165\u4E2D...",
  "englishVideo.transcriptEmpty": "\u9019\u90E8\u77ED\u7247\u66AB\u7121\u53F0\u8A5E",
  // 填空練習
  "englishVideo.practice": "\u586B\u7A7A\u7DF4\u7FD2",
  "englishVideo.practiceTitle": "\u586B\u7A7A\u7DF4\u7FD2",
  "englishVideo.practiceTip": "\u770B\u4E2D\u6587\uFF0C\u628A\u53E5\u5B50\u88E1\u7F3A\u5C11\u7684\u82F1\u6587\u88DC\u4E0A",
  "englishVideo.practicePlaceholder": "\u8F38\u5165\u7F3A\u5C11\u7684\u82F1\u6587",
  "englishVideo.practiceHint": "\u6309 Enter \u6AA2\u67E5",
  "englishVideo.practiceCorrect": "\u6B63\u78BA\uFF01",
  "englishVideo.practiceWrong": "\u4E0D\u5C0D\uFF0C\u518D\u8A66\u4E00\u6B21",
  "englishVideo.practiceAnswer": "\u7B54\u6848\uFF1A",
  "englishVideo.practiceNext": "\u4E0B\u4E00\u53E5",
  "englishVideo.practicePrev": "\u4E0A\u4E00\u53E5",
  "englishVideo.practiceFinish": "\u5B8C\u6210",
  "englishVideo.practiceProgress": "\u7B2C {current} / {total} \u53E5",
  "englishVideo.practiceCorrectCount": "\u7B54\u5C0D",
  "englishVideo.practiceReveal": "\u770B\u7B54\u6848",
  "englishVideo.practiceClose": "\u95DC\u9589",
  // 生字表
  "englishVideo.vocab": "\u751F\u5B57",
  "englishVideo.vocabTitle": "\u751F\u5B57\u8868",
  "englishVideo.vocabSearch": "\u641C\u5C0B\u55AE\u5B57\u6216\u4E2D\u6587",
  "englishVideo.vocabFreq": "\u51FA\u73FE {n} \u6B21",
  "englishVideo.vocabExample": "\u4F8B\u53E5",
  "englishVideo.vocabFrom": "\u51FA\u81EA",
  "englishVideo.vocabGlossedOnly": "\u53EA\u770B\u5DF2\u91CB\u7FA9",
  "englishVideo.vocabNoGloss": "\u5F85\u88DC\u5145",
  "englishVideo.vocabCount": "\u5171 {n} \u8A5E",
  "englishVideo.vocabAll": "\u5168\u90E8",
  "englishVideo.vocabSortFreq": "\u6309\u983B\u6B21",
  "englishVideo.vocabSortAlpha": "\u6309\u5B57\u6BCD",
  "englishVideo.vocabEmpty": "\u6C92\u6709\u7B26\u5408\u7684\u55AE\u5B57",
  "englishVideo.vocabLoading": "\u751F\u5B57\u8868\u8F09\u5165\u4E2D...",
  "englishVideo.vocabSpeak": "\u6717\u8B80",
  "englishVideo.vocabInEp": "\u672C\u96C6\u51FA\u73FE"
};
var videoEn = {
  "englishVideo.title": "Learn English with Videos",
  "englishVideo.description": "Pick English videos by grade, watch and practice",
  "englishVideo.backToLobby": "Back to Books",
  "englishVideo.loading": "Loading...",
  "englishVideo.error": "Failed to load: ",
  "englishVideo.noData": "No video data",
  "englishVideo.watch": "Watch",
  "englishVideo.episodeDuration": "Episode",
  "englishVideo.ageRange": "Age",
  "englishVideo.producer": "By",
  "englishVideo.platform": "Platform",
  "englishVideo.noLines": "No transcript \u2014 learn & quiz unavailable",
  "englishVideo.learn": "Learn",
  "englishVideo.quiz": "Quiz",
  "englishVideo.backToList": "Back to List",
  "englishVideo.transcript": "Transcript",
  "englishVideo.noTranscript": "No transcript for this video yet",
  "englishVideo.cannotEmbed": "This link cannot be embedded",
  "englishVideo.cannotEmbedTip": "The data holds a search page or placeholder link \u2014 open the original to watch",
  "englishVideo.openOriginal": "Open original link",
  "englishVideo.embedFailed": "Embedded player was rejected by the video site",
  "englishVideo.embedFailedTip": "The video site returned player configuration error 153. Open the original video, or read the full transcript here.",
  "englishVideo.openInBrowser": "Play in browser",
  "englishVideo.readTranscript": "Read full transcript",
  "englishVideo.followPlayback": "Follow playback",
  "englishVideo.jumpHere": "Play from here",
  "englishVideo.learnTitle": "Script Learning",
  "englishVideo.showEn": "Show English",
  "englishVideo.hideEn": "Hide English",
  "englishVideo.speak": "Read",
  "englishVideo.transcriptLoading": "Loading transcript...",
  "englishVideo.transcriptEmpty": "No transcript for this video",
  "englishVideo.practice": "Fill-in Practice",
  "englishVideo.practiceTitle": "Fill-in Practice",
  "englishVideo.practiceTip": "Read the Chinese, fill in the missing English",
  "englishVideo.practicePlaceholder": "Type the missing English",
  "englishVideo.practiceHint": "Press Enter to check",
  "englishVideo.practiceCorrect": "Correct!",
  "englishVideo.practiceWrong": "Not quite, try again",
  "englishVideo.practiceAnswer": "Answer: ",
  "englishVideo.practiceNext": "Next",
  "englishVideo.practicePrev": "Prev",
  "englishVideo.practiceFinish": "Finish",
  "englishVideo.practiceProgress": "Line {current} / {total}",
  "englishVideo.practiceCorrectCount": "Correct",
  "englishVideo.practiceReveal": "Show answer",
  "englishVideo.practiceClose": "Close",
  // Vocabulary
  "englishVideo.vocab": "Words",
  "englishVideo.vocabTitle": "Vocabulary",
  "englishVideo.vocabSearch": "Search word or Chinese",
  "englishVideo.vocabFreq": "{n} times",
  "englishVideo.vocabExample": "Example",
  "englishVideo.vocabFrom": "From",
  "englishVideo.vocabGlossedOnly": "With meaning only",
  "englishVideo.vocabNoGloss": "Pending",
  "englishVideo.vocabCount": "{n} words",
  "englishVideo.vocabAll": "All",
  "englishVideo.vocabSortFreq": "By frequency",
  "englishVideo.vocabSortAlpha": "A-Z",
  "englishVideo.vocabEmpty": "No matching words",
  "englishVideo.vocabLoading": "Loading vocabulary...",
  "englishVideo.vocabSpeak": "Read",
  "englishVideo.vocabInEp": "In this episode"
};
var shortsZh = {
  "englishShorts.title": "\u82F1\u6587\u77ED\u53E5",
  "englishShorts.description": "native \u8131\u53E3\u800C\u51FA\u7684\u4E24\u4E09\u8BCD\u53E3\u8BED\u53CD\u5E94",
  "englishShorts.backToLobby": "\u8FD4\u56DE\u4E66\u7C4D",
  "englishShorts.loading": "\u6B63\u5728\u52A0\u8F7D\u77ED\u53E5\u2026",
  "englishShorts.loadFailed": "\u77ED\u53E5\u52A0\u8F7D\u5931\u8D25",
  "englishShorts.retry": "\u91CD\u8BD5",
  "englishShorts.totalCount": "\u5171 {n} \u53E5",
  "englishShorts.groupCount": "{n} \u53E5",
  "englishShorts.playGroup": "\u8FDE\u64AD\u672C\u7EC4",
  "englishShorts.expandAll": "\u5168\u90E8\u5C55\u5F00",
  "englishShorts.collapseAll": "\u5168\u90E8\u6536\u8D77",
  "englishShorts.playAll": "\u8FDE\u64AD\u5168\u90E8",
  "englishShorts.stop": "\u505C\u6B62",
  "englishShorts.showChinese": "\u4E2D\u6587",
  "englishShorts.zhReadNormal": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u666E\u901A\u8BDD",
  "englishShorts.zhReadYue": "\u4E2D\u6587\u8BFB\u97F3\uFF1A\u7CA4\u8BED",
  "englishShorts.zhReadTip": "\u5207\u6362\u4E2D\u6587\u8BFB\u97F3\uFF08\u70B9\u5361\u7247\u4E0A\u7684\u4E2D\u6587\u3001\u6D4B\u9A8C\u8BFB\u9898\u90FD\u4F1A\u8DDF\u968F\uFF09",
  "englishShorts.slow": "\u6162\u901F",
  "englishShorts.playing": "\u6B63\u5728\u6717\u8BFB\u7B2C {i} / {n} \u53E5",
  "englishShorts.clickToPlay": "\u70B9\u51FB\u5361\u7247\u5373\u53EF\u6717\u8BFB",
  // 测验
  "englishShorts.quizGroup": "\u6D4B\u672C\u7EC4",
  "englishShorts.quizAll": "\u6D4B\u9A8C\u5168\u4E66",
  "englishShorts.quizHint": "\u542C\u4E2D\u6587\uFF0C\u5199\u51FA\u82F1\u6587",
  "englishShorts.quizIntro": "{scope}\uFF1A\u5171 {n} \u53E5\uFF0C\u5176\u4E2D {m} \u53E5\u8FD8\u6CA1\u5B66\u4F1A",
  "englishShorts.quizStartAll": "\u6D4B\u5168\u90E8 {n} \u53E5",
  "englishShorts.quizStartUnlearned": "\u53EA\u6D4B\u6CA1\u5B66\u4F1A\u7684 {m} \u53E5",
  "englishShorts.quizProgress": "\u7B2C {i} / {n} \u9898",
  "englishShorts.quizReplay": "\u518D\u8BFB\u4E00\u904D",
  "englishShorts.quizPlaceholder": "\u5728\u8FD9\u91CC\u5199\u82F1\u6587\u2026",
  "englishShorts.quizSubmit": "\u68C0\u67E5",
  "englishShorts.quizCorrect": "\u5BF9\u4E86",
  "englishShorts.quizWrong": "\u4E0D\u5BF9\uFF0C\u6B63\u786E\u7B54\u6848\u662F\uFF1A",
  "englishShorts.quizNext": "\u4E0B\u4E00\u9898",
  "englishShorts.quizFinish": "\u770B\u7ED3\u679C",
  "englishShorts.quizScore": "\u7B54\u5BF9 {n} / {total} \u53E5",
  "englishShorts.quizMarked": "\u5DF2\u628A\u7B54\u5BF9\u7684 {n} \u53E5\u6807\u8BB0\u6210\u300C\u5DF2\u5B66\u4F1A\u300D",
  "englishShorts.quizAgain": "\u518D\u6765\u4E00\u6B21",
  "englishShorts.quizClose": "\u5173\u95ED",
  "englishShorts.quizEmpty": "\u8FD9\u4E2A\u8303\u56F4\u6682\u65F6\u6CA1\u6709\u53EF\u6D4B\u7684\u53E5\u5B50",
  "englishShorts.learnedCount": "\u5DF2\u5B66\u4F1A {n}/{total}",
  "englishShorts.quizReviewWrong": "\u7B54\u9519\u7684\uFF1A",
  // 登录门禁与进度同步
  "englishShorts.needLoginTitle": "\u767B\u5F55\u540E\u624D\u80FD\u7528",
  "englishShorts.needLoginDesc": "\u8FD9\u672C\u4E66\u4F1A\u8BB0\u5F55\u4F60\u6BCF\u53E5\u5B66\u4F1A\u6CA1\u6709\uFF0C\u6362\u8BBE\u5907\u4E5F\u80FD\u63A5\u7740\u5B66\uFF0C\u6240\u4EE5\u8981\u767B\u5F55\u3002",
  "englishShorts.goLogin": "\u53BB\u767B\u5F55",
  "englishShorts.quizUploaded": "\u5DF2\u628A\u8FD9\u6B21\u7B54\u5BF9\u7684 {n} \u53E5\u540C\u6B65\u5230\u8D26\u53F7",
  "englishShorts.quizNoSound": "\u6D4F\u89C8\u5668\u6CA1\u6709\u51FA\u58F0",
  "englishShorts.quizCheckAudio": "\u68C0\u6D4B\u539F\u56E0"
};
var shortsZhTW = {
  "englishShorts.title": "\u82F1\u6587\u77ED\u53E5",
  "englishShorts.description": "native \u812B\u53E3\u800C\u51FA\u7684\u5169\u4E09\u8A5E\u53E3\u8A9E\u53CD\u61C9",
  "englishShorts.backToLobby": "\u8FD4\u56DE\u66F8\u7C4D",
  "englishShorts.loading": "\u6B63\u5728\u8F09\u5165\u77ED\u53E5\u2026",
  "englishShorts.loadFailed": "\u77ED\u53E5\u8F09\u5165\u5931\u6557",
  "englishShorts.retry": "\u91CD\u8A66",
  "englishShorts.totalCount": "\u5171 {n} \u53E5",
  "englishShorts.groupCount": "{n} \u53E5",
  "englishShorts.playGroup": "\u9023\u64AD\u672C\u7D44",
  "englishShorts.expandAll": "\u5168\u90E8\u5C55\u958B",
  "englishShorts.collapseAll": "\u5168\u90E8\u6536\u5408",
  "englishShorts.playAll": "\u9023\u64AD\u5168\u90E8",
  "englishShorts.stop": "\u505C\u6B62",
  "englishShorts.showChinese": "\u4E2D\u6587",
  "englishShorts.zhReadNormal": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u570B\u8A9E",
  "englishShorts.zhReadYue": "\u4E2D\u6587\u8B80\u97F3\uFF1A\u7CB5\u8A9E",
  "englishShorts.zhReadTip": "\u5207\u63DB\u4E2D\u6587\u8B80\u97F3\uFF08\u9EDE\u5361\u7247\u4E0A\u7684\u4E2D\u6587\u3001\u6E2C\u9A57\u8B80\u984C\u90FD\u6703\u8DDF\u96A8\uFF09",
  "englishShorts.slow": "\u6162\u901F",
  "englishShorts.playing": "\u6B63\u5728\u6717\u8B80\u7B2C {i} / {n} \u53E5",
  "englishShorts.clickToPlay": "\u9EDE\u64CA\u5361\u7247\u5373\u53EF\u6717\u8B80",
  // 測驗
  "englishShorts.quizGroup": "\u6E2C\u672C\u7D44",
  "englishShorts.quizAll": "\u6E2C\u9A57\u5168\u66F8",
  "englishShorts.quizHint": "\u807D\u4E2D\u6587\uFF0C\u5BEB\u51FA\u82F1\u6587",
  "englishShorts.quizIntro": "{scope}\uFF1A\u5171 {n} \u53E5\uFF0C\u5176\u4E2D {m} \u53E5\u9084\u6C92\u5B78\u6703",
  "englishShorts.quizStartAll": "\u6E2C\u5168\u90E8 {n} \u53E5",
  "englishShorts.quizStartUnlearned": "\u53EA\u6E2C\u6C92\u5B78\u6703\u7684 {m} \u53E5",
  "englishShorts.quizProgress": "\u7B2C {i} / {n} \u984C",
  "englishShorts.quizReplay": "\u518D\u8B80\u4E00\u904D",
  "englishShorts.quizPlaceholder": "\u5728\u9019\u88E1\u5BEB\u82F1\u6587\u2026",
  "englishShorts.quizSubmit": "\u6AA2\u67E5",
  "englishShorts.quizCorrect": "\u5C0D\u4E86",
  "englishShorts.quizWrong": "\u4E0D\u5C0D\uFF0C\u6B63\u78BA\u7B54\u6848\u662F\uFF1A",
  "englishShorts.quizNext": "\u4E0B\u4E00\u984C",
  "englishShorts.quizFinish": "\u770B\u7D50\u679C",
  "englishShorts.quizScore": "\u7B54\u5C0D {n} / {total} \u53E5",
  "englishShorts.quizMarked": "\u5DF2\u628A\u7B54\u5C0D\u7684 {n} \u53E5\u6A19\u8A18\u6210\u300C\u5DF2\u5B78\u6703\u300D",
  "englishShorts.quizAgain": "\u518D\u4F86\u4E00\u6B21",
  "englishShorts.quizClose": "\u95DC\u9589",
  "englishShorts.quizEmpty": "\u9019\u500B\u7BC4\u570D\u66AB\u6642\u6C92\u6709\u53EF\u6E2C\u7684\u53E5\u5B50",
  "englishShorts.learnedCount": "\u5DF2\u5B78\u6703 {n}/{total}",
  "englishShorts.quizReviewWrong": "\u7B54\u932F\u7684\uFF1A",
  // 登入門禁與進度同步
  "englishShorts.needLoginTitle": "\u767B\u5165\u5F8C\u624D\u80FD\u7528",
  "englishShorts.needLoginDesc": "\u9019\u672C\u66F8\u6703\u8A18\u9304\u4F60\u6BCF\u53E5\u5B78\u6703\u6C92\u6709\uFF0C\u63DB\u88DD\u7F6E\u4E5F\u80FD\u63A5\u8457\u5B78\uFF0C\u6240\u4EE5\u8981\u767B\u5165\u3002",
  "englishShorts.goLogin": "\u53BB\u767B\u5165",
  "englishShorts.quizUploaded": "\u5DF2\u628A\u9019\u6B21\u7B54\u5C0D\u7684 {n} \u53E5\u540C\u6B65\u5230\u5E33\u865F",
  "englishShorts.quizNoSound": "\u700F\u89BD\u5668\u6C92\u6709\u51FA\u8072",
  "englishShorts.quizCheckAudio": "\u6AA2\u6E2C\u539F\u56E0"
};
var shortsEn = {
  "englishShorts.title": "Everyday English Phrases",
  "englishShorts.description": "Short phrases native speakers blurt out",
  "englishShorts.backToLobby": "Back to Books",
  "englishShorts.loading": "Loading phrases\u2026",
  "englishShorts.loadFailed": "Failed to load phrases",
  "englishShorts.retry": "Retry",
  "englishShorts.totalCount": "{n} phrases",
  "englishShorts.groupCount": "{n} phrases",
  "englishShorts.playGroup": "Play group",
  "englishShorts.expandAll": "Expand all",
  "englishShorts.collapseAll": "Collapse all",
  "englishShorts.playAll": "Play all",
  "englishShorts.stop": "Stop",
  "englishShorts.showChinese": "Chinese",
  "englishShorts.zhReadNormal": "ZH reading: Mandarin",
  "englishShorts.zhReadYue": "ZH reading: Cantonese",
  "englishShorts.zhReadTip": "Switch Chinese reading (applies to tapping the Chinese line and quiz voice-over)",
  "englishShorts.slow": "Slow",
  "englishShorts.playing": "Playing {i} / {n}",
  "englishShorts.clickToPlay": "Tap a card to hear it",
  // Quiz
  "englishShorts.quizGroup": "Quiz",
  "englishShorts.quizAll": "Quiz all",
  "englishShorts.quizHint": "Listen to the Chinese, write the English",
  "englishShorts.quizIntro": "{scope}: {n} phrases, {m} not yet learned",
  "englishShorts.quizStartAll": "Quiz all {n}",
  "englishShorts.quizStartUnlearned": "Quiz the {m} not learned",
  "englishShorts.quizProgress": "Question {i} / {n}",
  "englishShorts.quizReplay": "Replay",
  "englishShorts.quizPlaceholder": "Type the English\u2026",
  "englishShorts.quizSubmit": "Check",
  "englishShorts.quizCorrect": "Correct",
  "englishShorts.quizWrong": "Not quite. The answer is:",
  "englishShorts.quizNext": "Next",
  "englishShorts.quizFinish": "See results",
  "englishShorts.quizScore": "{n} / {total} correct",
  "englishShorts.quizMarked": "Marked {n} correct phrases as learned",
  "englishShorts.quizAgain": "Try again",
  "englishShorts.quizClose": "Close",
  "englishShorts.quizEmpty": "Nothing to quiz in this range yet",
  "englishShorts.learnedCount": "{n}/{total} learned",
  "englishShorts.quizReviewWrong": "Missed:",
  // Login gate and progress sync
  "englishShorts.needLoginTitle": "Login required",
  "englishShorts.needLoginDesc": "This book tracks what you have learned, so it needs an account.",
  "englishShorts.goLogin": "Log in",
  "englishShorts.quizUploaded": "Synced {n} correct phrases to your account",
  "englishShorts.quizNoSound": "No sound from the browser",
  "englishShorts.quizCheckAudio": "Diagnose"
};
var messages = {
  "zh-CN": { ...menuZh, ...wordZh, ...basicZh, ...videoZh, ...shortsZh },
  "zh-TW": { ...menuZhTW, ...wordZhTW, ...basicZhTW, ...videoZhTW, ...shortsZhTW },
  en: { ...menuEn, ...wordEn, ...basicEn, ...videoEn, ...shortsEn }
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

// shared/english/fetchJson.ts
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

// shared/english/paths.ts
var COURSES = {
  word: "EnglishWord",
  basic: "BasicEnglish300",
  video: "EnglishVideo",
  shorts: "EnglishShorts"
};
function dataUrl(contentApi, courseId) {
  return contentApi.assetUrl(courseId, "data.json");
}
function videoDir(contentLink) {
  return contentLink.replace(/\.json$/i, "");
}
function videoChapterUrl(contentApi, contentLink) {
  const dir = videoDir(contentLink);
  return contentApi.assetUrl(COURSES.video, `${dir}/${contentLink}`);
}
function videoAssetUrl(contentApi, contentLink, relativePath) {
  return contentApi.assetUrl(COURSES.video, `${videoDir(contentLink)}/${relativePath}`);
}

// shared/english/Modal.tsx
function Modal({ open, title, onClose, width = 680, children }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);
  if (!open) return null;
  const panelWidth = typeof width === "number" ? `${width}px` : width;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 1e3,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16
      },
      onMouseDown: onClose
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        style: {
          width: panelWidth,
          maxWidth: "96vw",
          maxHeight: "86vh",
          overflow: "auto",
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 18px 48px rgba(0,0,0,0.24)"
        },
        onMouseDown: (event) => event.stopPropagation()
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "14px 20px",
            borderBottom: "1px solid #f0f0f0"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0 } }, title),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            "aria-label": "Close",
            onClick: onClose,
            style: {
              border: "none",
              background: "transparent",
              color: "#888",
              fontSize: 22,
              lineHeight: 1,
              cursor: "pointer"
            }
          },
          "\xD7"
        )
      ),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, children)
    )
  );
}

// shared/english/cantoneseText.ts
function toHkText(text) {
  return text;
}

// shared/english/speech.ts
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
function applyVoiceSettings(utterance, lang) {
  utterance.lang = lang;
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  const s = loadSpeechSettings();
  utterance.rate = clamp(s.rate, 0.5, 1.6);
  utterance.pitch = clamp(s.pitch, 0.5, 1.6);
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
function speakOnce(text, lang) {
  if (!speechSupported || !text) return;
  const finalText = lang === "zh-HK" ? toHkText(text) : text;
  stopAllSpeech();
  window.setTimeout(() => {
    const utterance = new SpeechSynthesisUtterance(finalText);
    applyVoiceSettings(utterance, lang);
    window.speechSynthesis.speak(utterance);
  }, 50);
}
if (speechSupported) {
  void loadVoices();
}

// plugins/english-video/src/video/utils.ts
var YT_ID = /^[A-Za-z0-9_-]{11}$/;
function parseStart(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (!value) return 0;
  const parts = String(value).split(":").map((part) => Number(part.trim()));
  if (parts.length < 2 || parts.some((n) => !Number.isFinite(n))) return 0;
  return parts.reduce((acc, n) => acc * 60 + n, 0);
}
function formatTime(seconds) {
  const s = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}
function startQuery(url) {
  const raw = url.searchParams.get("t") || url.searchParams.get("start") || "";
  if (!raw) return "";
  if (/^\d+$/.test(raw)) return `?start=${raw}`;
  const match = raw.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
  if (!match) return "";
  const seconds = Number(match[1] || 0) * 3600 + Number(match[2] || 0) * 60 + Number(match[3] || 0);
  return seconds > 0 ? `?start=${seconds}` : "";
}
function toEmbedUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.split("/")[1] || "";
      return YT_ID.test(id) ? `https://www.youtube.com/embed/${id}${startQuery(parsed)}` : null;
    }
    if (/(^|\.)youtube\.com$/.test(parsed.hostname)) {
      if (parsed.pathname.startsWith("/embed/")) {
        const id = parsed.pathname.split("/")[2] || "";
        return YT_ID.test(id) ? url : null;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2] || "";
        return YT_ID.test(id) ? `https://www.youtube.com/embed/${id}${startQuery(parsed)}` : null;
      }
      const videoId = parsed.searchParams.get("v");
      return videoId && YT_ID.test(videoId) ? `https://www.youtube.com/embed/${videoId}${startQuery(parsed)}` : null;
    }
    if (/(^|\.)bilibili\.com$/.test(parsed.hostname)) {
      const match = parsed.pathname.match(/\/video\/(BV[A-Za-z0-9]+)/);
      return match ? `https://player.bilibili.com/player.html?bvid=${match[1]}&autoplay=0&danmaku=0&high_quality=1` : null;
    }
    return null;
  } catch {
    return null;
  }
}
function withStart(embedUrl, seconds) {
  const start = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  try {
    const url = new URL(embedUrl);
    url.searchParams.delete("start");
    url.searchParams.delete("t");
    if (/(^|\.)bilibili\.com$/.test(url.hostname)) {
      url.searchParams.set("t", String(start));
    }
    url.searchParams.set("start", String(start));
    return url.toString();
  } catch {
    return embedUrl;
  }
}
function usableLines(lines) {
  return lines.filter((line) => Boolean(line.en));
}
var BLANK = "____";
var STOPWORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "is",
  "am",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "to",
  "of",
  "in",
  "on",
  "at",
  "for",
  "with",
  "and",
  "or",
  "but",
  "so",
  "as",
  "by",
  "from",
  "up",
  "down",
  "out",
  "off",
  "over",
  "into",
  "than",
  "too",
  "very",
  "just",
  "also",
  "not",
  "no",
  "yes",
  "i",
  "you",
  "he",
  "she",
  "it",
  "we",
  "they",
  "me",
  "him",
  "her",
  "us",
  "them",
  "my",
  "your",
  "his",
  "its",
  "our",
  "their",
  "this",
  "that",
  "these",
  "those",
  "here",
  "there",
  "now",
  "then",
  "do",
  "does",
  "did",
  "can",
  "will",
  "would",
  "could",
  "should",
  "shall",
  "may",
  "might",
  "must",
  "have",
  "has",
  "had",
  "oh",
  "hey",
  "hi",
  "hello",
  "yeah",
  "ok",
  "okay"
]);
function pickBlank(en) {
  const words = en.match(/[A-Za-z][A-Za-z'’-]*/g) || [];
  if (words.length === 0) return "";
  const candidates = words.slice(1).filter((word) => word.length >= 3 && !STOPWORDS.has(word.toLowerCase()));
  if (candidates.length > 0) {
    return candidates.reduce((best, word) => word.length > best.length ? word : best);
  }
  return words[words.length - 1];
}
function resolveBlank(en, manual) {
  if (manual && en.toLowerCase().includes(manual.toLowerCase())) return manual;
  return pickBlank(en);
}
function buildCloze(en, blank) {
  if (!blank) return en;
  const index = en.toLowerCase().indexOf(blank.toLowerCase());
  if (index < 0) return en;
  return `${en.slice(0, index)}${BLANK}${en.slice(index + blank.length)}`;
}
function normalizeAnswer(value) {
  return value.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
function isAnswerCorrect(typed, answer) {
  return normalizeAnswer(typed) === normalizeAnswer(answer);
}

// plugins/english-video/src/video/VocabularyList.tsx
var PAGE_SIZE = 120;
function smallButton(active2 = false) {
  return {
    padding: "5px 12px",
    borderRadius: 8,
    border: `1px solid ${active2 ? "#1677ff" : "#d9d9d9"}`,
    background: active2 ? "#e6f4ff" : "#fff",
    color: active2 ? "#1677ff" : "#555",
    fontSize: 13,
    cursor: "pointer"
  };
}
function speakButton() {
  return {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: 13,
    padding: "0 4px"
  };
}
function VocabularyList({ words, t, locale, loading, emptyText }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("freq");
  const [glossedOnly, setGlossedOnly] = useState(false);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const replaceCount = (key, value) => t(key).replace("{n}", String(value));
  useEffect(() => {
    setLimit(PAGE_SIZE);
  }, [query, sort, glossedOnly, words]);
  const allGlossed = words.length > 0 && words.every((word) => Boolean(word.zh));
  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    let list = words;
    if (keyword) {
      list = list.filter(
        (word) => word.w.toLowerCase().includes(keyword) || (word.zh ? word.zh.toLowerCase().includes(keyword) : false)
      );
    }
    if (glossedOnly) list = list.filter((word) => Boolean(word.zh));
    return [...list].sort(
      (a, b) => sort === "freq" ? (b.freq ?? 0) - (a.freq ?? 0) : a.w.localeCompare(b.w)
    );
  }, [words, query, glossedOnly, sort]);
  if (loading) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 40, color: "#999", fontSize: 13 } }, t("englishVideo.vocabLoading"));
  }
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        alignItems: "center",
        marginBottom: 14
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "input",
      {
        type: "search",
        value: query,
        onChange: (event) => setQuery(event.target.value),
        placeholder: t("englishVideo.vocabSearch"),
        style: {
          maxWidth: 260,
          flex: "1 1 200px",
          padding: "7px 12px",
          borderRadius: 8,
          border: "1px solid #d9d9d9",
          fontSize: 13,
          boxSizing: "border-box"
        }
      }
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => setSort("freq"),
        style: smallButton(sort === "freq")
      },
      t("englishVideo.vocabSortFreq")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => setSort("alpha"),
        style: smallButton(sort === "alpha")
      },
      t("englishVideo.vocabSortAlpha")
    )),
    !allGlossed && /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, color: "#555" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "input",
      {
        type: "checkbox",
        checked: glossedOnly,
        onChange: (event) => setGlossedOnly(event.target.checked)
      }
    ), t("englishVideo.vocabGlossedOnly")),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#999", marginLeft: "auto" } }, replaceCount("englishVideo.vocabCount", filtered.length))
  ), filtered.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        padding: 32,
        textAlign: "center",
        color: "#999",
        background: "#fafbfc",
        borderRadius: 10,
        fontSize: 13
      }
    },
    emptyText || t("englishVideo.vocabEmpty")
  ) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gap: 10 } }, filtered.slice(0, limit).map((word) => {
    const episodeLabel = locale === "zh-CN" && word.epZh ? word.epZh : word.epName;
    const example = word.ex ?? "";
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        key: word.w,
        style: {
          border: "1px solid #eee",
          borderRadius: 10,
          padding: "10px 14px",
          background: "#fff"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "baseline",
            gap: 8,
            flexWrap: "wrap"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 17, fontWeight: 600, color: "#222" } }, word.w),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "button",
          {
            type: "button",
            onClick: () => speakOnce(word.w, "en-US"),
            title: t("englishVideo.vocabSpeak"),
            style: speakButton()
          },
          "\u{1F50A}"
        ),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: word.zh ? "#333" : "#bbb", fontSize: 14 } }, word.zh || t("englishVideo.vocabNoGloss")),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { marginLeft: "auto", color: "#999", fontSize: 12 } }, replaceCount("englishVideo.vocabFreq", word.freq ?? 0))
      ),
      example && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 6 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 6, alignItems: "flex-start" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#555", fontSize: 13, flex: 1 } }, example), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          onClick: () => speakOnce(example, "en-US"),
          title: t("englishVideo.vocabSpeak"),
          style: speakButton()
        },
        "\u{1F50A}"
      )), word.exZh && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 12, marginTop: 2 } }, word.exZh), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#bbb", fontSize: 12, marginTop: 4 } }, t("englishVideo.vocabFrom"), " #", word.epId ?? "", " ", episodeLabel || ""))
    );
  })), limit < filtered.length && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", marginTop: 16 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      onClick: () => setLimit((value) => value + PAGE_SIZE),
      style: smallButton(),
      title: replaceCount("englishVideo.vocabCount", filtered.length - limit)
    },
    "+",
    Math.min(PAGE_SIZE, filtered.length - limit)
  ))));
}

// plugins/english-video/src/video/LearnModals.tsx
function pillButton(primary = false, disabled = false) {
  return {
    padding: "7px 15px",
    borderRadius: 99,
    border: `1px solid ${primary ? "#1677ff" : "#d9d9d9"}`,
    background: primary ? "#1677ff" : "#fff",
    color: primary ? "#fff" : disabled ? "#aaa" : "#333",
    fontSize: 13,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.55 : 1
  };
}
function speakButton2() {
  return {
    flexShrink: 0,
    border: "1px solid #d9d9d9",
    borderRadius: 99,
    background: "#fff",
    cursor: "pointer",
    fontSize: 12,
    padding: "2px 8px"
  };
}
function LearnBody({ lines, t }) {
  const [showEn, setShowEn] = useState(true);
  if (lines.length === 0) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "20px 0", color: "#888" } }, t("englishVideo.transcriptEmpty"));
  }
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", justifyContent: "flex-end", marginBottom: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => setShowEn((value) => !value), style: pillButton() }, showEn ? t("englishVideo.hideEn") : t("englishVideo.showEn"))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxHeight: 460, overflowY: "auto", paddingRight: 4 } }, lines.map((line, index) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      key: line.index ?? index,
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 10,
        padding: "10px 12px",
        borderRadius: 10,
        marginBottom: 8,
        background: "#fafbfc",
        border: "1px solid #f0f0f0"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0 } }, line.zh && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 13, color: "#888", marginBottom: 4 } }, line.zh), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          fontSize: 15,
          color: showEn ? "#222" : "#ccc",
          lineHeight: 1.5,
          fontWeight: 500,
          userSelect: showEn ? "auto" : "none"
        }
      },
      showEn ? line.en : "\u2022\u2022\u2022\u2022\u2022\u2022"
    )),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => speakOnce(line.en, "en-US"),
        title: t("englishVideo.speak"),
        style: speakButton2()
      },
      "\u{1F50A}"
    )
  ))));
}
function LearningModal({ item, lines, t, open, onClose }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      open,
      title: item ? `${item.englishName || ""} \xB7 ${t("englishVideo.learnTitle")}` : "",
      onClose,
      width: 600
    },
    item && /* @__PURE__ */ __OPENEDU_REACT__.createElement(LearnBody, { key: `${item.id}-${String(open)}`, lines: usableLines(lines), t })
  );
}
function QuizBody({
  lines,
  t,
  onClose
}) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [correctSet, setCorrectSet] = useState(/* @__PURE__ */ new Set());
  const current = lines[index];
  if (!current) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: "20px 0", color: "#888" } }, t("englishVideo.transcriptEmpty"));
  }
  const manualBlank = current.blank;
  const answer = resolveBlank(current.en, manualBlank);
  const cloze = buildCloze(current.en, answer);
  const total = lines.length;
  const correctCount = correctSet.size;
  const check = () => {
    const typed = value.trim();
    if (!typed) return;
    if (isAnswerCorrect(typed, answer)) {
      setResult("correct");
      setCorrectSet((prev) => new Set(prev).add(index));
    } else {
      setResult("wrong");
    }
  };
  const go = (delta) => {
    const next = index + delta;
    if (next < 0 || next >= total) return;
    setIndex(next);
    setValue("");
    setResult(null);
    setRevealed(false);
  };
  const onKeyDown = (event) => {
    if (event.key === "Enter") check();
  };
  const progress = t("englishVideo.practiceProgress").replace("{current}", String(index + 1)).replace("{total}", String(total));
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", justifyContent: "space-between", marginBottom: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#999" } }, progress), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#999" } }, t("englishVideo.practiceCorrectCount"), " ", correctCount, "/", total)), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        height: 6,
        borderRadius: 99,
        background: "#f0f0f0",
        marginBottom: 18,
        overflow: "hidden"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          width: `${total ? Math.round(correctCount / total * 100) : 0}%`,
          height: "100%",
          background: "#1677ff"
        }
      }
    )
  ), current.zh && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#666", fontSize: 14, margin: "0 0 6px" } }, current.zh), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 20, lineHeight: 1.6, color: "#222", marginBottom: 4 } }, cloze), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#999" } }, t("englishVideo.practiceTip")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "input",
    {
      value,
      onChange: (event) => {
        setValue(event.target.value);
        setResult(null);
      },
      onKeyDown,
      disabled: result === "correct",
      placeholder: t("englishVideo.practicePlaceholder"),
      style: {
        width: "100%",
        boxSizing: "border-box",
        marginTop: 14,
        padding: "9px 12px",
        borderRadius: 8,
        border: "1px solid #d9d9d9",
        fontSize: 14
      }
    }
  ), result === "correct" && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 10, color: "#52c41a", fontSize: 14 } }, "\u2713 ", t("englishVideo.practiceCorrect")), result === "wrong" && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 10, color: "#ff4d4f", fontSize: 14 } }, "\u2717 ", t("englishVideo.practiceWrong")), revealed && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 10, color: "#1976d2", fontSize: 14 } }, t("englishVideo.practiceAnswer"), answer), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      onClick: () => go(-1),
      disabled: index === 0,
      style: pillButton(false, index === 0)
    },
    t("englishVideo.practicePrev")
  ), index === total - 1 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: onClose, style: pillButton(true) }, t("englishVideo.practiceFinish")) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => go(1), style: pillButton(true) }, t("englishVideo.practiceNext")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      type: "button",
      onClick: check,
      disabled: !value.trim() || result === "correct",
      style: pillButton(false, !value.trim() || result === "correct")
    },
    t("englishVideo.practiceHint")
  ), result !== "correct" && /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => setRevealed(true), style: pillButton() }, t("englishVideo.practiceReveal"))));
}
function QuizModal({ item, lines, t, open, onClose }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      open,
      title: item ? `${item.englishName || ""} \xB7 ${t("englishVideo.practiceTitle")}` : "",
      onClose,
      width: 560
    },
    item && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      QuizBody,
      {
        key: `${item.id}-${String(open)}`,
        lines: usableLines(lines),
        t,
        onClose
      }
    )
  );
}
function EpisodeVocabularyModal({
  item,
  lines,
  words,
  t,
  locale,
  open,
  onClose
}) {
  const episodeWords = (() => {
    if (!item || lines.length === 0) return [];
    const frequencies = /* @__PURE__ */ new Map();
    for (const line of lines) {
      const tokens = (line.en.match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’-]*/g) || []).map(
        (word) => word.toLowerCase()
      );
      for (const token of tokens) frequencies.set(token, (frequencies.get(token) || 0) + 1);
    }
    return words.filter((word) => frequencies.has(word.w)).map((word) => ({ ...word, freq: frequencies.get(word.w) })).sort((a, b) => (b.freq ?? 0) - (a.freq ?? 0));
  })();
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      open,
      title: item ? `${item.englishName || ""} \xB7 ${t("englishVideo.vocabTitle")}` : "",
      onClose,
      width: 720
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      VocabularyList,
      {
        words: episodeWords,
        t,
        locale,
        emptyText: t("englishVideo.vocabEmpty")
      }
    )
  );
}

// plugins/english-video/src/video/VideoCard.tsx
function actionButton(primary = false) {
  return {
    padding: "7px 14px",
    borderRadius: 99,
    border: `1px solid ${primary ? "#1677ff" : "#d9d9d9"}`,
    background: primary ? "#1677ff" : "#fff",
    color: primary ? "#fff" : "#333",
    fontSize: 13,
    cursor: "pointer",
    whiteSpace: "nowrap"
  };
}
function MetaChip({ label, value }) {
  if (!value) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "span",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 9px",
        borderRadius: 99,
        background: "#f4f6f8",
        color: "#666",
        fontSize: 12,
        whiteSpace: "nowrap"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { opacity: 0.65 } }, label),
    value
  );
}
function VideoCard({
  item,
  hasTranscript,
  t,
  locale,
  onWatch,
  onLearn,
  onQuiz,
  onVocab
}) {
  const isZh = locale === "zh-CN";
  const name = isZh && item.chineseName ? item.chineseName : item.englishName || "";
  const sub = isZh ? item.englishName : item.chineseName;
  const description = isZh ? item.description : item.descriptionEn || item.description;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        height: "100%",
        boxSizing: "border-box",
        border: "1px solid #eee",
        borderRadius: 12,
        background: "#fff",
        padding: 16,
        transition: "box-shadow 0.2s"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 16, fontWeight: 600, color: "#222", marginBottom: 2 } }, name),
    sub && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#999" } }, sub),
    item.episode && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#999", marginTop: 2 } }, item.episode),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 6, margin: "10px 0" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(MetaChip, { label: t("englishVideo.episodeDuration"), value: item.durationPerEpisode }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(MetaChip, { label: t("englishVideo.ageRange"), value: item.ageRange }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(MetaChip, { label: t("englishVideo.producer"), value: item.producer }), /* @__PURE__ */ __OPENEDU_REACT__.createElement(MetaChip, { label: t("englishVideo.platform"), value: item.platform })),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "p",
      {
        style: {
          flex: 1,
          margin: "0 0 14px",
          color: "#555",
          fontSize: 13,
          lineHeight: 1.6,
          display: "-webkit-box",
          WebkitLineClamp: 4,
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        },
        title: description
      },
      description
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => onWatch(item),
        style: actionButton(true)
      },
      t("englishVideo.watch")
    ), hasTranscript ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => onLearn(item), style: actionButton() }, t("englishVideo.learn")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => onQuiz(item), style: actionButton() }, t("englishVideo.quiz")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => onVocab(item), style: actionButton() }, t("englishVideo.vocab"))) : /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#999" } }, t("englishVideo.noLines")))
  );
}

// plugins/english-video/src/video/useYouTubePlayer.ts
var apiPromise = null;
function loadApi() {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve, reject) => {
    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error("YouTube IFrame API unavailable"));
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => reject(new Error("YouTube IFrame API failed to load"));
    document.head.appendChild(script);
  });
  return apiPromise;
}
var READY_TIMEOUT_MS = 6e3;
var POLL_MS = 250;
function useYouTubePlayer(iframeEl, enabled) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const playerRef = useRef(null);
  useEffect(() => {
    setReady(false);
    setFailed(false);
    setTime(0);
    if (!enabled || !iframeEl) return;
    let cancelled = false;
    let timer;
    const timeout = window.setTimeout(() => {
      if (!cancelled && !playerRef.current) setFailed(true);
    }, READY_TIMEOUT_MS);
    loadApi().then((YT) => {
      if (cancelled) return;
      const player = new YT.Player(iframeEl, {
        events: {
          onReady: (event) => {
            if (cancelled) return;
            window.clearTimeout(timeout);
            playerRef.current = event.target ?? player;
            setReady(true);
            setFailed(false);
            timer = window.setInterval(() => {
              const current = playerRef.current?.getCurrentTime?.();
              if (typeof current === "number") setTime(current);
            }, POLL_MS);
          },
          onError: () => {
            if (!cancelled) return;
            window.clearTimeout(timeout);
            setFailed(true);
          }
        }
      });
    }).catch(() => {
      if (cancelled) return;
      window.clearTimeout(timeout);
      setFailed(true);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      if (timer) window.clearInterval(timer);
      playerRef.current = null;
      setReady(false);
      setFailed(false);
      setTime(0);
    };
  }, [iframeEl, enabled]);
  const seekTo = (seconds) => {
    const player = playerRef.current;
    if (!player || !Number.isFinite(seconds)) return;
    try {
      player.seekTo?.(Math.max(0, seconds), true);
      player.playVideo?.();
    } catch {
    }
  };
  return { ready, failed, time, seekTo };
}

// plugins/english-video/src/video/VideoWatch.tsx
function pillButton2(primary = false) {
  return {
    padding: "7px 15px",
    borderRadius: 99,
    border: `1px solid ${primary ? "#1677ff" : "#d9d9d9"}`,
    background: primary ? "#1677ff" : "#fff",
    color: primary ? "#fff" : "#333",
    fontSize: 13,
    cursor: "pointer",
    whiteSpace: "nowrap"
  };
}
function withPlayerParams(embed) {
  try {
    const url = new URL(embed);
    url.searchParams.set("enablejsapi", "1");
    url.searchParams.set("origin", window.location.origin);
    return url.toString();
  } catch {
    const separator = embed.includes("?") ? "&" : "?";
    return `${embed}${separator}enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
  }
}
function VideoWatch({ item, lines, t, locale, onBack, onLearn, onQuiz }) {
  const embed = toEmbedUrl(item.url || "");
  const transcript = usableLines(lines);
  const [start, setStart] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [iframeEl, setIframeEl] = useState(null);
  const speechRef = useRef(null);
  const embedSrc = embed ? withPlayerParams(embed) : "";
  const isYouTubeEmbed = Boolean(embedSrc && /youtube(?:-nocookie)?\.com\/embed/.test(embedSrc));
  const iframeSrc = embedSrc ? start === null ? embedSrc : withStart(embedSrc, start) : "";
  const { ready, failed, time, seekTo } = useYouTubePlayer(iframeEl, isYouTubeEmbed);
  const hasTranscript = transcript.length > 0;
  const name = locale === "zh-CN" && item.chineseName ? item.chineseName : item.englishName || "";
  const playbackIndex = useMemo(() => {
    if (!ready) return -1;
    for (let i = transcript.length - 1; i >= 0; i -= 1) {
      if (time >= parseStart(transcript[i].start)) return i;
    }
    return -1;
  }, [ready, time, transcript]);
  const active2 = playbackIndex >= 0 ? playbackIndex : activeIndex;
  useEffect(() => () => speechRef.current?.cancel(), []);
  const jumpTo = (line, index) => {
    if (!line.start) return;
    const seconds = parseStart(line.start);
    setActiveIndex(index);
    if (ready) seekTo(seconds);
    else setStart(seconds);
  };
  const readAllTranscript = () => {
    if (!hasTranscript) return;
    speechRef.current?.cancel();
    speechRef.current = speak({
      text: transcript.map((line) => line.en).join(" "),
      lang: "en-US"
    });
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 16,
        flexWrap: "wrap"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: onBack, style: pillButton2() }, "\u2190 ", t("englishVideo.backToList")),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "1 1 220px", minWidth: 0 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 18, fontWeight: 600, color: "#222" } }, name), item.episode && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12, color: "#999" } }, item.episode)),
    item.url && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "a",
      {
        href: item.url,
        target: "_blank",
        rel: "noopener noreferrer",
        style: { ...pillButton2(), textDecoration: "none", lineHeight: "30px" }
      },
      t("englishVideo.openInBrowser"),
      " \u2197"
    ),
    hasTranscript && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => onLearn(item), style: pillButton2() }, t("englishVideo.learn")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: () => onQuiz(item), style: pillButton2() }, t("englishVideo.quiz")))
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "row",
        gap: 16,
        alignItems: "stretch",
        flexWrap: "wrap"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "2 1 480px", minWidth: 0 } }, iframeSrc ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { position: "relative", width: "100%" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "iframe",
      {
        key: iframeSrc,
        ref: setIframeEl,
        src: iframeSrc,
        title: item.englishName || name,
        referrerPolicy: "strict-origin-when-cross-origin",
        style: {
          width: "100%",
          aspectRatio: "16 / 9",
          border: 0,
          borderRadius: 12,
          background: "#000",
          display: "block"
        },
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
        allowFullScreen: true
      }
    ), failed && item.url && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          borderRadius: 12,
          background: "rgba(18, 18, 22, 0.92)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          textAlign: "center",
          padding: 20
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 17, fontWeight: 600 } }, t("englishVideo.embedFailed")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 13, color: "#bbb", maxWidth: 420 } }, t("englishVideo.embedFailedTip")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "a",
        {
          href: item.url,
          target: "_blank",
          rel: "noopener noreferrer",
          style: { ...pillButton2(true), textDecoration: "none", lineHeight: "30px" }
        },
        t("englishVideo.openInBrowser"),
        " \u2197"
      ), hasTranscript && /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: readAllTranscript, style: pillButton2() }, t("englishVideo.readTranscript")))
    )) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          width: "100%",
          aspectRatio: "16 / 9",
          boxSizing: "border-box",
          borderRadius: 12,
          border: "1px dashed #d0d0d0",
          background: "#fafbfc",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          textAlign: "center",
          padding: 20
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 15, fontWeight: 600, color: "#333" } }, t("englishVideo.cannotEmbed")),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 13, color: "#999" } }, t("englishVideo.cannotEmbedTip")),
      item.url && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "a",
        {
          href: item.url,
          target: "_blank",
          rel: "noopener noreferrer",
          style: {
            ...pillButton2(true),
            display: "inline-block",
            textDecoration: "none",
            lineHeight: "30px"
          }
        },
        t("englishVideo.openOriginal"),
        " \u2197"
      )
    )),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: "1 1 300px", minWidth: 0, display: "flex", flexDirection: "column" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          marginBottom: 8,
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 15, fontWeight: 600, color: "#222" } }, t("englishVideo.transcript")),
      hasTranscript && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#999" } }, transcript.length),
      ready && /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#389e0d" } }, t("englishVideo.followPlayback"))
    ), hasTranscript ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          height: "calc(min(100vw * 0.56, 640px))",
          minHeight: 300,
          maxHeight: "calc(100vh - 220px)",
          overflowY: "auto",
          paddingRight: 4
        }
      },
      transcript.map((line, index) => {
        const jumpable = Boolean(line.start) && Boolean(embed);
        const isActive = index === active2;
        return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "div",
          {
            key: line.index ?? index,
            onClick: jumpable ? () => jumpTo(line, index) : void 0,
            title: jumpable ? t("englishVideo.jumpHere") : void 0,
            style: {
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 10,
              marginBottom: 8,
              cursor: jumpable ? "pointer" : "default",
              background: isActive ? "#fffbe6" : "#fafbfc",
              border: `1px solid ${isActive ? "#ffe58f" : "#f0f0f0"}`,
              borderLeft: isActive ? "3px solid #faad14" : "3px solid transparent"
            }
          },
          /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            "span",
            {
              style: {
                flexShrink: 0,
                minWidth: 42,
                padding: "2px 6px",
                borderRadius: 6,
                background: "#eef2f7",
                color: "#667",
                fontSize: 12,
                fontVariantNumeric: "tabular-nums",
                textAlign: "center"
              }
            },
            formatTime(parseStart(line.start))
          ),
          /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { flex: 1, minWidth: 0 } }, line.zh && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 13, color: "#888", marginBottom: 4 } }, line.zh), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 15, color: "#222", fontWeight: 500, lineHeight: 1.5 } }, line.en)),
          /* @__PURE__ */ __OPENEDU_REACT__.createElement(
            "button",
            {
              type: "button",
              onClick: (event) => {
                event.stopPropagation();
                speakOnce(line.en, "en-US");
              },
              title: t("englishVideo.speak"),
              style: {
                flexShrink: 0,
                border: "1px solid #d9d9d9",
                borderRadius: 99,
                background: "#fff",
                cursor: "pointer",
                fontSize: 12,
                padding: "2px 8px"
              }
            },
            "\u{1F50A}"
          )
        );
      })
    ) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          padding: "28px 16px",
          borderRadius: 12,
          border: "1px dashed #d0d0d0",
          background: "#fafbfc",
          textAlign: "center",
          color: "#999",
          fontSize: 13
        }
      },
      t("englishVideo.noTranscript")
    ))
  ));
}

// plugins/english-video/src/VideoPage.tsx
function pillButton3(active2 = false) {
  return {
    padding: "7px 15px",
    borderRadius: 99,
    border: `1px solid ${active2 ? "#1677ff" : "#d9d9d9"}`,
    background: active2 ? "#1677ff" : "#fff",
    color: active2 ? "#fff" : "#333",
    fontSize: 13,
    cursor: "pointer",
    whiteSpace: "nowrap"
  };
}
function GradeSelector({
  chapters,
  current,
  locale,
  onSelect
}) {
  if (chapters.length === 0) return null;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 } }, chapters.map((chapter) => {
    const label = locale === "zh-CN" ? chapter.name : chapter.en || chapter.name;
    const active2 = chapter.contentLink === current;
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        key: chapter.contentLink,
        onClick: () => onSelect(chapter.contentLink),
        style: {
          ...pillButton3(active2),
          padding: "8px 16px",
          fontSize: 14
        }
      },
      label
    );
  }));
}
function VideoPage({ contentApi, t, locale }) {
  const [indexData, setIndexData] = useState(null);
  const [grade, setGrade] = useState(null);
  const [currentChapter, setCurrentChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [transcripts, setTranscripts] = useState(/* @__PURE__ */ new Map());
  const [vocabWords, setVocabWords] = useState([]);
  const [vocabLoading, setVocabLoading] = useState(false);
  const [watchItem, setWatchItem] = useState(null);
  const [learnItem, setLearnItem] = useState(null);
  const [quizItem, setQuizItem] = useState(null);
  const [vocabItem, setVocabItem] = useState(null);
  const [vocabAllOpen, setVocabAllOpen] = useState(false);
  const dir = currentChapter ? videoDir(currentChapter) : "";
  const isZh = locale.startsWith("zh");
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    safeJsonFetch(dataUrl(contentApi, COURSES.video)).then((data) => {
      if (cancelled) return;
      setIndexData(data);
      const first = data.chapters?.[0]?.contentLink;
      if (first) setCurrentChapter(first);
      else setLoading(false);
    }).catch((reason) => {
      if (cancelled) return;
      setError(reason instanceof Error ? reason.message : String(reason));
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi]);
  useEffect(() => {
    if (!currentChapter) return;
    let cancelled = false;
    setLoading(true);
    setGrade(null);
    setWatchItem(null);
    setError(null);
    safeJsonFetch(videoChapterUrl(contentApi, currentChapter)).then((data) => {
      if (!cancelled) setGrade(data);
    }).catch((reason) => {
      if (cancelled) return;
      setError(reason instanceof Error ? reason.message : String(reason));
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi, currentChapter]);
  useEffect(() => {
    if (!grade || !dir || !currentChapter) return;
    let cancelled = false;
    const targets = (grade.items || []).filter((item) => item.transcriptFile);
    Promise.all(
      targets.map(async (item) => {
        const key = `${dir}-${item.id}`;
        try {
          const data = await safeJsonFetch(
            videoAssetUrl(contentApi, currentChapter, item.transcriptFile)
          );
          return [key, (data.lines || []).filter((line) => line.en)];
        } catch {
          return [key, []];
        }
      })
    ).then((entries) => {
      if (!cancelled) setTranscripts(new Map(entries));
    });
    return () => {
      cancelled = true;
    };
  }, [grade, dir, currentChapter, contentApi]);
  useEffect(() => {
    if (!dir) return;
    let cancelled = false;
    setVocabLoading(true);
    safeJsonFetch(
      contentApi.assetUrl(COURSES.video, `${dir}/vocabulary.json`)
    ).then((data) => {
      if (!cancelled) setVocabWords(data.words || []);
    }).catch(() => {
      if (!cancelled) setVocabWords([]);
    }).finally(() => {
      if (!cancelled) setVocabLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [contentApi, dir]);
  const groups = useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const item of grade?.items || []) {
      const key = item.series || item.englishName || String(item.id);
      const list = map.get(key);
      if (list) list.push(item);
      else map.set(key, [item]);
    }
    return [...map.entries()];
  }, [grade]);
  const linesOf = (item) => item ? transcripts.get(`${dir}-${item.id}`) || [] : [];
  const modals = /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    LearningModal,
    {
      item: learnItem,
      lines: linesOf(learnItem),
      t,
      open: Boolean(learnItem),
      onClose: () => setLearnItem(null)
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    QuizModal,
    {
      item: quizItem,
      lines: linesOf(quizItem),
      t,
      open: Boolean(quizItem),
      onClose: () => setQuizItem(null)
    }
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    EpisodeVocabularyModal,
    {
      item: vocabItem,
      lines: linesOf(vocabItem),
      words: vocabWords,
      t,
      locale,
      open: Boolean(vocabItem),
      onClose: () => setVocabItem(null)
    }
  ));
  if (error) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 24 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        style: {
          padding: 14,
          borderRadius: 10,
          border: "1px solid #ffccc7",
          background: "#fff2f0",
          color: "#a8071a",
          fontSize: 13
        }
      },
      t("englishVideo.error"),
      error
    ));
  }
  if (vocabAllOpen) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 20, maxWidth: 860, margin: "0 auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => setVocabAllOpen(false),
        style: { ...pillButton3(), marginBottom: 12 }
      },
      "\u2190 ",
      t("englishVideo.backToList")
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", { style: { margin: "0 0 4px" } }, t("englishVideo.vocabTitle")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 13 } }, t("englishVideo.vocabCount").replace("{n}", String(vocabWords.length)))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      VocabularyList,
      {
        words: vocabWords,
        t,
        locale,
        loading: vocabLoading
      }
    ));
  }
  if (watchItem) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 20, maxWidth: 1100, margin: "0 auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      VideoWatch,
      {
        item: watchItem,
        lines: linesOf(watchItem),
        t,
        locale,
        onBack: () => setWatchItem(null),
        onLearn: setLearnItem,
        onQuiz: setQuizItem
      }
    ), modals);
  }
  const gradeTitle = isZh ? grade?.title : grade?.titleEn || grade?.title;
  const gradeDescription = isZh ? grade?.description : grade?.descriptionEn || grade?.description;
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 20, maxWidth: 1e3, margin: "0 auto" } }, indexData && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    GradeSelector,
    {
      chapters: indexData.chapters || [],
      current: currentChapter,
      locale,
      onSelect: (contentLink) => {
        setLoading(true);
        setError(null);
        setCurrentChapter(contentLink);
      }
    }
  ), loading && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { textAlign: "center", padding: 48, color: "#999", fontSize: 13 } }, t("englishVideo.loading")), !loading && grade && /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginBottom: 18 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        flexWrap: "wrap"
      }
    },
    gradeTitle && /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", { style: { margin: "0 0 4px" } }, gradeTitle),
    vocabWords.length > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: () => setVocabAllOpen(true),
        style: pillButton3()
      },
      t("englishVideo.vocabTitle"),
      " \xB7 ",
      vocabWords.length
    )
  ), gradeDescription && /* @__PURE__ */ __OPENEDU_REACT__.createElement("p", { style: { color: "#666", margin: 0, fontSize: 14 } }, gradeDescription)), groups.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        padding: 32,
        textAlign: "center",
        color: "#999",
        background: "#fafbfc",
        borderRadius: 10,
        fontSize: 13
      }
    },
    t("englishVideo.noData")
  ) : groups.map(([series, items]) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: series, style: { marginBottom: 28 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 12
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("h3", { style: { margin: 0, fontSize: 18 } }, series),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { color: "#999", fontSize: 13 } }, items.length)
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 14
      }
    },
    items.map((item) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      VideoCard,
      {
        key: item.id,
        item,
        hasTranscript: linesOf(item).length > 0,
        t,
        locale,
        onWatch: setWatchItem,
        onLearn: setLearnItem,
        onQuiz: setQuizItem,
        onVocab: setVocabItem
      }
    ))
  )))), modals);
}
VideoPage.displayName = "VideoPage";

// plugins/english-video/src/index.tsx
var ENTRY_ID = "english-video";
var ROUTE = "/english/video";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const englishApi = ctx.getApi("english-core");
    const contentApi = ctx.getApi("content-core");
    if (!englishApi) throw new Error("english-video requires the platform English API");
    if (!contentApi) throw new Error("english-video requires the platform content API");
    const t = createT(ctx);
    const title = t("english.menu.video.title");
    englishApi.registerEnglish({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: "\u{1F3AC}",
      description: t("english.menu.video.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        VideoPage,
        {
          contentApi,
          t: createT(routeCtx),
          locale: routeCtx.locale
        }
      )
    });
    cleanup = () => englishApi.unregisterEnglish(ENTRY_ID);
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
