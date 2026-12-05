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

// plugins/7.3_特定期間更新されていないページにメッセージを表示する/main.ts
var main_exports = {};
__export(main_exports, {
  TimelineModal: () => TimelineModal,
  default: () => TimelinePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var import_obsidian2 = require("obsidian");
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
    this.addCommand({
      id: "display-timeline-modal",
      name: "one year ago",
      callback: () => {
        new TimelineModal(this.app).open();
      }
    });
    this.registerMarkdownPostProcessor((element, ctx) => {
      this.applyStaleContent(element);
    });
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
  applyStaleContent(element) {
    var _a, _b;
    const STALE_NOTE_ID = ":stale_note:";
    const file_mdate = moment((_b = (_a = this.app.workspace.getActiveFile()) == null ? void 0 : _a.stat) == null ? void 0 : _b.mtime).format("YYYY-MM-DD");
    const one_year_ago = moment((/* @__PURE__ */ new Date()).setFullYear((/* @__PURE__ */ new Date()).getFullYear() - 1)).format("YYYY-MM-DD");
    const codeblocks = element.findAll("code");
    for (let codeblock of codeblocks) {
      const text = codeblock.innerText.trim();
      if (text === STALE_NOTE_ID) {
        if (file_mdate > one_year_ago) {
          const codeEl2 = codeblock.createEl("div", { text: "" });
          codeblock.replaceWith(codeEl2);
          return;
        }
        const codeEl = codeblock.createEl("div", { text: "\u3053\u308C\u306F1\u5E74\u4EE5\u4E0A\u524D\u306B\u66F8\u3044\u305F\u30CE\u30FC\u30C8\u3067\u3059\u3002", cls: "stale-note" });
        codeblock.replaceWith(codeEl);
      }
    }
  }
};
var TimelineModal = class extends import_obsidian2.SuggestModal {
  constructor(app) {
    super(app);
    __publicField(this, "timelineNoteItems", []);
    const notes = this.getNotesForDate(/* @__PURE__ */ new Date());
    for (const note of notes) {
      this.timelineNoteItems.push({
        title: note.basename,
        path: note.path
      });
    }
  }
  getSuggestions(query) {
    return this.timelineNoteItems.filter(
      (note) => note.title.includes(query)
    );
  }
  renderSuggestion(note, el) {
    el.createEl("h1", { text: note.title });
  }
  onChooseSuggestion(note) {
    this.app.workspace.openLinkText(note.title, note.path);
  }
  getNotesForDate(date) {
    const files = this.app.vault.getMarkdownFiles();
    const one_year_ago = moment((/* @__PURE__ */ new Date()).setFullYear(date.getFullYear() - 1)).format("YYYY-MM-DD");
    const notes = files.filter((file) => {
      const cdate = moment(file == null ? void 0 : file.stat.ctime).format("YYYY-MM-DD");
      return cdate === one_year_ago;
    });
    return notes;
  }
};
