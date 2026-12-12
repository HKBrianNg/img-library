// plugins/web-admin-dbtest/manifest.json
var manifest_default = {
  id: "web-admin-dbtest",
  name: "DB Connection Test",
  nameI18n: {
    "zh-CN": "\u6570\u636E\u5E93\u6D4B\u8BD5",
    "zh-TW": "\u8CC7\u6599\u5EAB\u6E2C\u8A66",
    en: "DB Connection Test"
  },
  version: "1.0.0",
  entitlement: "web-admin",
  publisher: "OpenEDU Labs",
  description: "\u6570\u636E\u5E93\u6D4B\u8BD5\uFF1A\u4E00\u952E\u81EA\u68C0\u6570\u636E\u5E93\u8FDE\u63A5\uFF0C\u67E5\u770B\u72B6\u6001\u3001\u5EF6\u8FDF\u4E0E\u54CD\u5E94\u8BE6\u60C5\u3002",
  descriptionI18n: {
    "zh-CN": "\u6570\u636E\u5E93\u6D4B\u8BD5\uFF1A\u4E00\u952E\u81EA\u68C0\u6570\u636E\u5E93\u8FDE\u63A5\uFF0C\u67E5\u770B\u72B6\u6001\u3001\u5EF6\u8FDF\u4E0E\u54CD\u5E94\u8BE6\u60C5\u3002",
    "zh-TW": "\u8CC7\u6599\u5EAB\u6E2C\u8A66\uFF1A\u4E00\u9375\u81EA\u6211\u6AA2\u67E5\u8CC7\u6599\u5EAB\u9023\u7DDA\uFF0C\u67E5\u770B\u72C0\u614B\u3001\u5EF6\u9072\u8207\u56DE\u61C9\u8A73\u60C5\u3002",
    en: "Test the database connection and inspect status, latency and response details."
  },
  icon: "\u{1F3AF}",
  downloads: 600,
  rating: 4.6,
  ratingCount: 12,
  publishedAt: "2026-12-10",
  lastUpdated: "2026-12-10",
  categories: [
    "web-admin",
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

// shared/webAdmin/i18n.ts
var messages = {
  "zh-CN": {
    "webAdmin.menuTitle": "\u7F51\u9875\u7BA1\u7406",
    "webAdmin.menuDesc": "\u6570\u636E\u5E93\u8FDE\u63A5\u6D4B\u8BD5\u3001API \u65E5\u5FD7\u4E0E\u7528\u6237\u7BA1\u7406\u3002",
    "webAdmin.page.dbtest.title": "\u6570\u636E\u5E93\u6D4B\u8BD5",
    "webAdmin.page.dbtest.desc": "\u6D4B\u8BD5\u6570\u636E\u5E93\u8FDE\u63A5\u5E76\u67E5\u770B\u54CD\u5E94\u8BE6\u60C5",
    "webAdmin.page.logs.title": "API \u8BF7\u6C42\u65E5\u5FD7",
    "webAdmin.page.logs.desc": "\u67E5\u770B API \u8BF7\u6C42\u65E5\u5FD7",
    "webAdmin.page.users.title": "\u7528\u6237\u7BA1\u7406",
    "webAdmin.page.users.desc": "\u7BA1\u7406\u7CFB\u7EDF\u7528\u6237\u8D26\u6237",
    "webAdmin.dbTest.title": "\u6570\u636E\u5E93\u6D4B\u8BD5",
    "webAdmin.dbTest.test": "\u6D4B\u8BD5\u8FDE\u63A5",
    "webAdmin.dbTest.status": "\u8FDE\u63A5\u72B6\u6001",
    "webAdmin.dbTest.message": "\u8BE6\u7EC6\u4FE1\u606F",
    "webAdmin.dbTest.latency": "\u54CD\u5E94\u5EF6\u8FDF",
    "webAdmin.dbTest.fetchFailed": "\u83B7\u53D6\u6570\u636E\u5E93\u72B6\u6001\u5931\u8D25",
    "webAdmin.dbTest.networkError": "\u7F51\u7EDC\u9519\u8BEF\uFF0C\u65E0\u6CD5\u8FDE\u63A5\u6570\u636E\u5E93",
    "webAdmin.dbTest.msgSuccess": "\u6570\u636E\u5E93\u8FDE\u63A5\u6210\u529F",
    "webAdmin.dbTest.field.data": "\u6570\u636E",
    "webAdmin.dbTest.field.now": "\u5F53\u524D\u65F6\u95F4",
    "webAdmin.dbTest.ok": "\u6210\u529F",
    "webAdmin.dbTest.otherFields": "\u5176\u4ED6\u5B57\u6BB5",
    "webAdmin.dbTest.empty": "\u6682\u65E0\u6D4B\u8BD5\u7ED3\u679C\uFF0C\u70B9\u51FB\u300C\u6D4B\u8BD5\u8FDE\u63A5\u300D\u5F00\u59CB\u3002",
    "webAdmin.logViewer.title": "API \u8BF7\u6C42\u65E5\u5FD7",
    "webAdmin.logViewer.refresh": "\u5237\u65B0",
    "webAdmin.logViewer.fetchFailed": "\u83B7\u53D6\u65E5\u5FD7\u5931\u8D25",
    "webAdmin.logViewer.networkError": "\u7F51\u7EDC\u9519\u8BEF\uFF0C\u65E0\u6CD5\u83B7\u53D6\u65E5\u5FD7",
    "webAdmin.logViewer.filterMethod": "\u7B5B\u9009\u8BF7\u6C42\u65B9\u6CD5",
    "webAdmin.logViewer.filterStatus": "\u7B5B\u9009\u72B6\u6001\u7801",
    "webAdmin.logViewer.colTime": "\u65F6\u95F4",
    "webAdmin.logViewer.colMethod": "\u65B9\u6CD5",
    "webAdmin.logViewer.colUrl": "URL",
    "webAdmin.logViewer.colStatus": "\u72B6\u6001",
    "webAdmin.logViewer.colDuration": "\u8017\u65F6",
    "webAdmin.logViewer.colActions": "\u64CD\u4F5C",
    "webAdmin.logViewer.view": "\u67E5\u770B",
    "webAdmin.logViewer.detailTitle": "\u8BF7\u6C42\u8BE6\u60C5",
    "webAdmin.logViewer.field.ip": "IP \u5730\u5740",
    "webAdmin.logViewer.field.requestHeaders": "\u8BF7\u6C42\u5934",
    "webAdmin.logViewer.field.requestBody": "\u8BF7\u6C42\u4F53",
    "webAdmin.logViewer.field.responseBody": "\u54CD\u5E94\u4F53",
    "webAdmin.logViewer.allMethods": "\u5168\u90E8\u65B9\u6CD5",
    "webAdmin.logViewer.allStatuses": "\u5168\u90E8\u72B6\u6001",
    "webAdmin.logViewer.limit": "\u6761\u6570",
    "webAdmin.logViewer.prev": "\u4E0A\u4E00\u9875",
    "webAdmin.logViewer.next": "\u4E0B\u4E00\u9875",
    "webAdmin.logViewer.page": "\u7B2C {n} / {total} \u9875",
    "webAdmin.logViewer.empty": "\u6682\u65E0\u65E5\u5FD7",
    "webAdmin.userAdmin.title": "\u7528\u6237\u7BA1\u7406",
    "webAdmin.userAdmin.refresh": "\u5237\u65B0",
    "webAdmin.userAdmin.fetchFailed": "\u83B7\u53D6\u7528\u6237\u5217\u8868\u5931\u8D25",
    "webAdmin.userAdmin.networkError": "\u7F51\u7EDC\u9519\u8BEF\uFF0C\u65E0\u6CD5\u83B7\u53D6\u7528\u6237\u5217\u8868",
    "webAdmin.userAdmin.colEmail": "\u90AE\u7BB1",
    "webAdmin.userAdmin.colNickname": "\u6635\u79F0",
    "webAdmin.userAdmin.colRole": "\u89D2\u8272",
    "webAdmin.userAdmin.colStatus": "\u72B6\u6001",
    "webAdmin.userAdmin.colCreated": "\u521B\u5EFA\u65F6\u95F4",
    "webAdmin.userAdmin.colActions": "\u64CD\u4F5C",
    "webAdmin.userAdmin.edit": "\u7F16\u8F91",
    "webAdmin.userAdmin.enable": "\u542F\u7528",
    "webAdmin.userAdmin.disable": "\u7981\u7528",
    "webAdmin.userAdmin.delete": "\u5220\u9664",
    "webAdmin.userAdmin.editTitle": "\u7F16\u8F91\u7528\u6237",
    "webAdmin.userAdmin.fieldEmail": "\u90AE\u7BB1",
    "webAdmin.userAdmin.fieldNickname": "\u6635\u79F0",
    "webAdmin.userAdmin.save": "\u4FDD\u5B58",
    "webAdmin.userAdmin.cancel": "\u53D6\u6D88",
    "webAdmin.userAdmin.confirm": "\u786E\u8BA4",
    "webAdmin.userAdmin.deleteConfirm": "\u786E\u8BA4\u5220\u9664\u8BE5\u7528\u6237\uFF1F",
    "webAdmin.userAdmin.deleteConfirmDesc": "\u5220\u9664\u540E\u65E0\u6CD5\u6062\u590D",
    "webAdmin.userAdmin.updateSuccess": "\u66F4\u65B0\u6210\u529F",
    "webAdmin.userAdmin.updateFailed": "\u66F4\u65B0\u5931\u8D25",
    "webAdmin.userAdmin.statusUpdateSuccess": "\u72B6\u6001\u66F4\u65B0\u6210\u529F",
    "webAdmin.userAdmin.statusUpdateFailed": "\u72B6\u6001\u66F4\u65B0\u5931\u8D25",
    "webAdmin.userAdmin.deleteSuccess": "\u5220\u9664\u6210\u529F",
    "webAdmin.userAdmin.deleteFailed": "\u5220\u9664\u5931\u8D25",
    "webAdmin.userAdmin.role.admin": "\u7BA1\u7406\u5458",
    "webAdmin.userAdmin.role.user": "\u666E\u901A\u7528\u6237",
    "webAdmin.userAdmin.status.active": "\u6B63\u5E38",
    "webAdmin.userAdmin.status.disabled": "\u5DF2\u7981\u7528",
    "webAdmin.userAdmin.status.pending": "\u5F85\u9A8C\u8BC1",
    "webAdmin.userAdmin.emptyText": "\u6682\u65E0\u7528\u6237\u6570\u636E",
    "webAdmin.userAdmin.close": "\u5173\u95ED"
  },
  "zh-TW": {
    "webAdmin.menuTitle": "\u7DB2\u9801\u7BA1\u7406",
    "webAdmin.menuDesc": "\u8CC7\u6599\u5EAB\u9023\u7DDA\u6E2C\u8A66\u3001API \u65E5\u8A8C\u8207\u4F7F\u7528\u8005\u7BA1\u7406\u3002",
    "webAdmin.page.dbtest.title": "\u8CC7\u6599\u5EAB\u6E2C\u8A66",
    "webAdmin.page.dbtest.desc": "\u6E2C\u8A66\u8CC7\u6599\u5EAB\u9023\u7DDA\u4E26\u67E5\u770B\u56DE\u61C9\u8A73\u60C5",
    "webAdmin.page.logs.title": "API \u8ACB\u6C42\u65E5\u8A8C",
    "webAdmin.page.logs.desc": "\u67E5\u770B API \u8ACB\u6C42\u65E5\u8A8C",
    "webAdmin.page.users.title": "\u4F7F\u7528\u8005\u7BA1\u7406",
    "webAdmin.page.users.desc": "\u7BA1\u7406\u7CFB\u7D71\u4F7F\u7528\u8005\u5E33\u6236",
    "webAdmin.dbTest.title": "\u8CC7\u6599\u5EAB\u6E2C\u8A66",
    "webAdmin.dbTest.test": "\u6E2C\u8A66\u9023\u7DDA",
    "webAdmin.dbTest.status": "\u9023\u7DDA\u72C0\u614B",
    "webAdmin.dbTest.message": "\u8A73\u7D30\u8CC7\u8A0A",
    "webAdmin.dbTest.latency": "\u56DE\u61C9\u5EF6\u9072",
    "webAdmin.dbTest.fetchFailed": "\u53D6\u5F97\u8CC7\u6599\u5EAB\u72C0\u614B\u5931\u6557",
    "webAdmin.dbTest.networkError": "\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u7121\u6CD5\u9023\u7DDA\u8CC7\u6599\u5EAB",
    "webAdmin.dbTest.msgSuccess": "\u8CC7\u6599\u5EAB\u9023\u7DDA\u6210\u529F",
    "webAdmin.dbTest.field.data": "\u8CC7\u6599",
    "webAdmin.dbTest.field.now": "\u76EE\u524D\u6642\u9593",
    "webAdmin.dbTest.ok": "\u6210\u529F",
    "webAdmin.dbTest.otherFields": "\u5176\u4ED6\u6B04\u4F4D",
    "webAdmin.dbTest.empty": "\u5C1A\u7121\u6E2C\u8A66\u7D50\u679C\uFF0C\u9EDE\u64CA\u300C\u6E2C\u8A66\u9023\u7DDA\u300D\u958B\u59CB\u3002",
    "webAdmin.logViewer.title": "API \u8ACB\u6C42\u65E5\u8A8C",
    "webAdmin.logViewer.refresh": "\u91CD\u65B0\u6574\u7406",
    "webAdmin.logViewer.fetchFailed": "\u53D6\u5F97\u65E5\u8A8C\u5931\u6557",
    "webAdmin.logViewer.networkError": "\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u7121\u6CD5\u53D6\u5F97\u65E5\u8A8C",
    "webAdmin.logViewer.filterMethod": "\u7BE9\u9078\u8ACB\u6C42\u65B9\u6CD5",
    "webAdmin.logViewer.filterStatus": "\u7BE9\u9078\u72C0\u614B\u78BC",
    "webAdmin.logViewer.colTime": "\u6642\u9593",
    "webAdmin.logViewer.colMethod": "\u65B9\u6CD5",
    "webAdmin.logViewer.colUrl": "URL",
    "webAdmin.logViewer.colStatus": "\u72C0\u614B",
    "webAdmin.logViewer.colDuration": "\u8017\u6642",
    "webAdmin.logViewer.colActions": "\u64CD\u4F5C",
    "webAdmin.logViewer.view": "\u67E5\u770B",
    "webAdmin.logViewer.detailTitle": "\u8ACB\u6C42\u8A73\u60C5",
    "webAdmin.logViewer.field.ip": "IP \u4F4D\u5740",
    "webAdmin.logViewer.field.requestHeaders": "\u8ACB\u6C42\u6A19\u982D",
    "webAdmin.logViewer.field.requestBody": "\u8ACB\u6C42\u4E3B\u9AD4",
    "webAdmin.logViewer.field.responseBody": "\u56DE\u61C9\u4E3B\u9AD4",
    "webAdmin.logViewer.allMethods": "\u5168\u90E8\u65B9\u6CD5",
    "webAdmin.logViewer.allStatuses": "\u5168\u90E8\u72C0\u614B",
    "webAdmin.logViewer.limit": "\u7B46\u6578",
    "webAdmin.logViewer.prev": "\u4E0A\u4E00\u9801",
    "webAdmin.logViewer.next": "\u4E0B\u4E00\u9801",
    "webAdmin.logViewer.page": "\u7B2C {n} / {total} \u9801",
    "webAdmin.logViewer.empty": "\u5C1A\u7121\u65E5\u8A8C",
    "webAdmin.userAdmin.title": "\u4F7F\u7528\u8005\u7BA1\u7406",
    "webAdmin.userAdmin.refresh": "\u91CD\u65B0\u6574\u7406",
    "webAdmin.userAdmin.fetchFailed": "\u53D6\u5F97\u4F7F\u7528\u8005\u5217\u8868\u5931\u6557",
    "webAdmin.userAdmin.networkError": "\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u7121\u6CD5\u53D6\u5F97\u4F7F\u7528\u8005\u5217\u8868",
    "webAdmin.userAdmin.colEmail": "\u96FB\u5B50\u90F5\u4EF6",
    "webAdmin.userAdmin.colNickname": "\u66B1\u7A31",
    "webAdmin.userAdmin.colRole": "\u89D2\u8272",
    "webAdmin.userAdmin.colStatus": "\u72C0\u614B",
    "webAdmin.userAdmin.colCreated": "\u5EFA\u7ACB\u6642\u9593",
    "webAdmin.userAdmin.colActions": "\u64CD\u4F5C",
    "webAdmin.userAdmin.edit": "\u7DE8\u8F2F",
    "webAdmin.userAdmin.enable": "\u555F\u7528",
    "webAdmin.userAdmin.disable": "\u505C\u7528",
    "webAdmin.userAdmin.delete": "\u522A\u9664",
    "webAdmin.userAdmin.editTitle": "\u7DE8\u8F2F\u4F7F\u7528\u8005",
    "webAdmin.userAdmin.fieldEmail": "\u96FB\u5B50\u90F5\u4EF6",
    "webAdmin.userAdmin.fieldNickname": "\u66B1\u7A31",
    "webAdmin.userAdmin.save": "\u5132\u5B58",
    "webAdmin.userAdmin.cancel": "\u53D6\u6D88",
    "webAdmin.userAdmin.confirm": "\u78BA\u8A8D",
    "webAdmin.userAdmin.deleteConfirm": "\u78BA\u8A8D\u522A\u9664\u6B64\u4F7F\u7528\u8005\uFF1F",
    "webAdmin.userAdmin.deleteConfirmDesc": "\u522A\u9664\u5F8C\u7121\u6CD5\u5FA9\u539F",
    "webAdmin.userAdmin.updateSuccess": "\u66F4\u65B0\u6210\u529F",
    "webAdmin.userAdmin.updateFailed": "\u66F4\u65B0\u5931\u6557",
    "webAdmin.userAdmin.statusUpdateSuccess": "\u72C0\u614B\u66F4\u65B0\u6210\u529F",
    "webAdmin.userAdmin.statusUpdateFailed": "\u72C0\u614B\u66F4\u65B0\u5931\u6557",
    "webAdmin.userAdmin.deleteSuccess": "\u522A\u9664\u6210\u529F",
    "webAdmin.userAdmin.deleteFailed": "\u522A\u9664\u5931\u6557",
    "webAdmin.userAdmin.role.admin": "\u7BA1\u7406\u54E1",
    "webAdmin.userAdmin.role.user": "\u4E00\u822C\u4F7F\u7528\u8005",
    "webAdmin.userAdmin.status.active": "\u6B63\u5E38",
    "webAdmin.userAdmin.status.disabled": "\u5DF2\u505C\u7528",
    "webAdmin.userAdmin.status.pending": "\u5F85\u9A57\u8B49",
    "webAdmin.userAdmin.emptyText": "\u5C1A\u7121\u4F7F\u7528\u8005\u8CC7\u6599",
    "webAdmin.userAdmin.close": "\u95DC\u9589"
  },
  en: {
    "webAdmin.menuTitle": "Web Admin",
    "webAdmin.menuDesc": "Database connection tests, API logs and user management.",
    "webAdmin.page.dbtest.title": "Database Test",
    "webAdmin.page.dbtest.desc": "Test the database connection and inspect the response",
    "webAdmin.page.logs.title": "API Request Logs",
    "webAdmin.page.logs.desc": "View API request logs",
    "webAdmin.page.users.title": "User Management",
    "webAdmin.page.users.desc": "Manage user accounts",
    "webAdmin.dbTest.title": "Database Test",
    "webAdmin.dbTest.test": "Test Connection",
    "webAdmin.dbTest.status": "Connection Status",
    "webAdmin.dbTest.message": "Details",
    "webAdmin.dbTest.latency": "Response Latency",
    "webAdmin.dbTest.fetchFailed": "Failed to fetch database status",
    "webAdmin.dbTest.networkError": "Network error, unable to connect to database",
    "webAdmin.dbTest.msgSuccess": "Database connection successful",
    "webAdmin.dbTest.field.data": "Data",
    "webAdmin.dbTest.field.now": "Current Time",
    "webAdmin.dbTest.ok": "OK",
    "webAdmin.dbTest.otherFields": "Other fields",
    "webAdmin.dbTest.empty": 'No result yet. Click "Test Connection" to start.',
    "webAdmin.logViewer.title": "API Request Logs",
    "webAdmin.logViewer.refresh": "Refresh",
    "webAdmin.logViewer.fetchFailed": "Failed to fetch logs",
    "webAdmin.logViewer.networkError": "Network error, unable to fetch logs",
    "webAdmin.logViewer.filterMethod": "Filter by method",
    "webAdmin.logViewer.filterStatus": "Filter by status",
    "webAdmin.logViewer.colTime": "Time",
    "webAdmin.logViewer.colMethod": "Method",
    "webAdmin.logViewer.colUrl": "URL",
    "webAdmin.logViewer.colStatus": "Status",
    "webAdmin.logViewer.colDuration": "Duration",
    "webAdmin.logViewer.colActions": "Actions",
    "webAdmin.logViewer.view": "View",
    "webAdmin.logViewer.detailTitle": "Request Details",
    "webAdmin.logViewer.field.ip": "IP Address",
    "webAdmin.logViewer.field.requestHeaders": "Request Headers",
    "webAdmin.logViewer.field.requestBody": "Request Body",
    "webAdmin.logViewer.field.responseBody": "Response Body",
    "webAdmin.logViewer.allMethods": "All methods",
    "webAdmin.logViewer.allStatuses": "All statuses",
    "webAdmin.logViewer.limit": "Limit",
    "webAdmin.logViewer.prev": "Previous",
    "webAdmin.logViewer.next": "Next",
    "webAdmin.logViewer.page": "Page {n} / {total}",
    "webAdmin.logViewer.empty": "No logs yet",
    "webAdmin.userAdmin.title": "User Management",
    "webAdmin.userAdmin.refresh": "Refresh",
    "webAdmin.userAdmin.fetchFailed": "Failed to fetch users",
    "webAdmin.userAdmin.networkError": "Network error, unable to fetch users",
    "webAdmin.userAdmin.colEmail": "Email",
    "webAdmin.userAdmin.colNickname": "Nickname",
    "webAdmin.userAdmin.colRole": "Role",
    "webAdmin.userAdmin.colStatus": "Status",
    "webAdmin.userAdmin.colCreated": "Created At",
    "webAdmin.userAdmin.colActions": "Actions",
    "webAdmin.userAdmin.edit": "Edit",
    "webAdmin.userAdmin.enable": "Enable",
    "webAdmin.userAdmin.disable": "Disable",
    "webAdmin.userAdmin.delete": "Delete",
    "webAdmin.userAdmin.editTitle": "Edit User",
    "webAdmin.userAdmin.fieldEmail": "Email",
    "webAdmin.userAdmin.fieldNickname": "Nickname",
    "webAdmin.userAdmin.save": "Save",
    "webAdmin.userAdmin.cancel": "Cancel",
    "webAdmin.userAdmin.confirm": "Confirm",
    "webAdmin.userAdmin.deleteConfirm": "Delete this user?",
    "webAdmin.userAdmin.deleteConfirmDesc": "This action cannot be undone",
    "webAdmin.userAdmin.updateSuccess": "Updated successfully",
    "webAdmin.userAdmin.updateFailed": "Update failed",
    "webAdmin.userAdmin.statusUpdateSuccess": "Status updated",
    "webAdmin.userAdmin.statusUpdateFailed": "Status update failed",
    "webAdmin.userAdmin.deleteSuccess": "Deleted successfully",
    "webAdmin.userAdmin.deleteFailed": "Delete failed",
    "webAdmin.userAdmin.role.admin": "Admin",
    "webAdmin.userAdmin.role.user": "User",
    "webAdmin.userAdmin.status.active": "Active",
    "webAdmin.userAdmin.status.disabled": "Disabled",
    "webAdmin.userAdmin.status.pending": "Pending",
    "webAdmin.userAdmin.emptyText": "No users yet",
    "webAdmin.userAdmin.close": "Close"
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

// shared/webAdmin/types.ts
function asRecord(value) {
  return value && typeof value === "object" ? value : {};
}
function asString(value, fallback = "") {
  if (typeof value === "string") return value;
  if (value === void 0 || value === null) return fallback;
  return String(value);
}
function pickMessage(value) {
  const root = asRecord(value);
  const nested = asRecord(root.data);
  for (const source of [root, nested]) {
    if (typeof source.message === "string" && source.message) return source.message;
    if (typeof source.error === "string" && source.error) return source.error;
  }
  return "";
}
function errorMessage(error, fallback) {
  if (error instanceof Error) return error.message || fallback;
  return asString(error, fallback) || fallback;
}

// shared/webAdmin/ui.tsx
var panelStyle = {
  border: "1px solid rgba(128,128,128,.22)",
  borderRadius: 8,
  padding: 16,
  background: "rgba(127,127,127,.05)",
  marginBottom: 16
};
var mutedStyle = { opacity: 0.7 };
function Panel({
  title,
  extra,
  children
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("section", { style: panelStyle }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600 } }, title), extra), children);
}
function ActionButton({
  onClick,
  children,
  variant = "default",
  disabled = false,
  title
}) {
  const accent = variant === "primary" ? "#1677ff" : variant === "danger" ? "#ff4d4f" : "#d9d9d9";
  const style = {
    border: `1px solid ${accent}`,
    background: variant === "default" ? "transparent" : accent,
    color: variant === "default" ? "inherit" : "#fff",
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    whiteSpace: "nowrap"
  };
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("button", { type: "button", onClick, disabled, title, style }, children);
}
var badgeColors = {
  green: "#2e7d32",
  blue: "#1565c0",
  orange: "#ef6c00",
  red: "#c62828",
  purple: "#6a1b9a",
  default: "#6b7280"
};
function Badge({ tone = "default", children }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "span",
    {
      style: {
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: 4,
        background: badgeColors[tone],
        color: "#fff",
        fontSize: 11,
        whiteSpace: "nowrap"
      }
    },
    children
  );
}
function formatJson(value) {
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  } catch {
    return String(value);
  }
}
function JsonBlock({ label, value }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("details", { style: { marginTop: 8, border: "1px solid rgba(128,128,128,.22)", borderRadius: 6, padding: "6px 8px" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("summary", { style: { cursor: "pointer", fontSize: 12 } }, label), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "pre",
    {
      style: {
        margin: "8px 0 0",
        maxHeight: 260,
        overflow: "auto",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        fontFamily: "Consolas, monospace",
        fontSize: 12,
        color: "inherit"
      }
    },
    formatJson(value)
  ));
}
function StatusBar({ text, kind = "info" }) {
  if (!text) return null;
  const color = kind === "error" ? "#c62828" : kind === "success" ? "#2e7d32" : "#1565c0";
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      role: "status",
      style: {
        border: `1px solid ${color}`,
        borderRadius: 6,
        padding: "8px 10px",
        marginBottom: 12,
        color,
        fontSize: 12,
        wordBreak: "break-word"
      }
    },
    text
  );
}
function EmptyHint({ text }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 24, textAlign: "center", fontSize: 12, ...mutedStyle } }, text);
}
function InfoRows({ rows }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gridTemplateColumns: "116px 1fr", gap: "6px 10px", fontSize: 12 } }, rows.map(([label, value]) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: label, style: { display: "contents" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, label), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { wordBreak: "break-all" } }, value))));
}

// shared/webAdmin/DBtestPage.tsx
var PRIMARY_FIELDS = ["ok", "status", "message", "latency"];
function DBtestPage({ webApi, t }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const runTest = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await webApi.request("/api/db-test", { method: "GET" });
      if (!res.ok) {
        setError(pickMessage(res.data) || t("webAdmin.dbTest.fetchFailed"));
        setData(null);
        return;
      }
      const row = asRecord(res.data);
      const latency = Number(row.latency);
      const message = asString(row.message);
      setData({
        ...row,
        ok: typeof row.ok === "boolean" ? row.ok : res.ok,
        status: asString(row.status),
        message: message === "\u6570\u636E\u5E93\u8FDE\u63A5\u6210\u529F" ? t("webAdmin.dbTest.msgSuccess") : message || void 0,
        latency: row.latency === void 0 || row.latency === null || !Number.isFinite(latency) ? void 0 : latency
      });
    } catch (reason) {
      setError(errorMessage(reason, t("webAdmin.dbTest.networkError")));
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [webApi, t]);
  const extras = data ? Object.fromEntries(Object.entries(data).filter(([key]) => !PRIMARY_FIELDS.includes(key))) : {};
  const status = data?.status ?? "";
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Panel,
    {
      title: t("webAdmin.dbTest.title"),
      extra: /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { variant: "primary", disabled: loading, onClick: () => void runTest() }, loading ? "\u2026" : t("webAdmin.dbTest.test"))
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(StatusBar, { text: error, kind: "error" }),
    !data && !error && /* @__PURE__ */ __OPENEDU_REACT__.createElement(EmptyHint, { text: t("webAdmin.dbTest.empty") }),
    data && /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      InfoRows,
      {
        rows: [
          [t("webAdmin.dbTest.ok"), String(data.ok ?? false)],
          [
            t("webAdmin.dbTest.status"),
            /* @__PURE__ */ __OPENEDU_REACT__.createElement(Badge, { tone: status && status !== "error" ? "green" : "red" }, status || "-")
          ],
          [t("webAdmin.dbTest.latency"), data.latency === void 0 ? "-" : `${data.latency} ms`],
          [t("webAdmin.dbTest.message"), data.message || "-"]
        ]
      }
    ), Object.keys(extras).length > 0 && /* @__PURE__ */ __OPENEDU_REACT__.createElement(JsonBlock, { label: t("webAdmin.dbTest.otherFields"), value: extras }))
  );
}

// plugins/web-admin-dbtest/src/index.tsx
var PLUGIN_ID = "web-admin-dbtest";
var ROUTE = "/admin/web/dbtest";
var ICON = "\u{1F3AF}";
var TITLE_KEY = "webAdmin.page.dbtest.title";
var DESC_KEY = "webAdmin.page.dbtest.desc";
var cleanup;
var plugin = {
  id: PLUGIN_ID,
  version: manifest_default.version,
  activate(ctx) {
    const webApi = ctx.getApi("web-admin-core");
    if (!webApi) throw new Error(`${PLUGIN_ID} requires the platform web admin API`);
    const t = createT(ctx);
    webApi.registerWebEntry({
      id: PLUGIN_ID,
      title: t(TITLE_KEY),
      route: ROUTE,
      icon: ICON,
      description: t(DESC_KEY)
    });
    ctx.registerRoute({
      path: ROUTE,
      title: t(TITLE_KEY),
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(DBtestPage, { webApi, t: createT(routeCtx) })
    });
    cleanup = () => webApi.unregisterWebEntry(PLUGIN_ID);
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
