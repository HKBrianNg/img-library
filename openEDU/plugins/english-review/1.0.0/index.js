// plugins/english-review/manifest.json
var manifest_default = {
  id: "english-review",
  name: "English Review",
  nameI18n: {
    "zh-CN": "\u82F1\u6587\u590D\u4E60",
    "zh-TW": "\u82F1\u6587\u8907\u7FD2",
    en: "English Review"
  },
  version: "1.0.0",
  entitlement: "dashboard",
  publisher: "OpenEDU Labs",
  description: "\u4ECE\u5DF2\u5B66\u5355\u5B57\u62BD 10 \u9898\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u586B\u5B8C\u518D\u63D0\u4EA4\u6253\u5206\uFF0C\u9519\u9898\u6807\u7EA2\u5E76\u663E\u793A\u6B63\u786E\u7B54\u6848\u3002",
  descriptionI18n: {
    "zh-CN": "\u4ECE\u5DF2\u5B66\u5355\u5B57\u62BD 10 \u9898\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u586B\u5B8C\u518D\u63D0\u4EA4\u6253\u5206\uFF0C\u9519\u9898\u6807\u7EA2\u5E76\u663E\u793A\u6B63\u786E\u7B54\u6848\u3002",
    "zh-TW": "\u5F9E\u5DF2\u5B78\u55AE\u5B57\u62BD 10 \u984C\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u586B\u5B8C\u518D\u63D0\u4EA4\u6279\u6539\u6253\u5206\uFF0C\u932F\u984C\u6A19\u7D05\u4E26\u986F\u793A\u6B63\u78BA\u7B54\u6848\u3002",
    en: "Ten questions drawn from learned words: read Chinese, type English, submit once for a score, with wrong answers highlighted and the correct word shown beside them."
  },
  icon: "\u{1F4DD}",
  downloads: 900,
  rating: 4.7,
  ratingCount: 8,
  publishedAt: "2026-12-18",
  lastUpdated: "2026-12-18",
  dataUrl: "https://cdn.jsdelivr.net/gh/HKBrianNg/img-library@main/openEDU/EnglishWord/data.json?v=1",
  dataBrowserUrl: "https://github.com/HKBrianNg/img-library/tree/main/openEDU/EnglishWord",
  categories: ["dashboard", "learning"],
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

// plugins/english-vocabulary/src/traditional.ts
var CHAR_MAP = {
  "\u4E0E": "\u8207",
  "\u4E13": "\u5C08",
  "\u4E1A": "\u696D",
  "\u4E2A": "\u500B",
  "\u4E30": "\u8C50",
  "\u4E34": "\u81E8",
  "\u4E3A": "\u70BA",
  "\u4E49": "\u7FA9",
  "\u4E4C": "\u70CF",
  "\u4E50": "\u6A02",
  "\u4E60": "\u7FD2",
  "\u4E61": "\u9109",
  "\u4E66": "\u66F8",
  "\u4E8E": "\u65BC",
  "\u4E91": "\u96F2",
  "\u4EA7": "\u7522",
  "\u4EB2": "\u89AA",
  "\u4ECE": "\u5F9E",
  "\u4EEA": "\u5100",
  "\u4EEC": "\u5011",
  "\u4F17": "\u773E",
  "\u4F18": "\u512A",
  "\u4F19": "\u5925",
  "\u4F1A": "\u6703",
  "\u4F1E": "\u5098",
  "\u4F20": "\u50B3",
  "\u4F2A": "\u507D",
  "\u4F53": "\u9AD4",
  "\u503E": "\u50BE",
  "\u50A8": "\u5132",
  "\u5173": "\u95DC",
  "\u517B": "\u990A",
  "\u5185": "\u5167",
  "\u518C": "\u518A",
  "\u5199": "\u5BEB",
  "\u519C": "\u8FB2",
  "\u51B3": "\u6C7A",
  "\u51C0": "\u6DE8",
  "\u51C6": "\u6E96",
  "\u51C9": "\u6DBC",
  "\u51E0": "\u5E7E",
  "\u5212": "\u5283",
  "\u522B": "\u5225",
  "\u5242": "\u5291",
  "\u5267": "\u5287",
  "\u529E": "\u8FA6",
  "\u52A1": "\u52D9",
  "\u52A8": "\u52D5",
  "\u533A": "\u5340",
  "\u533B": "\u91AB",
  "\u534F": "\u5354",
  "\u5355": "\u55AE",
  "\u5367": "\u81E5",
  "\u536B": "\u885B",
  "\u5386": "\u6B77",
  "\u538B": "\u58D3",
  "\u53A8": "\u5EDA",
  "\u53CC": "\u96D9",
  "\u53D1": "\u767C",
  "\u53D8": "\u8B8A",
  "\u53F0": "\u81FA",
  "\u53F6": "\u8449",
  "\u53F7": "\u865F",
  "\u540E": "\u5F8C",
  "\u542C": "\u807D",
  "\u542F": "\u555F",
  "\u5458": "\u54E1",
  "\u5578": "\u562F",
  "\u56E2": "\u5718",
  "\u56ED": "\u5712",
  "\u56F4": "\u570D",
  "\u56FD": "\u570B",
  "\u56FE": "\u5716",
  "\u5706": "\u5713",
  "\u5723": "\u8056",
  "\u573A": "\u5834",
  "\u574F": "\u58DE",
  "\u575A": "\u5805",
  "\u57AB": "\u588A",
  "\u5899": "\u7246",
  "\u58F0": "\u8072",
  "\u58F6": "\u58FA",
  "\u5907": "\u5099",
  "\u590D": "\u5FA9",
  "\u591F": "\u5920",
  "\u5934": "\u982D",
  "\u5939": "\u593E",
  "\u594B": "\u596E",
  "\u5988": "\u5ABD",
  "\u5B66": "\u5B78",
  "\u5B9D": "\u5BF6",
  "\u5B9E": "\u5BE6",
  "\u5BAB": "\u5BAE",
  "\u5BBD": "\u5BEC",
  "\u5BBE": "\u8CD3",
  "\u5BF9": "\u5C0D",
  "\u5BFC": "\u5C0E",
  "\u5C1D": "\u5617",
  "\u5C42": "\u5C64",
  "\u5C5E": "\u5C6C",
  "\u5C7F": "\u5DBC",
  "\u5C9B": "\u5CF6",
  "\u5CE1": "\u5CFD",
  "\u5E01": "\u5E63",
  "\u5E08": "\u5E2B",
  "\u5E18": "\u7C3E",
  "\u5E26": "\u5E36",
  "\u5E2E": "\u5E6B",
  "\u5E72": "\u5E79",
  "\u5E86": "\u6176",
  "\u5E93": "\u5EAB",
  "\u5E94": "\u61C9",
  "\u5E99": "\u5EDF",
  "\u5E9F": "\u5EE2",
  "\u5F00": "\u958B",
  "\u5F02": "\u7570",
  "\u5F52": "\u6B78",
  "\u5F53": "\u7576",
  "\u5F81": "\u5FB5",
  "\u5F84": "\u5F91",
  "\u5FC6": "\u61B6",
  "\u6001": "\u614B",
  "\u603B": "\u7E3D",
  "\u6052": "\u6046",
  "\u60EB": "\u618A",
  "\u60EF": "\u6163",
  "\u613F": "\u9858",
  "\u61D2": "\u61F6",
  "\u620F": "\u6232",
  "\u6237": "\u6236",
  "\u626B": "\u6383",
  "\u6270": "\u64FE",
  "\u62A4": "\u8B77",
  "\u62A5": "\u5831",
  "\u62C5": "\u64D4",
  "\u62E9": "\u64C7",
  "\u6362": "\u63DB",
  "\u636E": "\u64DA",
  "\u6570": "\u6578",
  "\u65E0": "\u7121",
  "\u65E7": "\u820A",
  "\u65F6": "\u6642",
  "\u672F": "\u8853",
  "\u673A": "\u6A5F",
  "\u6742": "\u96DC",
  "\u6743": "\u6B0A",
  "\u6760": "\u69D3",
  "\u6761": "\u689D",
  "\u6765": "\u4F86",
  "\u6781": "\u6975",
  "\u6784": "\u69CB",
  "\u67DC": "\u6AC3",
  "\u67E0": "\u6AB8",
  "\u6807": "\u6A19",
  "\u680F": "\u6B04",
  "\u6811": "\u6A39",
  "\u6837": "\u6A23",
  "\u68A6": "\u5922",
  "\u68C0": "\u6AA2",
  "\u6A2A": "\u6A6B",
  "\u6A31": "\u6AFB",
  "\u6B22": "\u6B61",
  "\u6BD5": "\u7562",
  "\u6C14": "\u6C23",
  "\u6C47": "\u532F",
  "\u6C61": "\u6C59",
  "\u6C64": "\u6E6F",
  "\u6C9F": "\u6E9D",
  "\u6CC4": "\u6D29",
  "\u6CFC": "\u6F51",
  "\u6D01": "\u6F54",
  "\u6D4E": "\u6FDF",
  "\u6D4F": "\u700F",
  "\u6E29": "\u6EAB",
  "\u6E38": "\u904A",
  "\u6E7E": "\u7063",
  "\u6E7F": "\u6EBC",
  "\u6EE4": "\u6FFE",
  "\u6EE9": "\u7058",
  "\u706F": "\u71C8",
  "\u707E": "\u707D",
  "\u7089": "\u7210",
  "\u70B9": "\u9EDE",
  "\u70BC": "\u7149",
  "\u70E7": "\u71D2",
  "\u70ED": "\u71B1",
  "\u7231": "\u611B",
  "\u7237": "\u723A",
  "\u72B6": "\u72C0",
  "\u72EC": "\u7368",
  "\u72EE": "\u7345",
  "\u730E": "\u7375",
  "\u7315": "\u737C",
  "\u732A": "\u8C6C",
  "\u732B": "\u8C93",
  "\u732C": "\u875F",
  "\u73AF": "\u74B0",
  "\u73B0": "\u73FE",
  "\u7535": "\u96FB",
  "\u753B": "\u756B",
  "\u76D0": "\u9E7D",
  "\u76D8": "\u76E4",
  "\u7801": "\u78BC",
  "\u7840": "\u790E",
  "\u793C": "\u79AE",
  "\u79BB": "\u96E2",
  "\u79C6": "\u7A08",
  "\u79CD": "\u7A2E",
  "\u79EF": "\u7A4D",
  "\u79F0": "\u7A31",
  "\u7B0B": "\u7B4D",
  "\u7B14": "\u7B46",
  "\u7B51": "\u7BC9",
  "\u7B5D": "\u7B8F",
  "\u7B7E": "\u7C64",
  "\u7B80": "\u7C21",
  "\u7BEE": "\u7C43",
  "\u7C7B": "\u985E",
  "\u7D27": "\u7DCA",
  "\u7EA2": "\u7D05",
  "\u7EA6": "\u7D04",
  "\u7EA7": "\u7D1A",
  "\u7EAA": "\u7D00",
  "\u7EAC": "\u7DEF",
  "\u7EAF": "\u7D14",
  "\u7EB2": "\u7DB1",
  "\u7EB3": "\u7D0D",
  "\u7EB8": "\u7D19",
  "\u7EBF": "\u7DDA",
  "\u7EC3": "\u7DF4",
  "\u7EC4": "\u7D44",
  "\u7EC6": "\u7D30",
  "\u7EC7": "\u7E54",
  "\u7ECF": "\u7D93",
  "\u7ED3": "\u7D50",
  "\u7EDC": "\u7D61",
  "\u7EDD": "\u7D55",
  "\u7EDF": "\u7D71",
  "\u7EE3": "\u7E61",
  "\u7EE7": "\u7E7C",
  "\u7EEA": "\u7DD2",
  "\u7EED": "\u7E8C",
  "\u7EF3": "\u7E69",
  "\u7EF4": "\u7DAD",
  "\u7EF5": "\u7DBF",
  "\u7EFC": "\u7D9C",
  "\u7EFF": "\u7DA0",
  "\u7F13": "\u7DE9",
  "\u7F18": "\u7DE3",
  "\u7F29": "\u7E2E",
  "\u7F51": "\u7DB2",
  "\u804C": "\u8077",
  "\u8054": "\u806F",
  "\u806A": "\u8070",
  "\u80C0": "\u8139",
  "\u80F6": "\u81A0",
  "\u8111": "\u8166",
  "\u811A": "\u8173",
  "\u8138": "\u81C9",
  "\u827A": "\u85DD",
  "\u8282": "\u7BC0",
  "\u82A6": "\u8606",
  "\u82F9": "\u860B",
  "\u8303": "\u7BC4",
  "\u830E": "\u8396",
  "\u8360": "\u85BA",
  "\u8367": "\u7192",
  "\u836F": "\u85E5",
  "\u841D": "\u863F",
  "\u8424": "\u87A2",
  "\u8425": "\u71DF",
  "\u8471": "\u8525",
  "\u84DD": "\u85CD",
  "\u865A": "\u865B",
  "\u866B": "\u87F2",
  "\u867E": "\u8766",
  "\u8681": "\u87FB",
  "\u8682": "\u879E",
  "\u869D": "\u8814",
  "\u8721": "\u881F",
  "\u8854": "\u929C",
  "\u886C": "\u896F",
  "\u889C": "\u896A",
  "\u88C5": "\u88DD",
  "\u88E4": "\u8932",
  "\u89C1": "\u898B",
  "\u89C2": "\u89C0",
  "\u89C4": "\u898F",
  "\u89C6": "\u8996",
  "\u89C8": "\u89BD",
  "\u89C9": "\u89BA",
  "\u89E6": "\u89F8",
  "\u8BA1": "\u8A08",
  "\u8BA2": "\u8A02",
  "\u8BA4": "\u8A8D",
  "\u8BA9": "\u8B93",
  "\u8BB0": "\u8A18",
  "\u8BB8": "\u8A31",
  "\u8BBA": "\u8AD6",
  "\u8BBE": "\u8A2D",
  "\u8BBF": "\u8A2A",
  "\u8BC6": "\u8B58",
  "\u8BCD": "\u8A5E",
  "\u8BD5": "\u8A66",
  "\u8BD7": "\u8A69",
  "\u8BDA": "\u8AA0",
  "\u8BDD": "\u8A71",
  "\u8BDE": "\u8A95",
  "\u8BED": "\u8A9E",
  "\u8BF1": "\u8A98",
  "\u8BF4": "\u8AAA",
  "\u8BF5": "\u8AA6",
  "\u8BF7": "\u8ACB",
  "\u8BFB": "\u8B80",
  "\u8BFE": "\u8AB2",
  "\u8C03": "\u8ABF",
  "\u8C05": "\u8AD2",
  "\u8C22": "\u8B1D",
  "\u8C26": "\u8B19",
  "\u8C28": "\u8B39",
  "\u8D22": "\u8CA1",
  "\u8D23": "\u8CAC",
  "\u8D27": "\u8CA8",
  "\u8D28": "\u8CEA",
  "\u8D2D": "\u8CFC",
  "\u8D35": "\u8CB4",
  "\u8D38": "\u8CBF",
  "\u8D39": "\u8CBB",
  "\u8D44": "\u8CC7",
  "\u8D60": "\u8D08",
  "\u8DC3": "\u8E8D",
  "\u8DF5": "\u8E10",
  "\u8DF7": "\u8E7A",
  "\u8E2A": "\u8E64",
  "\u8F66": "\u8ECA",
  "\u8F68": "\u8ECC",
  "\u8F6C": "\u8F49",
  "\u8F6E": "\u8F2A",
  "\u8F6F": "\u8EDF",
  "\u8F74": "\u8EF8",
  "\u8F7B": "\u8F15",
  "\u8F7D": "\u8F09",
  "\u8F91": "\u8F2F",
  "\u8F93": "\u8F38",
  "\u8FB9": "\u908A",
  "\u8FC1": "\u9077",
  "\u8FC7": "\u904E",
  "\u8FD0": "\u904B",
  "\u8FD8": "\u9084",
  "\u8FDB": "\u9032",
  "\u8FDC": "\u9060",
  "\u8FDE": "\u9023",
  "\u8FF9": "\u8DE1",
  "\u9002": "\u9069",
  "\u9009": "\u9078",
  "\u900A": "\u905C",
  "\u9012": "\u905E",
  "\u903B": "\u908F",
  "\u9057": "\u907A",
  "\u90AE": "\u90F5",
  "\u90BB": "\u9130",
  "\u9171": "\u91AC",
  "\u91C7": "\u63A1",
  "\u91CA": "\u91CB",
  "\u91CC": "\u88E1",
  "\u9488": "\u91DD",
  "\u9493": "\u91E3",
  "\u949F": "\u937E",
  "\u94A2": "\u92FC",
  "\u94B1": "\u9322",
  "\u94C1": "\u9435",
  "\u94C5": "\u925B",
  "\u94F2": "\u93DF",
  "\u94FA": "\u92EA",
  "\u94FE": "\u93C8",
  "\u9500": "\u92B7",
  "\u9505": "\u934B",
  "\u9519": "\u932F",
  "\u9525": "\u9310",
  "\u953B": "\u935B",
  "\u955C": "\u93E1",
  "\u957F": "\u9577",
  "\u95E8": "\u9580",
  "\u95ED": "\u9589",
  "\u95EE": "\u554F",
  "\u95F4": "\u9593",
  "\u95F9": "\u9B27",
  "\u95FB": "\u805E",
  "\u9605": "\u95B1",
  "\u961F": "\u968A",
  "\u9633": "\u967D",
  "\u9636": "\u968E",
  "\u9645": "\u969B",
  "\u9646": "\u9678",
  "\u9669": "\u96AA",
  "\u9690": "\u96B1",
  "\u96BE": "\u96E3",
  "\u96FE": "\u9727",
  "\u9759": "\u975C",
  "\u9879": "\u9805",
  "\u9884": "\u9810",
  "\u9888": "\u9838",
  "\u9898": "\u984C",
  "\u989C": "\u984F",
  "\u98CE": "\u98A8",
  "\u98DE": "\u98DB",
  "\u9965": "\u98E2",
  "\u996A": "\u98EA",
  "\u996D": "\u98EF",
  "\u996E": "\u98F2",
  "\u9970": "\u98FE",
  "\u997C": "\u9905",
  "\u997F": "\u9913",
  "\u9986": "\u9928",
  "\u9988": "\u994B",
  "\u9A6C": "\u99AC",
  "\u9A8C": "\u9A57",
  "\u9AA4": "\u9A5F",
  "\u9C7C": "\u9B5A",
  "\u9CA8": "\u9BCA",
  "\u9CC4": "\u9C77",
  "\u9E1F": "\u9CE5",
  "\u9E21": "\u96DE",
  "\u9E2D": "\u9D28",
  "\u9E35": "\u9D15",
  "\u9E45": "\u9D5D",
  "\u9E49": "\u9D61",
  "\u9E66": "\u9E1A",
  "\u9E70": "\u9DF9",
  "\u9EC4": "\u9EC3",
  "\u9F99": "\u9F8D",
  "\u9F9F": "\u9F9C",
  // 英文短句章节名也会走这张表，补上字彚分组里没出现的简体字。
  "\u6CA1": "\u6C92",
  "\u95F2": "\u9592",
  "\u968F": "\u96A8",
  "\u8BC4": "\u8A55",
  "\u4EF7": "\u50F9",
  "\u8FBE": "\u9054",
  "\u529D": "\u52F8",
  "\u8BFA": "\u8AFE",
  "\u51B5": "\u6CC1",
  "\u70E6": "\u7169"
};
var PHRASE_MAP = {
  "\u4E73\u5236\u54C1": "\u4E73\u88FD\u54C1",
  "\u4F5C\u606F\u5468\u671F": "\u4F5C\u606F\u9031\u671F",
  "\u522E\u98CE\u7684": "\u98B3\u98A8\u7684",
  "\u5367\u5BA4\u5BB6\u5177": "\u81E5\u5BA4\u50A2\u4FF1",
  "\u5377\u5FC3\u83DC": "\u6372\u5FC3\u83DC",
  "\u5386\u53F2\u53E4\u8FF9": "\u6B77\u53F2\u53E4\u8E5F",
  "\u53D1\u5939": "\u9AEE\u593E",
  "\u53D1\u7B8D": "\u9AEE\u7B8D",
  "\u53F0\u706F": "\u6AAF\u71C8",
  "\u5468\u672B": "\u9031\u672B",
  "\u54C1\u5C1D": "\u54C1\u5690",
  "\u56FD\u9645\u5173\u7CFB": "\u570B\u969B\u95DC\u4FC2",
  "\u5730\u7406\u5750\u6807": "\u5730\u7406\u5EA7\u6A19",
  "\u5750\u6807\u539F\u70B9": "\u5EA7\u6A19\u539F\u9EDE",
  "\u5750\u6807\u70B9": "\u5EA7\u6A19\u9EDE",
  "\u5750\u6807\u8F74": "\u5EA7\u6A19\u8EF8",
  "\u590D\u4E60": "\u8907\u7FD2",
  "\u5934\u53D1": "\u982D\u9AEE",
  "\u5BB6\u5C45\u5BB6\u5177": "\u5BB6\u5C45\u50A2\u4FF1",
  "\u5E72\u6270\u5206\u5FC3\u4E8B\u7269": "\u5E72\u64FE\u5206\u5FC3\u4E8B\u7269",
  "\u6210\u679C\u5C55\u793A\u6C47\u62A5": "\u6210\u679C\u5C55\u793A\u5F59\u5831",
  "\u624B\u94FE": "\u624B\u934A",
  "\u653E\u677E\u8C03\u5242": "\u653E\u9B06\u8ABF\u5291",
  "\u6742\u5FD7": "\u96DC\u8A8C",
  "\u6760\u6746": "\u69D3\u687F",
  "\u6821\u56ED\u5BB6\u5177": "\u6821\u5712\u50A2\u4FF1",
  "\u6C47\u62A5": "\u5F59\u5831",
  "\u6E38\u6CF3": "\u6E38\u6CF3",
  "\u751F\u7269\u5173\u7CFB": "\u751F\u7269\u95DC\u4FC2",
  "\u79CB\u5343": "\u97A6\u97C6",
  "\u7B7E\u540D\u7559\u5FF5": "\u7C3D\u540D\u7559\u5FF5",
  "\u80E1\u841D\u535C": "\u80E1\u863F\u8514",
  "\u949F\u8868": "\u9418\u9336",
  "\u9762\u5305": "\u9EB5\u5305",
  "\u9762\u5305\u5E97": "\u9EB5\u5305\u5E97",
  "\u9879\u94FE": "\u9805\u934A",
  "\u997C\u5E72": "\u9905\u4E7E"
};
var PHRASE_KEYS = Object.keys(PHRASE_MAP).sort((a, b) => b.length - a.length);
function toTraditional(text) {
  if (!text) return text;
  let out = "";
  let i = 0;
  while (i < text.length) {
    let matched = false;
    for (const key of PHRASE_KEYS) {
      if (!text.startsWith(key, i)) continue;
      out += PHRASE_MAP[key];
      i += key.length;
      matched = true;
      break;
    }
    if (matched) continue;
    out += CHAR_MAP[text[i]] ?? text[i];
    i += 1;
  }
  return out;
}
function localizeChinese(text, locale) {
  return locale === "zh-TW" ? toTraditional(text) : text;
}

// plugins/english-vocabulary/src/groupNames.ts
var GROUP_EN = {
  "\u5BB6\u5EAD\u6210\u5458": "Family Members",
  "\u4EBA\u7269": "People",
  "\u8EAB\u4F53\u90E8\u4F4D": "Body Parts",
  "\u989C\u8272": "Colors",
  "\u6C34\u679C": "Fruits",
  "\u6570\u5B57": "Numbers",
  "\u793C\u8C8C\u7528\u8BED": "Polite Expressions",
  "\u5F62\u72B6": "Shapes",
  "\u996E\u54C1\u4E3B\u98DF": "Drinks & Staples",
  "\u519C\u573A\u52A8\u7269": "Farm Animals",
  "\u91CE\u751F\u52A8\u7269": "Wild Animals",
  "\u852C\u83DC": "Vegetables",
  "\u670D\u9970": "Clothing",
  "\u4EA4\u901A\u5DE5\u5177": "Vehicles",
  "\u5BB6\u5C45\u5BB6\u5177": "Home Furniture",
  "\u5929\u8C61\u5929\u6C14": "Weather & Phenomena",
  "\u65F6\u95F4\u65F6\u6BB5": "Time Periods",
  "\u73A9\u5177": "Toys",
  "\u6E38\u4E50\u8BBE\u65BD": "Playground Facilities",
  "\u5BB6\u5C45\u7528\u54C1": "Household Items",
  "\u6D17\u62A4\u7528\u54C1": "Toiletries",
  "\u6821\u56ED\u573A\u6240": "School Places",
  "\u6821\u56ED\u4EBA\u7269": "School People",
  "\u6587\u5177": "Stationery",
  "\u6821\u56ED\u5BB6\u5177": "School Furniture",
  "\u6559\u5177": "Teaching Aids",
  "\u81EA\u7136\u666F\u7269": "Natural Scenery",
  "\u56DB\u5B63": "Four Seasons",
  "\u6708\u4EFD": "Months",
  "\u661F\u671F": "Weekdays",
  "\u52A8\u4F5C\u52A8\u8BCD": "Action Verbs",
  "\u65B9\u4F4D\u4ECB\u8BCD": "Position Prepositions",
  "\u60C5\u7EEA\u5F62\u5BB9\u8BCD": "Emotion Adjectives",
  "\u804C\u4E1A": "Jobs",
  "\u8282\u65E5\u573A\u666F": "Festival Scenes",
  "\u751F\u6D3B\u573A\u6240": "Living Places",
  "\u573A\u6240": "Place",
  "\u6559\u5BA4\u7269\u54C1": "Classroom Items",
  "\u996E\u54C1": "Beverages",
  "\u98DF\u7269": "Food",
  "\u52A8\u7269": "Animals",
  "\u5BB6\u5C45\u7269\u54C1": "Home Items",
  "\u5F62\u5BB9\u8BCD": "Adjective",
  "\u4ECB\u8BCD": "Preposition",
  "\u5929\u8C61": "Heavenly Phenomena",
  "\u65F6\u95F4": "Time",
  "\u7269\u54C1": "Object",
  "\u5E94\u7B54\u8BCD": "Response Words",
  "\u7CFB\u52A8\u8BCD": "Linking Verb",
  "\u52A8\u8BCD": "Verb",
  "\u540D\u8BCD": "Noun",
  "\u96C6\u5408\u540D\u8BCD": "Collective Noun",
  "\u623F\u95F4\u90E8\u4EF6": "Room Parts",
  "\u7535\u5668": "Electrical Appliance",
  "\u65E5\u7528\u54C1": "Daily Necessities",
  "\u8FD0\u52A8\u5668\u6750": "Sports Equipment",
  "\u4E2A\u4EBA\u63CF\u8FF0": "Personal Description",
  "\u6536\u85CF\u54C1": "Collectible",
  "\u65E5\u5E38\u6D3B\u52A8": "Daily Activities",
  "\u690D\u7269\u90E8\u4F4D": "Plant Parts",
  "\u6606\u866B": "Insect",
  "\u9E1F\u7C7B": "Bird",
  "\u6C34\u751F\u52A8\u7269": "Aquatic Animal",
  "\u9646\u751F\u5C0F\u52A8\u7269": "Land Small Animal",
  "\u575A\u679C": "Nut",
  "\u679C\u852C": "Fruits & Vegetables",
  "\u8089\u7C7B": "Meat",
  "\u6C34\u4EA7\u98DF\u6750": "Seafood Ingredients",
  "\u4E73\u5236\u54C1": "Dairy Products",
  "\u751C\u5473\u8C03\u6599": "Sweet Seasonings",
  "\u8C03\u5473\u54C1": "Condiments",
  "\u53A8\u623F\u7528\u54C1": "Kitchen Utensils",
  "\u53A8\u623F\u7535\u5668": "Kitchen Appliances",
  "\u5367\u5BA4\u5BB6\u5177": "Bedroom Furniture",
  "\u5367\u5BA4\u7528\u54C1": "Bedroom Supplies",
  "\u5BB6\u5C45\u8F6F\u88C5": "Home Soft Decoration",
  "\u914D\u9970": "Accessories",
  "\u7BB1\u5305": "Bags & Luggage",
  "\u9053\u8DEF\u8BBE\u65BD": "Road Facilities",
  "\u516C\u5171\u573A\u6240": "Public Places",
  "\u5546\u94FA": "Shops & Stores",
  "\u7F8E\u672F\u5DE5\u5177": "Art Tools",
  "\u6570\u5B66\u5DE5\u5177": "Math Tools",
  "\u4E66\u672C": "Books",
  "\u8BFB\u7269": "Reading Materials",
  "\u6821\u56ED\u8BBE\u65BD": "School Facilities",
  "\u4F53\u80B2\u5668\u6750": "Sports Gear",
  "\u4F53\u80B2\u914D\u9970": "Sports Accessories",
  "\u73ED\u7EA7\u89D2\u8272": "Class Roles",
  "\u526F\u8BCD": "Adverb",
  "\u65B9\u4F4D\u526F\u8BCD": "Adverb of Place",
  "\u8FDE\u63A5\u526F\u8BCD": "Conjunctive Adverb",
  "\u81EA\u7136\u73AF\u4FDD": "Nature & Environment",
  "\u5B66\u79D1": "School Subjects",
  "\u5730\u7406\u540D\u8BCD": "Geography Terms",
  "\u4EBA\u6587\u5386\u53F2": "Humanities & History",
  "\u793E\u4F1A\u89D2\u8272": "Social Roles",
  "\u6570\u5B66\u672F\u8BED": "Math Terms",
  "\u4E92\u8054\u7F51\u64CD\u4F5C": "Internet Operations",
  "\u65E5\u5E38\u89C4\u5212": "Daily Planning",
  "\u751F\u6D3B\u7406\u5FF5": "Life Principles",
  "\u54C1\u8D28\u52A8\u8BCD": "Character Verbs",
  "\u54C1\u8D28\u5F62\u5BB9\u8BCD": "Character Adjectives",
  "\u5929\u6587": "Astronomy",
  "\u5929\u6587\u5DE5\u5177": "Astronomy Tools",
  "\u5929\u6587\u7269\u7406": "Astrophysics",
  "\u822A\u5929": "Spaceflight",
  "\u822A\u5929\u88C5\u5907": "Space Equipment",
  "\u822A\u5929\u52A8\u4F5C": "Space Actions",
  "\u901A\u7528\u79D1\u5B66": "General Science",
  "\u7269\u6001": "States of Matter",
  "\u7269\u6001\u53D8\u5316": "Changes of State",
  "\u7269\u7406\u53D8\u5316": "Physical Changes",
  "\u79D1\u5B66\u64CD\u4F5C": "Science Operations",
  "\u79D1\u5B66\u573A\u6240": "Science Places",
  "\u5B9E\u9A8C\u5668\u6750": "Lab Equipment",
  "\u5B9E\u9A8C\u64CD\u4F5C": "Lab Procedures",
  "\u79D1\u5B66\u540D\u8BCD": "Science Terms",
  "\u690D\u7269\u7EC6\u5206": "Plant Types",
  "\u751F\u7269\u7EC6\u5206": "Organism Types",
  "\u751F\u7269\u94FE": "Food Chain",
  "\u751F\u6001": "Ecology",
  "\u751F\u7269\u5206\u7C7B": "Biological Classification",
  "\u751F\u7269\u57FA\u7840": "Basics of Biology",
  "\u8282\u5E86\u793C\u4EEA": "Festival Etiquette",
  "\u4F20\u7EDF\u8282\u65E5": "Traditional Festivals",
  "\u519C\u4E8B\u5B63\u8282": "Farming Seasons",
  "\u519C\u4E8B\u52A8\u4F5C": "Farming Actions",
  "\u519C\u4E8B\u7269\u8D44": "Farming Supplies",
  "\u52A8\u7269\u5206\u7C7B": "Animal Classification",
  "\u52A8\u7269\u98DF\u6027": "Animal Diets",
  "\u52A8\u7269\u884C\u4E3A": "Animal Behavior",
  "\u751F\u7269\u4E60\u6027": "Living Habits",
  "\u7ECF\u6D4E\u5E38\u8BC6": "Economics Basics",
  "\u8D2D\u7269\u5E38\u8BC6": "Shopping Basics",
  "\u7406\u8D22\u52A8\u4F5C": "Money Actions",
  "\u5546\u8D38\u573A\u6240": "Trade Places",
  "\u5546\u8D38\u6A21\u5F0F": "Trade Models",
  "\u5546\u54C1\u5C5E\u6027": "Product Attributes",
  "\u7269\u6D41\u670D\u52A1": "Logistics Services",
  "\u7269\u6D41\u4EBA\u5458": "Logistics Workers",
  "\u7269\u6D41\u7269\u4EF6": "Logistics Items",
  "\u690D\u7269\u751F\u957F": "Plant Growth",
  "\u751F\u7269\u77E5\u8BC6": "Biology Knowledge",
  "\u6C14\u4F53\u7269\u8D28": "Gases",
  "\u5730\u7406\u5929\u6587": "Geography & Astronomy",
  "\u5929\u6587\u5730\u8C8C": "Astronomy & Landforms",
  "\u5929\u6587\u661F\u4F53": "Celestial Bodies",
  "\u5929\u6587\u73B0\u8C61": "Astronomical Phenomena",
  "\u5929\u6587\u5730\u7406\u73B0\u8C61": "Astro-Geographical Phenomena",
  "\u73AF\u4FDD\u5F62\u5BB9\u8BCD": "Environmental Adjectives",
  "\u6821\u56ED\u751F\u6D3B": "School Life",
  "\u5347\u5B66": "School Progression",
  "\u5B66\u4E60\u52A8\u4F5C": "Learning Actions",
  "\u601D\u7EF4\u52A8\u8BCD": "Thinking Verbs",
  "\u89C4\u5212\u52A8\u8BCD": "Planning Verbs",
  "\u903B\u8F91\u5F62\u5BB9\u8BCD": "Logic Adjectives",
  "\u601D\u7EF4\u5F62\u5BB9\u8BCD": "Thinking Adjectives",
  "\u5B66\u4E60\u5F62\u5BB9\u8BCD": "Learning Adjectives",
  "\u901A\u7528\u5F62\u5BB9\u8BCD": "General Adjectives",
  "\u6587\u79D1\u672F\u8BED": "Humanities Terms",
  "\u6587\u5B66\u4F53\u88C1": "Literary Genres",
  "\u6587\u5B66\u8981\u7D20": "Literary Elements",
  "\u5199\u4F5C\u672F\u8BED": "Writing Terms",
  "\u6570\u5B66\u5206\u652F": "Branches of Math",
  "\u7ACB\u4F53\u56FE\u5F62": "Solid Shapes",
  "\u5E73\u9762\u56FE\u5F62": "Plane Shapes",
  "\u51E0\u4F55\u672F\u8BED": "Geometry Terms",
  "\u7EDF\u8BA1\u56FE\u8868": "Statistical Charts",
  "\u7269\u7406\u91CF": "Physical Quantities",
  "\u529B\u5B66\u540D\u8BCD": "Mechanics Terms",
  "\u7B80\u5355\u673A\u68B0": "Simple Machines",
  "\u7535\u78C1\u5B66": "Electromagnetism",
  "\u7535\u5B66\u5143\u4EF6": "Electrical Components",
  "\u7535\u5B66\u5206\u7C7B": "Electrical Categories",
  "\u65B0\u80FD\u6E90\u8BBE\u5907": "New Energy Devices",
  "\u65B0\u80FD\u6E90": "New Energy",
  "\u80FD\u6E90\u5F62\u5BB9\u8BCD": "Energy Adjectives",
  "\u751F\u6001\u5C42\u7EA7": "Ecological Levels",
  "\u751F\u6001\u7ED3\u6784": "Ecological Structure",
  "\u751F\u6001\u89D2\u8272": "Ecological Roles",
  "\u751F\u7269\u5173\u7CFB": "Biological Relationships",
  "\u751F\u7269\u53D1\u80B2": "Biological Development",
  "\u751F\u7269\u53D1\u80B2\u9636\u6BB5": "Development Stages",
  "\u9057\u4F20\u5B66": "Genetics",
  "\u751F\u7269\u6F14\u5316": "Evolution",
  "\u53E4\u751F\u7269": "Prehistoric Life",
  "\u5730\u7406\u5730\u8D28": "Geology",
  "\u5730\u8D28\u707E\u5BB3": "Geological Disasters",
  "\u5730\u7406\u5206\u652F": "Geography Branches",
  "\u6C14\u8C61\u7CFB\u7EDF": "Weather Systems",
  "\u6C14\u8C61\u672F\u8BED": "Weather Terms",
  "\u4EBA\u6587\u5730\u7406": "Human Geography",
  "\u4EBA\u6587\u793E\u4F1A": "Human Society",
  "\u56FD\u9645\u5173\u7CFB": "International Relations",
  "\u804C\u4E1A\u89D2\u8272": "Job Roles",
  "\u5386\u53F2\u804C\u4E1A": "Historical Jobs",
  "\u5386\u53F2\u8003\u53E4": "History & Archaeology",
  "\u5386\u53F2\u53E4\u8FF9": "Historic Sites",
  "\u4F20\u7EDF\u6587\u5316": "Traditional Culture",
  "\u4F20\u7EDF\u624B\u5DE5\u827A": "Traditional Crafts",
  "\u4F20\u7EDF\u620F\u66F2": "Traditional Opera",
  "\u54C1\u5FB7\u4FEE\u517B": "Moral Character",
  "\u5FC3\u7406\u7D20\u8D28": "Psychological Qualities",
  "\u6210\u957F\u89C4\u5212": "Growth Planning",
  "\u793E\u4F1A\u5B9E\u8DF5": "Social Practice",
  "\u793E\u4F1A\u5B9E\u8DF5\u65B9\u6CD5": "Social Practice Methods",
  "\u8BFE\u5802\u5C55\u793A": "Class Presentations",
  "\u529E\u516C\u5DE5\u5177": "Office Tools",
  "\u529E\u516C\u8BBE\u8BA1": "Office Design",
  "\u7535\u8111\u64CD\u4F5C": "Computer Operations",
  "\u7F51\u7EDC\u5B89\u5168": "Cybersecurity",
  "\u7F51\u7EDC\u98CE\u9669": "Online Risks",
  "\u7F51\u7EDC\u7D20\u517B": "Digital Literacy",
  "\u6CD5\u5F8B\u5E38\u8BC6": "Legal Basics",
  "\u6CD5\u6CBB\u5E38\u8BC6": "Rule of Law Basics",
  "\u6821\u89C4\u6821\u7EAA": "School Rules",
  "\u793E\u4F1A\u516C\u5FB7": "Public Morality",
  "\u516C\u76CA\u884C\u52A8": "Charity Actions",
  "\u804C\u4E1A\u8BA4\u77E5": "Career Awareness",
  "\u804C\u4E1A\u4F53\u9A8C": "Career Experience",
  "\u804C\u573A\u8BA4\u77E5": "Workplace Awareness",
  "\u804C\u573A\u7D20\u517B": "Workplace Skills",
  "\u793E\u4EA4\u80FD\u529B": "Social Skills",
  "\u5B66\u4E60\u6C9F\u901A": "Learning Communication",
  "\u65F6\u95F4\u7BA1\u7406": "Time Management",
  "\u5B66\u4E60\u72B6\u6001": "Learning State",
  "\u5B66\u4E60\u6307\u6807": "Learning Metrics",
  "\u5B66\u4E60\u5DE5\u5177": "Learning Tools",
  "\u6821\u56ED\u65F6\u95F4": "School Time",
  "\u6821\u56ED\u6D3B\u52A8": "School Activities",
  "\u6BD5\u4E1A\u7EAA\u5FF5": "Graduation Memories",
  "\u6BD5\u4E1A\u60C5\u7EEA": "Graduation Feelings",
  "\u6210\u957F\u611F\u609F": "Growth Reflections",
  "\u793E\u4EA4\u65B9\u5F0F": "Social Interaction",
  "\u5347\u5B66\u51C6\u5907": "Transition Preparation",
  "\u5347\u5B66\u8BA4\u77E5": "Transition Awareness",
  "\u7D20\u517B\u80FD\u529B": "Core Competencies",
  "\u5FC3\u7406\u8C03\u8282": "Emotional Regulation",
  "\u8EAB\u5FC3\u6210\u957F": "Physical & Mental Growth",
  "\u8EAB\u5FC3\u5065\u5EB7": "Physical & Mental Health",
  "\u4F5C\u606F\u7BA1\u7406": "Routine Management",
  "\u72EC\u7ACB\u6210\u957F": "Independent Growth",
  "\u751F\u6D3B\u6280\u80FD": "Life Skills",
  "\u7406\u8D22\u80FD\u529B": "Money Skills",
  "\u5B66\u4E60\u65B9\u6CD5": "Study Methods",
  "\u5907\u8003\u6280\u5DE7": "Exam Prep Tips",
  "\u7B54\u9898\u89C4\u8303": "Answering Rules",
  "\u7D20\u517B\u63D0\u5347": "Competency Growth",
  "\u6210\u957F\u5FD7\u5411": "Growth Aspirations",
  "\u6BD5\u4E1A\u5BC4\u8BED": "Graduation Messages",
  "\u6821\u56ED\u901A\u7528": "General School Words",
  "\u5B66\u4E60\u7528\u54C1": "School Supplies",
  "\u6559\u5B66\u76F8\u5173": "Teaching Related",
  "\u5B9E\u9A8C\u7528\u54C1": "Lab Supplies",
  "\u5316\u5B66\u57FA\u7840": "Chemistry Basics",
  "\u7269\u6001\u5206\u7C7B": "Matter States",
  "\u7269\u7406\u73B0\u8C61": "Physical Phenomena",
  "\u7269\u6001\u53D8\u5316\u52A8\u8BCD": "State Change Verbs",
  "\u5FAE\u89C2\u7C92\u5B50": "Microscopic Particles",
  "\u7269\u8D28\u5206\u7C7B": "Matter Classification",
  "\u5316\u5B66\u540D\u8BCD": "Chemistry Terms",
  "\u6EB6\u6DB2\u7EC4\u6210": "Solution Composition",
  "\u5316\u5B66\u52A8\u4F5C": "Chemistry Actions",
  "\u5206\u79BB\u64CD\u4F5C": "Separation Techniques",
  "\u5B9E\u9A8C\u4EA7\u7269": "Experiment Products",
  "\u5B9E\u9A8C\u5668\u76BF": "Lab Glassware",
  "\u8BA1\u91CF\u5668\u76BF": "Measuring Vessels",
  "\u8BA1\u91CF\u5DE5\u5177": "Measuring Tools",
  "\u529B\u5B66\u57FA\u7840": "Mechanics Basics",
  "\u529B\u5B66\u5206\u7C7B": "Mechanics Branches",
  "\u8FD0\u52A8\u5B66": "Kinematics",
  "\u8FD0\u52A8\u72B6\u6001": "Motion States",
  "\u7EC6\u80DE\u7ED3\u6784": "Cell Structure",
  "\u7EC6\u80DE\u5668": "Organelles",
  "\u751F\u7406\u4F5C\u7528": "Physiological Functions",
  "\u751F\u7269\u5C42\u7EA7": "Biological Levels",
  "\u751F\u7406\u52A8\u8BCD": "Physiological Verbs",
  "\u5065\u5EB7\u5E38\u8BC6": "Health Basics",
  "\u5FAE\u751F\u7269": "Microorganisms",
  "\u751F\u6001\u77E5\u8BC6": "Ecology Knowledge",
  "\u5730\u7406\u5750\u6807": "Geographic Coordinates",
  "\u5730\u7406\u5206\u754C\u7EBF": "Geographic Boundaries",
  "\u5730\u7406\u5206\u533A": "Geographic Regions",
  "\u5730\u5F62\u7C7B\u578B": "Landform Types",
  "\u6C34\u6587\u5730\u7406": "Hydrography",
  "\u6C14\u8C61\u5730\u7406": "Climatology",
  "\u6C14\u8C61\u8981\u7D20": "Weather Elements",
  "\u5B66\u4E60\u6B65\u9AA4": "Learning Steps",
  "\u5B66\u4E60\u4E60\u60EF": "Study Habits",
  "\u8BED\u6587\u79EF\u7D2F": "Language Accumulation",
  "\u8BED\u6587\u6587\u4F53": "Chinese Writing Genres",
  "\u5199\u4F5C\u6280\u5DE7": "Writing Skills",
  "\u82F1\u8BED\u8BED\u6CD5": "English Grammar",
  "\u82F1\u8BED\u57FA\u7840": "English Basics",
  "\u9605\u8BFB\u6280\u5DE7": "Reading Skills",
  "\u6570\u5B66\u4EE3\u6570": "Algebra",
  "\u4EE3\u6570\u5F0F": "Algebraic Expressions",
  "\u4EE3\u6570\u5F0F\u8FD0\u7B97": "Expression Operations",
  "\u65B9\u7A0B": "Equations",
  "\u5E73\u9762\u51E0\u4F55": "Plane Geometry",
  "\u51E0\u4F55\u56FE\u5F62": "Geometric Figures",
  "\u51E0\u4F55\u4F5C\u56FE": "Geometric Construction",
  "\u51E0\u4F55\u4F4D\u7F6E": "Geometric Positions",
  "\u4E09\u89D2\u5F62": "Triangles",
  "\u4E09\u89D2\u5F62\u5206\u7C7B": "Triangle Types",
  "\u51E0\u4F55\u5224\u5B9A": "Geometric Criteria",
  "\u56FE\u5F62\u53D8\u6362": "Shape Transformations",
  "\u7EDF\u8BA1\u5E94\u7528": "Statistics Applications",
  "\u7EDF\u8BA1\u65B9\u6CD5": "Statistical Methods",
  "\u7EDF\u8BA1\u6982\u5FF5": "Statistics Concepts",
  "\u7EDF\u8BA1\u91CF": "Statistical Measures",
  "\u73ED\u7EA7\u7BA1\u7406": "Class Management",
  "\u5C0F\u7EC4\u5206\u5DE5": "Group Roles",
  "\u5B66\u4E60\u6A21\u5F0F": "Learning Modes",
  "\u4EBA\u9645\u4EA4\u5F80": "Interpersonal Relations",
  "\u4E2A\u4EBA\u6210\u957F": "Personal Growth",
  "\u5B66\u4E60\u80FD\u529B": "Learning Ability",
  "\u5B66\u4E60\u89C4\u5212": "Study Planning",
  "\u7EFC\u5408\u7D20\u517B": "Overall Competency",
  "\u4F53\u80B2\u5065\u5EB7": "Physical Education & Health",
  "\u996E\u98DF\u5065\u5EB7": "Healthy Eating",
  "\u5FC3\u7406\u758F\u5BFC": "Emotional Support",
  "\u54C1\u5FB7\u6CD5\u6CBB": "Ethics & Law",
  "\u793E\u4F1A\u8D23\u4EFB": "Social Responsibility",
  "\u73AF\u4FDD\u884C\u52A8": "Environmental Action",
  "\u73AF\u4FDD\u7406\u5FF5": "Environmental Ideas",
  "\u72EC\u7ACB\u80FD\u529B": "Independence",
  "\u7406\u8D22\u542F\u8499": "Money Basics",
  "\u5347\u5B66\u8FC7\u6E21": "School Transition"
};
function localizeGroup(group, locale) {
  if (!group) return "";
  if (locale === "en") return GROUP_EN[group] ?? group;
  return localizeChinese(group, locale);
}

// plugins/english-review/src/EnglishReviewPage.tsx
var COURSES = {
  words: "EnglishWord",
  shorts: "EnglishShorts"
};
var TABS = ["words", "shorts"];
var LOOKUP = {
  words: { course: COURSES.words, subDir: "" },
  shorts: { course: COURSES.shorts, subDir: "content/" }
};
var PER_ROUND = 10;
var chipBase = {
  padding: "6px 14px",
  borderRadius: 999,
  border: "1px solid #e0e0e0",
  background: "#fff",
  color: "#555",
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "inherit"
};
var buttonBase = {
  padding: "6px 12px",
  borderRadius: 8,
  border: "1px solid #d9d9d9",
  background: "#fff",
  color: "#333",
  fontSize: 13,
  cursor: "pointer",
  fontFamily: "inherit"
};
var primaryButton = {
  ...buttonBase,
  background: "#ff4d4f",
  border: "1px solid #ff4d4f",
  color: "#fff"
};
function toWords(map) {
  const result = [];
  const allowed = new Set(Object.values(COURSES));
  Object.entries(map).forEach(([key, entry]) => {
    const course = entry.course || COURSES.words;
    if (entry.status !== "mastered" || !allowed.has(course)) return;
    const [group = "", fromKey = ""] = key.split("|");
    const en = entry.en || fromKey;
    if (!en) return;
    result.push({
      key,
      en,
      zh: entry.zh || "",
      group: group === "__ungrouped__" ? "" : group,
      chapter: entry.chapter || "",
      course
    });
  });
  return result;
}
async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}
function pickQuestions(pool, previousKeys) {
  if (pool.length <= PER_ROUND) return shuffle(pool);
  const previous = new Set(previousKeys);
  let picked = shuffle(pool).slice(0, PER_ROUND);
  for (let i = 0; i < 5 && picked.every((word) => previous.has(word.key)); i += 1) {
    picked = shuffle(pool).slice(0, PER_ROUND);
  }
  return picked;
}
function normalizeAnswer(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}
function EnglishReviewPage({ progressApi, contentApi, t, locale }) {
  const [tab, setTab] = useState("words");
  const [selectedGroups, setSelectedGroups] = useState({
    words: [],
    shorts: []
  });
  const [shortsGroupNames, setShortsGroupNames] = useState({});
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [lookupDone, setLookupDone] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [graded, setGraded] = useState(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const inputRefs = useRef([]);
  const lookupStarted = useRef(false);
  const needsLookup = useRef({});
  useEffect(() => {
    let cancelled = false;
    void progressApi.readProgress().then((map) => {
      if (cancelled) return;
      const list = toWords(map);
      TABS.forEach((key) => {
        needsLookup.current[key] = list.some(
          (word) => word.course === COURSES[key] && !word.zh
        );
      });
      setWords(list);
      setLoading(false);
    }).catch(() => {
      if (cancelled) return;
      setLoadFailed(true);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [progressApi]);
  useEffect(() => {
    if (loading || lookupStarted.current) return;
    lookupStarted.current = true;
    setLookupDone(true);
    const pending = TABS.filter((key) => needsLookup.current[key]);
    if (!pending.length) return;
    let cancelled = false;
    void (async () => {
      const zhByCourse = /* @__PURE__ */ new Map();
      await Promise.all(
        pending.map(async (key) => {
          const { course, subDir } = LOOKUP[key];
          try {
            const index = await fetchJson(contentApi.assetUrl(course, "data.json"));
            const zhByEn = /* @__PURE__ */ new Map();
            await Promise.all(
              (index?.chapters ?? []).map(async (chapter) => {
                if (!chapter.contentLink) return;
                try {
                  const items = await fetchJson(
                    contentApi.assetUrl(course, `${subDir}${chapter.contentLink}`)
                  );
                  (Array.isArray(items) ? items : []).forEach((item) => {
                    if (item?.en && item?.name) zhByEn.set(item.en, item.name);
                  });
                } catch {
                }
              })
            );
            zhByCourse.set(course, zhByEn);
          } catch {
          }
        })
      );
      if (!cancelled && zhByCourse.size > 0) {
        setWords(
          (previous) => previous.map(
            (word) => word.zh ? word : { ...word, zh: zhByCourse.get(word.course)?.get(word.en) ?? "" }
          )
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [contentApi, loading]);
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const index = await fetchJson(contentApi.assetUrl(COURSES.shorts, "data.json"));
        const names = {};
        (index?.chapters ?? []).forEach((chapter) => {
          const link = (chapter.contentLink ?? "").replace(/^content\//i, "");
          const stem = link.replace(/\.json$/i, "");
          if (stem) names[stem] = { name: chapter.name || stem, en: chapter.en || stem };
        });
        if (!cancelled) setShortsGroupNames(names);
      } catch {
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [contentApi]);
  const counts = useMemo(() => {
    const result = { words: 0, shorts: 0 };
    words.forEach((word) => {
      if (!word.zh) return;
      const key = TABS.find((item) => COURSES[item] === word.course);
      if (key) result[key] += 1;
    });
    return result;
  }, [words]);
  const categoryLabel = (group, key) => {
    if (!group) return "";
    if (key === "words") return localizeGroup(group, locale);
    const names = shortsGroupNames[group];
    if (!names) return group;
    return locale === "en" ? names.en : localizeChinese(names.name, locale);
  };
  const tabWords = useMemo(
    () => words.filter((word) => word.course === COURSES[tab] && word.zh),
    [words, tab]
  );
  const categories = useMemo(() => {
    const countsByGroup = /* @__PURE__ */ new Map();
    tabWords.forEach((word) => {
      const group = word.group || "";
      countsByGroup.set(group, (countsByGroup.get(group) ?? 0) + 1);
    });
    return Array.from(countsByGroup, ([group, count]) => ({
      group,
      count,
      label: group ? categoryLabel(group, tab) : t("review.ungrouped")
    })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [tabWords, tab, locale, shortsGroupNames, t]);
  const selected = selectedGroups[tab];
  const pool = useMemo(
    () => selected.length ? tabWords.filter((word) => selected.includes(word.group || "")) : tabWords,
    [tabWords, selected]
  );
  useEffect(() => {
    if (loading || !lookupDone || questions.length || !pool.length) return;
    setQuestions(pickQuestions(pool, []));
  }, [loading, lookupDone, questions.length, pool]);
  const resetRound = () => {
    setQuestions([]);
    setAnswers({});
    setGraded(null);
    setScore(0);
    setRound(1);
  };
  const switchTab = (next) => {
    if (next === tab) return;
    setTab(next);
    resetRound();
  };
  const toggleGroup = (group) => {
    setSelectedGroups((previous) => {
      const current = previous[tab];
      return {
        ...previous,
        [tab]: current.includes(group) ? current.filter((item) => item !== group) : [...current, group]
      };
    });
    resetRound();
  };
  const clearGroups = () => {
    setSelectedGroups((previous) => ({ ...previous, [tab]: [] }));
    resetRound();
  };
  const startNewRound = useCallback(() => {
    const picked = pickQuestions(pool, questions.map((word) => word.key));
    setQuestions(picked);
    setAnswers({});
    setGraded(null);
    setScore(0);
    setRound((value) => value + 1);
  }, [pool, questions]);
  useEffect(() => {
    if (questions.length && !graded) inputRefs.current[0]?.focus();
  }, [questions, graded]);
  const handleSubmit = () => {
    if (graded || !questions.length) return;
    const result = {};
    let correct = 0;
    questions.forEach((word) => {
      const ok = normalizeAnswer(answers[word.key] ?? "") === normalizeAnswer(word.en);
      result[word.key] = ok;
      if (ok) correct += 1;
    });
    setGraded(result);
    setScore(correct);
  };
  if (loadFailed) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#cf1322", fontSize: 14 } }, t("review.loadFailed"));
  }
  if (loading) {
    return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#888", fontSize: 14 } }, t("review.loading"));
  }
  const percent = questions.length ? Math.round(score / questions.length * 100) : 0;
  const placeholder = t(tab === "words" ? "review.input.words" : "review.input.shorts");
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { maxWidth: 1080, margin: "0 auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 } }, TABS.map((key) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "button",
    {
      key,
      type: "button",
      onClick: () => switchTab(key),
      style: tab === key ? { ...chipBase, background: "#ff4d4f", border: "1px solid #ff4d4f", color: "#fff" } : chipBase
    },
    t(`review.tab.${key}`),
    " (",
    counts[key],
    ")"
  ))), categories.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        flexWrap: "wrap",
        marginBottom: 12
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#666" } }, t("review.categoryLabel")),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: clearGroups,
        style: !selected.length ? { ...chipBase, background: "#ff4d4f", border: "1px solid #ff4d4f", color: "#fff" } : chipBase
      },
      t("review.allCategories"),
      " (",
      counts[tab],
      ")"
    ),
    categories.map((category) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        key: category.group,
        type: "button",
        onClick: () => toggleGroup(category.group),
        style: selected.includes(category.group) ? { ...chipBase, background: "#ff4d4f", border: "1px solid #ff4d4f", color: "#fff" } : chipBase
      },
      category.label,
      " (",
      category.count,
      ")"
    ))
  ) : null, !pool.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 15, marginBottom: 6 } }, selected.length ? t(tab === "words" ? "review.noMatch.words" : "review.noMatch.shorts") : t(tab === "words" ? "review.empty.words" : "review.empty.shorts")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 13, marginBottom: selected.length ? 10 : 0 } }, selected.length ? "" : t(tab === "words" ? "review.emptyHint.words" : "review.emptyHint.shorts")), selected.length ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: clearGroups, style: buttonBase }, t("review.clearFilter")) : null) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        position: "sticky",
        top: 0,
        zIndex: 5,
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexWrap: "wrap",
        padding: "10px 14px",
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: 10,
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        marginBottom: 10
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#666" } }, t(tab === "words" ? "review.count.words" : "review.count.shorts"), " ", pool.length, " \xB7", " ", t("review.round"), " ", round, " \xB7 ", questions.length, " ", t("review.questionCount")),
    graded ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "span",
      {
        style: {
          fontSize: 15,
          fontWeight: 700,
          color: percent === 100 ? "#389e0d" : "#ff4d4f"
        }
      },
      t("review.score"),
      " ",
      score,
      " / ",
      questions.length,
      " (",
      percent,
      "%)"
    ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 12, color: "#999" } }, percent === 100 ? t("review.allCorrect") : t("review.resultHint")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: startNewRound,
        style: { ...primaryButton, marginLeft: "auto" }
      },
      t("review.nextRound")
    )) : /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick: startNewRound, style: buttonBase }, t("review.newRound")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "button",
      {
        type: "button",
        onClick: handleSubmit,
        disabled: !questions.length,
        style: { ...primaryButton, marginLeft: "auto" }
      },
      t("review.submit")
    ))
  ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { color: "#999", fontSize: 12, marginBottom: 14 } }, t("review.hint")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: 10
      }
    },
    questions.map((word, index) => {
      const correct = graded ? graded[word.key] : void 0;
      const wrong = correct === false;
      const value = answers[word.key] ?? "";
      return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "div",
        {
          key: word.key,
          style: {
            padding: "12px 14px",
            background: wrong ? "#fff1f0" : correct ? "#f6ffed" : "#fff",
            border: wrong ? "2px solid #ff4d4f" : correct ? "1px solid #b7eb8f" : "1px solid #eee",
            borderRadius: 10,
            boxShadow: wrong ? "0 0 0 3px rgba(255,77,79,0.12)" : "0 1px 3px rgba(0,0,0,0.05)"
          }
        },
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "span",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 22,
              height: 22,
              borderRadius: 999,
              background: "#f7f8fa",
              color: "#888",
              fontSize: 12,
              flexShrink: 0
            }
          },
          index + 1
        ), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 18, fontWeight: 600, color: "#222" } }, word.zh), word.group ? /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "span",
          {
            style: {
              marginLeft: "auto",
              fontSize: 11,
              color: "#aaa",
              background: "#f7f8fa",
              borderRadius: 4,
              padding: "1px 6px",
              whiteSpace: "nowrap"
            }
          },
          categoryLabel(word.group, tab)
        ) : null),
        /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
          "input",
          {
            ref: (el) => {
              inputRefs.current[index] = el;
            },
            type: "text",
            value,
            disabled: !!graded,
            placeholder,
            onChange: (event) => setAnswers((previous) => ({
              ...previous,
              [word.key]: event.target.value
            })),
            onKeyDown: (event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              const next = inputRefs.current[index + 1];
              if (next) next.focus();
              else handleSubmit();
            },
            style: {
              ...buttonBase,
              flex: "1 1 160px",
              minWidth: 0,
              outline: "none",
              cursor: graded ? "default" : "text",
              border: `1px solid ${wrong ? "#ff4d4f" : correct ? "#52c41a" : "#d9d9d9"}`,
              color: wrong ? "#cf1322" : "#333"
            }
          }
        ), wrong ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#cf1322", whiteSpace: "nowrap" } }, t("review.wrong"), " \xB7 ", t("review.answerLabel"), "\uFF1A", /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { style: { color: "#389e0d", fontSize: 15 } }, word.en)) : correct ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { fontSize: 13, color: "#389e0d", whiteSpace: "nowrap" } }, "\u2713 ", t("review.correct")) : null)
      );
    })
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

// plugins/english-review/src/i18n.ts
var messages = {
  "zh-CN": {
    "review.menu.title": "\u82F1\u6587\u590D\u4E60",
    "review.menu.desc": "\u4ECE\u5DF2\u5B66\u5355\u5B57\u62BD 10 \u9898\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u63D0\u4EA4\u6253\u5206",
    "review.loading": "\u6B63\u5728\u8BFB\u53D6\u5DF2\u5B66\u5355\u5B57\u2026",
    "review.loadFailed": "\u8BFB\u53D6\u5B66\u4E60\u8FDB\u5EA6\u5931\u8D25",
    "review.tab.words": "\u5355\u5B57\u590D\u4E60",
    "review.tab.shorts": "\u77ED\u53E5\u590D\u4E60",
    "review.empty.words": "\u8FD8\u6CA1\u6709\u5DF2\u5B66\u7684\u5355\u5B57",
    "review.empty.shorts": "\u8FD8\u6CA1\u6709\u5DF2\u5B66\u7684\u77ED\u53E5",
    "review.emptyHint.words": "\u5148\u5728\u82F1\u6587\u5B57\u6C47\u91CC\u628A\u5355\u5B57\u6807\u8BB0\u4E3A\u5DF2\u5B66\uFF0C\u518D\u6765\u590D\u4E60",
    "review.emptyHint.shorts": "\u5148\u5728\u82F1\u6587\u77ED\u53E5\u91CC\u628A\u77ED\u53E5\u6807\u8BB0\u4E3A\u5DF2\u5B66\uFF0C\u518D\u6765\u590D\u4E60",
    "review.count.words": "\u5DF2\u5B66\u5355\u5B57",
    "review.count.shorts": "\u5DF2\u5B66\u77ED\u53E5",
    "review.round": "\u7B2C",
    "review.questionCount": "\u9898",
    "review.hint": "\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C10 \u9898\u4E00\u8D77\u586B\u5B8C\u518D\u63D0\u4EA4\uFF1B\u6309 Enter \u8DF3\u5230\u4E0B\u4E00\u9898",
    "review.newRound": "\u6362\u4E00\u7EC4",
    "review.nextRound": "\u4E0B\u4E00\u7EC4 10 \u9898",
    "review.submit": "\u63D0\u4EA4\u6279\u6539",
    "review.input.words": "\u8F93\u5165\u82F1\u6587\u5355\u5B57",
    "review.input.shorts": "\u8F93\u5165\u82F1\u6587\u77ED\u53E5",
    "review.score": "\u5F97\u5206",
    "review.correct": "\u7B54\u5BF9",
    "review.wrong": "\u7B54\u9519",
    "review.answerLabel": "\u6B63\u786E\u7B54\u6848",
    "review.resultHint": "\u7B54\u9519\u7684\u9898\u76EE\u5DF2\u6807\u7EA2\uFF0C\u65C1\u8FB9\u663E\u793A\u6B63\u786E\u7B54\u6848",
    "review.allCorrect": "\u5168\u90E8\u7B54\u5BF9\uFF01",
    "review.notAnswered": "\u672A\u4F5C\u7B54",
    "review.categoryLabel": "\u5206\u7C7B",
    "review.allCategories": "\u5168\u90E8\u5206\u7C7B",
    "review.ungrouped": "\u672A\u5206\u7C7B",
    "review.noMatch.words": "\u6240\u9009\u5206\u7C7B\u6CA1\u6709\u53EF\u590D\u4E60\u7684\u5355\u5B57",
    "review.noMatch.shorts": "\u6240\u9009\u5206\u7C7B\u6CA1\u6709\u53EF\u590D\u4E60\u7684\u77ED\u53E5",
    "review.clearFilter": "\u6E05\u9664\u7B5B\u9009"
  },
  "zh-TW": {
    "review.menu.title": "\u82F1\u6587\u8907\u7FD2",
    "review.menu.desc": "\u5F9E\u5DF2\u5B78\u55AE\u5B57\u62BD 10 \u984C\uFF0C\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C\u4E00\u6B21\u63D0\u4EA4\u6279\u6539\u6253\u5206",
    "review.loading": "\u6B63\u5728\u8B80\u53D6\u5DF2\u5B78\u55AE\u5B57\u2026",
    "review.loadFailed": "\u8B80\u53D6\u5B78\u7FD2\u9032\u5EA6\u5931\u6557",
    "review.tab.words": "\u55AE\u5B57\u8907\u7FD2",
    "review.tab.shorts": "\u77ED\u53E5\u8907\u7FD2",
    "review.empty.words": "\u9084\u6C92\u6709\u5DF2\u5B78\u7684\u55AE\u5B57",
    "review.empty.shorts": "\u9084\u6C92\u6709\u5DF2\u5B78\u7684\u77ED\u53E5",
    "review.emptyHint.words": "\u5148\u5728\u82F1\u6587\u5B57\u5F59\u88E1\u628A\u55AE\u5B57\u6A19\u8A18\u70BA\u5DF2\u5B78\uFF0C\u518D\u4F86\u8907\u7FD2",
    "review.emptyHint.shorts": "\u5148\u5728\u82F1\u6587\u77ED\u53E5\u88E1\u628A\u77ED\u53E5\u6A19\u8A18\u70BA\u5DF2\u5B78\uFF0C\u518D\u4F86\u8907\u7FD2",
    "review.count.words": "\u5DF2\u5B78\u55AE\u5B57",
    "review.count.shorts": "\u5DF2\u5B78\u77ED\u53E5",
    "review.round": "\u7B2C",
    "review.questionCount": "\u984C",
    "review.hint": "\u770B\u4E2D\u6587\u586B\u82F1\u6587\uFF0C10 \u984C\u4E00\u8D77\u586B\u5B8C\u518D\u63D0\u4EA4\uFF1B\u6309 Enter \u8DF3\u5230\u4E0B\u4E00\u984C",
    "review.newRound": "\u63DB\u4E00\u7D44",
    "review.nextRound": "\u4E0B\u4E00\u7D44 10 \u984C",
    "review.submit": "\u63D0\u4EA4\u6279\u6539",
    "review.input.words": "\u8F38\u5165\u82F1\u6587\u55AE\u5B57",
    "review.input.shorts": "\u8F38\u5165\u82F1\u6587\u77ED\u53E5",
    "review.score": "\u5F97\u5206",
    "review.correct": "\u7B54\u5C0D",
    "review.wrong": "\u7B54\u932F",
    "review.answerLabel": "\u6B63\u78BA\u7B54\u6848",
    "review.resultHint": "\u7B54\u932F\u7684\u984C\u76EE\u5DF2\u6A19\u7D05\uFF0C\u65C1\u908A\u986F\u793A\u6B63\u78BA\u7B54\u6848",
    "review.allCorrect": "\u5168\u90E8\u7B54\u5C0D\uFF01",
    "review.notAnswered": "\u672A\u4F5C\u7B54",
    "review.categoryLabel": "\u5206\u985E",
    "review.allCategories": "\u5168\u90E8\u5206\u985E",
    "review.ungrouped": "\u672A\u5206\u985E",
    "review.noMatch.words": "\u6240\u9078\u5206\u985E\u6C92\u6709\u53EF\u8907\u7FD2\u7684\u55AE\u5B57",
    "review.noMatch.shorts": "\u6240\u9078\u5206\u985E\u6C92\u6709\u53EF\u8907\u7FD2\u7684\u77ED\u53E5",
    "review.clearFilter": "\u6E05\u9664\u7BE9\u9078"
  },
  en: {
    "review.menu.title": "English Review",
    "review.menu.desc": "Ten questions from learned words: read Chinese, type English, submit once",
    "review.loading": "Loading learned words\u2026",
    "review.loadFailed": "Could not load learning progress",
    "review.tab.words": "Word Review",
    "review.tab.shorts": "Phrase Review",
    "review.empty.words": "No learned words yet",
    "review.empty.shorts": "No learned phrases yet",
    "review.emptyHint.words": "Mark words as learned in English Vocabulary first, then come back to review",
    "review.emptyHint.shorts": "Mark phrases as learned in Everyday English Phrases first, then come back to review",
    "review.count.words": "Learned words",
    "review.count.shorts": "Learned phrases",
    "review.round": "Set",
    "review.questionCount": "questions",
    "review.hint": "Read Chinese, type English. Fill all 10 then submit; press Enter for the next question",
    "review.newRound": "New set",
    "review.nextRound": "Next 10",
    "review.submit": "Submit",
    "review.input.words": "Type the English word",
    "review.input.shorts": "Type the English phrase",
    "review.score": "Score",
    "review.correct": "Correct",
    "review.wrong": "Wrong",
    "review.answerLabel": "Answer",
    "review.resultHint": "Wrong answers are highlighted with the correct one beside them",
    "review.allCorrect": "All correct!",
    "review.notAnswered": "Not answered",
    "review.categoryLabel": "Categories",
    "review.allCategories": "All categories",
    "review.ungrouped": "Ungrouped",
    "review.noMatch.words": "No reviewable words in the selected categories",
    "review.noMatch.shorts": "No reviewable phrases in the selected categories",
    "review.clearFilter": "Clear filter"
  }
};
function createT(ctx) {
  return createPluginTranslator(ctx.locale, messages, ctx.t);
}

// plugins/english-review/src/index.tsx
var ENTRY_ID = "english-review";
var ROUTE = "/dashboard/english-review";
var cleanup;
var plugin = {
  id: ENTRY_ID,
  version: manifest_default.version,
  activate(ctx) {
    const dashboardApi = ctx.getApi("dashboard-core");
    const progressApi = ctx.getApi("progress-core");
    const contentApi = ctx.getApi("content-core");
    if (!dashboardApi) throw new Error("english-review requires the platform dashboard API");
    if (!progressApi) throw new Error("english-review requires the platform progress API");
    if (!contentApi) throw new Error("english-review requires the platform content API");
    const t = createT(ctx);
    const title = t("review.menu.title");
    dashboardApi.registerDashboard({
      id: ENTRY_ID,
      title,
      route: ROUTE,
      icon: "\u{1F4DD}",
      description: t("review.menu.desc")
    });
    ctx.registerRoute({
      path: ROUTE,
      title,
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        EnglishReviewPage,
        {
          progressApi,
          contentApi,
          t: createT(routeCtx),
          locale: routeCtx.locale
        }
      )
    });
    cleanup = () => dashboardApi.unregisterDashboard(ENTRY_ID);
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
