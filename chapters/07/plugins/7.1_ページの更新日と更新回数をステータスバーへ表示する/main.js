var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// plugins/7.1_ページの更新日と更新回数をステータスバーへ表示する/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => TimelinePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var TimelinePlugin = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    __publicField(this, "statusBarItemEl");
  }
  async onload() {
    this.statusBarItemEl = this.addStatusBarItem();
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => {
        this.updateStatusBar();
      })
    );
    this.registerEvent(
      this.app.workspace.on("editor-change", () => {
        ;
        this.updateStatusBar();
      })
    );
    this.updateStatusBar();
  }
  updateStatusBar() {
    var _a, _b;
    const file = this.app.workspace.getActiveFile();
    const formatted = moment(file == null ? void 0 : file.stat.mtime).format("YYYY-MM-DD HH:mm");
    this.saveUpdateDates((_a = file == null ? void 0 : file.path) != null ? _a : "", formatted);
    this.statusBarItemEl.setText(`\u66F4\u65B0: ${formatted} \u66F4\u65B0\u56DE\u6570: ${this.getUpdateNum((_b = file == null ? void 0 : file.path) != null ? _b : "")}`);
  }
  saveUpdateDates(file_path, update_date) {
    var _a;
    const key = file_path;
    const data = (_a = this.app.loadLocalStorage(key)) != null ? _a : { update_dates: [] };
    if (data.update_dates.includes(update_date)) {
      return;
    }
    data.update_dates.push(update_date);
    this.app.saveLocalStorage(key, data);
  }
  getUpdateNum(file_path) {
    var _a;
    const update_dates = this.app.loadLocalStorage(file_path);
    return (_a = update_dates == null ? void 0 : update_dates["update_dates"].length) != null ? _a : 0;
  }
};
