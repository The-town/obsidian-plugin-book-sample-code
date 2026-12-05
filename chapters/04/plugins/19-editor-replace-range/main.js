"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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

// plugins/19-editor-replace-range/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => MySamplePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var MySamplePlugin = class extends import_obsidian.Plugin {
  async onload() {
    this.addRibbonIcon("apple", "Sample ribbon", () => {
      const mdView = this.app.workspace.getActiveViewOfType(import_obsidian.MarkdownView);
      mdView == null ? void 0 : mdView.editor.replaceRange(`\u884C\u306E\u5408\u8A08\u6570\uFF1A${mdView == null ? void 0 : mdView.editor.lineCount().toString()}`, mdView == null ? void 0 : mdView.editor.getCursor());
    });
  }
};
