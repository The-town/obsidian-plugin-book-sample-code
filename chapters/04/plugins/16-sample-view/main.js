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

// plugins/16-sample-view/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => SamplePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian2 = require("obsidian");

// plugins/16-sample-view/view.ts
var import_obsidian = require("obsidian");
var VIEW_TYPE_SAMPLE = "sample-view";
var SampleView = class extends import_obsidian.ItemView {
  constructor(leaf) {
    super(leaf);
  }
  getViewType() {
    return VIEW_TYPE_SAMPLE;
  }
  getDisplayText() {
    return "Sample view";
  }
  async onOpen() {
    const container = this.contentEl;
    const mdView = this.app.workspace.getActiveViewOfType(import_obsidian.MarkdownView);
    container.empty();
    container.createEl("p", { text: mdView == null ? void 0 : mdView.editor.getValue() });
  }
  async onClose() {
  }
};

// plugins/16-sample-view/main.ts
var SamplePlugin = class extends import_obsidian2.Plugin {
  async onload() {
    this.registerView(
      VIEW_TYPE_SAMPLE,
      (leaf) => new SampleView(leaf)
    );
    this.addRibbonIcon("apple", "Activate view", () => {
      this.activateView();
    });
  }
  async onunload() {
  }
  async activateView() {
    const { workspace } = this.app;
    let leaf = null;
    const leaves = workspace.getLeavesOfType(VIEW_TYPE_SAMPLE);
    if (leaves.length > 0) {
      leaf = leaves[0];
    } else {
      leaf = workspace.getRightLeaf(false);
      await leaf.setViewState({ type: VIEW_TYPE_SAMPLE, active: true });
    }
    workspace.revealLeaf(leaf);
  }
};
