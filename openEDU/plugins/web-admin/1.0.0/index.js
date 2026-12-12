// plugins/web-admin/manifest.json
var manifest_default = {
  id: "web-admin",
  name: "User Admin",
  nameI18n: {
    "zh-CN": "\u7528\u6237\u7BA1\u7406",
    "zh-TW": "\u4F7F\u7528\u8005\u7BA1\u7406",
    en: "User Admin"
  },
  version: "1.0.0",
  entitlement: "web-admin",
  publisher: "OpenEDU Labs",
  description: "\u7528\u6237\u7BA1\u7406\uFF1A\u67E5\u770B\u7CFB\u7EDF\u7528\u6237\uFF0C\u7F16\u8F91\u89D2\u8272\u4E0E\u72B6\u6001\uFF0C\u652F\u6301\u542F\u7528\u3001\u7981\u7528\u4E0E\u5220\u9664\u8D26\u6237\u3002",
  descriptionI18n: {
    "zh-CN": "\u7528\u6237\u7BA1\u7406\uFF1A\u67E5\u770B\u7CFB\u7EDF\u7528\u6237\uFF0C\u7F16\u8F91\u89D2\u8272\u4E0E\u72B6\u6001\uFF0C\u652F\u6301\u542F\u7528\u3001\u7981\u7528\u4E0E\u5220\u9664\u8D26\u6237\u3002",
    "zh-TW": "\u4F7F\u7528\u8005\u7BA1\u7406\uFF1A\u67E5\u770B\u7CFB\u7D71\u4F7F\u7528\u8005\uFF0C\u7DE8\u8F2F\u89D2\u8272\u8207\u72C0\u614B\uFF0C\u652F\u63F4\u555F\u7528\u3001\u505C\u7528\u8207\u522A\u9664\u5E33\u6236\u3002",
    en: "Manage users: view accounts, edit roles and status, and enable, disable or delete users."
  },
  icon: "\u{1F465}",
  downloads: 1200,
  rating: 4.5,
  ratingCount: 18,
  publishedAt: "2026-12-09",
  lastUpdated: "2026-12-10",
  categories: ["web-admin", "management"],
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
function pickRows(value, ...keys) {
  if (Array.isArray(value)) return value;
  const root = asRecord(value);
  for (const key of keys) {
    if (Array.isArray(root[key])) return root[key];
  }
  if (Array.isArray(root.data)) return root.data;
  const nested = asRecord(root.data);
  for (const key of keys) {
    if (Array.isArray(nested[key])) return nested[key];
  }
  if (Array.isArray(nested.rows)) return nested.rows;
  return [];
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
function formatTime(value) {
  if (!value) return "-";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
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
function Modal({
  title,
  onClose,
  children,
  footer,
  width = 720
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "div",
    {
      onClick: onClose,
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 1e3,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        background: "rgba(0,0,0,.45)"
      }
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        onClick: (event) => event.stopPropagation(),
        style: {
          width: "100%",
          maxWidth: width,
          maxHeight: "86vh",
          overflow: "auto",
          borderRadius: 8,
          background: "Canvas",
          color: "CanvasText",
          boxShadow: "0 12px 32px rgba(0,0,0,.25)"
        }
      },
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 16px", borderBottom: "1px solid rgba(128,128,128,.22)" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("strong", { style: { fontSize: 14 } }, title), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        "button",
        {
          type: "button",
          "aria-label": "close",
          onClick: onClose,
          style: { border: "none", background: "transparent", color: "inherit", cursor: "pointer", fontSize: 16 }
        },
        "\u2715"
      )),
      /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { padding: 16 } }, children),
      footer && /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, padding: "12px 16px", borderTop: "1px solid rgba(128,128,128,.22)" } }, footer)
    )
  );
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
function InfoRows({ rows }) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gridTemplateColumns: "116px 1fr", gap: "6px 10px", fontSize: 12 } }, rows.map(([label, value]) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { key: label, style: { display: "contents" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: mutedStyle }, label), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { wordBreak: "break-all" } }, value))));
}
function DataTable({
  rows,
  columns,
  rowKey,
  emptyText
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { overflowX: "auto" } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("thead", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("tr", null, columns.map((column) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "th",
    {
      key: column.key,
      style: {
        width: column.width,
        textAlign: "left",
        padding: "6px 8px",
        borderBottom: "1px solid rgba(128,128,128,.28)",
        whiteSpace: "nowrap"
      }
    },
    column.title
  )))), /* @__PURE__ */ __OPENEDU_REACT__.createElement("tbody", null, rows.length === 0 ? /* @__PURE__ */ __OPENEDU_REACT__.createElement("tr", null, /* @__PURE__ */ __OPENEDU_REACT__.createElement("td", { colSpan: columns.length, style: { padding: 16, textAlign: "center", ...mutedStyle } }, emptyText)) : rows.map((row, index) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("tr", { key: rowKey(row, index) }, columns.map((column) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    "td",
    {
      key: column.key,
      style: { padding: "6px 8px", borderBottom: "1px solid rgba(128,128,128,.14)", verticalAlign: "middle" }
    },
    column.render(row)
  )))))));
}
function Pager({
  page,
  pageCount,
  label,
  prevLabel,
  nextLabel,
  onPageChange
}) {
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 10, fontSize: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { onClick: () => onPageChange(page - 1), disabled: page <= 1 }, prevLabel), /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", null, label.replace("{n}", String(page)).replace("{total}", String(pageCount))), /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { onClick: () => onPageChange(page + 1), disabled: page >= pageCount }, nextLabel));
}

// shared/webAdmin/UsersPage.tsx
var ROLES = ["admin", "user"];
var STATUSES = ["active", "disabled", "pending"];
var PAGE_SIZE = 20;
function normalizeUser(value) {
  const row = asRecord(value);
  return {
    id: asString(row.id ?? row._id ?? row.userId),
    email: asString(row.email),
    nickname: asString(row.nickname ?? row.name),
    role: asString(row.role, "user"),
    status: asString(row.status, "pending"),
    created_at: asString(row.created_at ?? row.createdAt)
  };
}
function roleTone(role) {
  if (role === "admin") return "orange";
  if (role === "user") return "blue";
  return "default";
}
function statusTone(status) {
  if (status === "active") return "green";
  if (status === "disabled") return "red";
  if (status === "pending") return "orange";
  return "default";
}
function toRole(value) {
  return value === "admin" ? "admin" : "user";
}
function toStatus(value) {
  return value === "active" || value === "disabled" || value === "pending" ? value : "pending";
}
function UsersPage({ webApi, t }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [page, setPage] = useState(1);
  const [editingUser, setEditingUser] = useState(null);
  const [editRole, setEditRole] = useState("user");
  const [editStatusValue, setEditStatusValue] = useState("pending");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const refresh = useCallback(async () => {
    setLoading(true);
    setNotice(null);
    try {
      const res = await webApi.request("/api/users", { method: "GET" });
      if (!res.ok) {
        setUsers([]);
        setNotice({ kind: "error", text: pickMessage(res.data) || t("webAdmin.userAdmin.fetchFailed") });
        return;
      }
      setUsers(pickRows(res.data, "users").map(normalizeUser));
      setPage(1);
    } catch (reason) {
      setUsers([]);
      setNotice({ kind: "error", text: errorMessage(reason, t("webAdmin.userAdmin.networkError")) });
    } finally {
      setLoading(false);
    }
  }, [webApi, t]);
  const toggleStatus = useCallback(async (user) => {
    setBusy(true);
    setNotice(null);
    const nextStatus = user.status === "active" ? "disabled" : "active";
    try {
      const res = await webApi.request(`/api/users/${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        body: { status: nextStatus }
      });
      if (res.ok) {
        setNotice({ kind: "success", text: t("webAdmin.userAdmin.statusUpdateSuccess") });
        void refresh();
      } else {
        setNotice({ kind: "error", text: pickMessage(res.data) || t("webAdmin.userAdmin.statusUpdateFailed") });
      }
    } catch (reason) {
      setNotice({ kind: "error", text: errorMessage(reason, t("webAdmin.userAdmin.statusUpdateFailed")) });
    } finally {
      setBusy(false);
    }
  }, [webApi, t, refresh]);
  const saveEdit = useCallback(async () => {
    if (!editingUser) return;
    setBusy(true);
    setNotice(null);
    try {
      const res = await webApi.request(`/api/users/${encodeURIComponent(editingUser.id)}`, {
        method: "PUT",
        body: { role: editRole, status: editStatusValue }
      });
      if (res.ok) {
        setNotice({ kind: "success", text: t("webAdmin.userAdmin.updateSuccess") });
        setEditingUser(null);
        void refresh();
      } else {
        setNotice({ kind: "error", text: pickMessage(res.data) || t("webAdmin.userAdmin.updateFailed") });
      }
    } catch (reason) {
      setNotice({ kind: "error", text: errorMessage(reason, t("webAdmin.userAdmin.updateFailed")) });
    } finally {
      setBusy(false);
    }
  }, [webApi, t, refresh, editingUser, editRole, editStatusValue]);
  const removeUser = useCallback(async () => {
    if (!deleteTarget) return;
    setBusy(true);
    setNotice(null);
    try {
      const res = await webApi.request(`/api/users/${encodeURIComponent(deleteTarget.id)}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setNotice({ kind: "success", text: t("webAdmin.userAdmin.deleteSuccess") });
        setDeleteTarget(null);
        void refresh();
      } else {
        setNotice({ kind: "error", text: pickMessage(res.data) || t("webAdmin.userAdmin.deleteFailed") });
      }
    } catch (reason) {
      setNotice({ kind: "error", text: errorMessage(reason, t("webAdmin.userAdmin.deleteFailed")) });
    } finally {
      setBusy(false);
    }
  }, [webApi, t, refresh, deleteTarget]);
  const pageCount = Math.max(1, Math.ceil(users.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visibleUsers = useMemo(
    () => users.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [users, currentPage]
  );
  const columns = useMemo(() => [
    {
      key: "email",
      title: t("webAdmin.userAdmin.colEmail"),
      width: 200,
      render: (user) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("span", { style: { wordBreak: "break-all" } }, user.email || "-")
    },
    { key: "nickname", title: t("webAdmin.userAdmin.colNickname"), width: 120, render: (user) => user.nickname || "-" },
    {
      key: "role",
      title: t("webAdmin.userAdmin.colRole"),
      width: 100,
      render: (user) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(Badge, { tone: roleTone(user.role) }, t(`webAdmin.userAdmin.role.${user.role}`))
    },
    {
      key: "status",
      title: t("webAdmin.userAdmin.colStatus"),
      width: 100,
      render: (user) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(Badge, { tone: statusTone(user.status) }, t(`webAdmin.userAdmin.status.${user.status}`))
    },
    { key: "created_at", title: t("webAdmin.userAdmin.colCreated"), width: 180, render: (user) => formatTime(user.created_at) },
    {
      key: "actions",
      title: t("webAdmin.userAdmin.colActions"),
      width: 220,
      render: (user) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 4 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
        ActionButton,
        {
          onClick: () => {
            setEditingUser(user);
            setEditRole(toRole(user.role));
            setEditStatusValue(toStatus(user.status));
          }
        },
        t("webAdmin.userAdmin.edit")
      ), /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { disabled: busy, onClick: () => void toggleStatus(user) }, user.status === "active" ? t("webAdmin.userAdmin.disable") : t("webAdmin.userAdmin.enable")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { variant: "danger", disabled: busy, onClick: () => setDeleteTarget(user) }, t("webAdmin.userAdmin.delete")))
    }
  ], [t, busy, toggleStatus]);
  return /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Panel,
    {
      title: t("webAdmin.userAdmin.title"),
      extra: /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { variant: "primary", disabled: loading, onClick: () => void refresh() }, loading ? "\u2026" : t("webAdmin.userAdmin.refresh"))
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(StatusBar, { text: notice?.text ?? "", kind: notice?.kind ?? "info" }),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      DataTable,
      {
        rows: visibleUsers,
        columns,
        rowKey: (user, index) => user.id || `${index}-${user.email}`,
        emptyText: t("webAdmin.userAdmin.emptyText")
      }
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      Pager,
      {
        page: currentPage,
        pageCount,
        label: t("webAdmin.logViewer.page"),
        prevLabel: t("webAdmin.logViewer.prev"),
        nextLabel: t("webAdmin.logViewer.next"),
        onPageChange: setPage
      }
    )
  ), editingUser && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      title: t("webAdmin.userAdmin.editTitle"),
      onClose: () => setEditingUser(null),
      footer: /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { onClick: () => setEditingUser(null) }, t("webAdmin.userAdmin.cancel")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { variant: "primary", disabled: busy, onClick: () => void saveEdit() }, t("webAdmin.userAdmin.save")))
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      InfoRows,
      {
        rows: [
          [t("webAdmin.userAdmin.fieldEmail"), editingUser.email || "-"],
          [t("webAdmin.userAdmin.fieldNickname"), editingUser.nickname || "-"]
        ]
      }
    ),
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { display: "grid", gap: 10, marginTop: 14, fontSize: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { style: { display: "grid", gap: 4 } }, t("webAdmin.userAdmin.colRole"), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "select",
      {
        value: editRole,
        onChange: (event) => setEditRole(toRole(event.target.value)),
        style: { padding: "5px 7px", fontSize: 12 }
      },
      ROLES.map((role) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: role, value: role }, t(`webAdmin.userAdmin.role.${role}`)))
    )), /* @__PURE__ */ __OPENEDU_REACT__.createElement("label", { style: { display: "grid", gap: 4 } }, t("webAdmin.userAdmin.colStatus"), /* @__PURE__ */ __OPENEDU_REACT__.createElement(
      "select",
      {
        value: editStatusValue,
        onChange: (event) => setEditStatusValue(toStatus(event.target.value)),
        style: { padding: "5px 7px", fontSize: 12 }
      },
      STATUSES.map((statusOption) => /* @__PURE__ */ __OPENEDU_REACT__.createElement("option", { key: statusOption, value: statusOption }, t(`webAdmin.userAdmin.status.${statusOption}`)))
    )))
  ), deleteTarget && /* @__PURE__ */ __OPENEDU_REACT__.createElement(
    Modal,
    {
      title: t("webAdmin.userAdmin.deleteConfirm"),
      onClose: () => setDeleteTarget(null),
      footer: /* @__PURE__ */ __OPENEDU_REACT__.createElement(__OPENEDU_REACT__.Fragment, null, /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { onClick: () => setDeleteTarget(null) }, t("webAdmin.userAdmin.cancel")), /* @__PURE__ */ __OPENEDU_REACT__.createElement(ActionButton, { variant: "danger", disabled: busy, onClick: () => void removeUser() }, t("webAdmin.userAdmin.confirm")))
    },
    /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { fontSize: 12 } }, /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", null, t("webAdmin.userAdmin.deleteConfirmDesc")), /* @__PURE__ */ __OPENEDU_REACT__.createElement("div", { style: { marginTop: 8, wordBreak: "break-all" } }, deleteTarget.email || deleteTarget.nickname || deleteTarget.id))
  ));
}

// plugins/web-admin/src/index.tsx
var PLUGIN_ID = "web-admin";
var ENTRY_ID = "web-admin-users";
var ROUTE = "/admin/web/users";
var ICON = "\u{1F465}";
var TITLE_KEY = "webAdmin.page.users.title";
var DESC_KEY = "webAdmin.page.users.desc";
var cleanup;
var plugin = {
  id: PLUGIN_ID,
  version: manifest_default.version,
  activate(ctx) {
    const webApi = ctx.getApi("web-admin-core");
    if (!webApi) throw new Error(`${PLUGIN_ID} requires the platform web admin API`);
    const t = createT(ctx);
    webApi.registerWebEntry({
      id: ENTRY_ID,
      title: t(TITLE_KEY),
      route: ROUTE,
      icon: ICON,
      description: t(DESC_KEY)
    });
    ctx.registerRoute({
      path: ROUTE,
      title: t(TITLE_KEY),
      component: ({ ctx: routeCtx }) => /* @__PURE__ */ __OPENEDU_REACT__.createElement(UsersPage, { webApi, t: createT(routeCtx) })
    });
    cleanup = () => webApi.unregisterWebEntry(ENTRY_ID);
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
