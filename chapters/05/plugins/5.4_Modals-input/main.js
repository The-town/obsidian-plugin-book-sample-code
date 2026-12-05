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

// plugins/09-modal-input/main.ts
var main_exports = {};
__export(main_exports, {
  SampleModal: () => SampleModal,
  default: () => SamplePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var SamplePlugin = class extends import_obsidian.Plugin {
  async onload() {
    this.addCommand({
      id: "display-modal",
      name: "Display modal",
      callback: () => {
        new SampleModal(this.app).open();
      }
    });
  }
};
var SampleModal = class extends import_obsidian.Modal {
  constructor(app) {
    super(app);
    this.setTitle("\u30B5\u30F3\u30D7\u30EB");
    this.setContent("\u3053\u308C\u306F\u30B5\u30F3\u30D7\u30EB\u30E2\u30FC\u30C0\u30EB\u3067\u3059\u3002");
    new import_obsidian.Setting(this.contentEl).setName("\u5165\u529B\u6B04").addText((t) => {
    });
  }
};
