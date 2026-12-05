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

// plugins/11-fuzzy-suggest-modal/main.ts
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
var MY_LIST = [
  {
    a: "Hogehoge",
    b: "Hoge"
  },
  {
    a: "Hugahuga",
    b: "Huga"
  },
  {
    a: "Hogahoga",
    b: "Hoga"
  }
];
var SampleModal = class extends import_obsidian.FuzzySuggestModal {
  getItems() {
    return MY_LIST;
  }
  getItemText(mylist) {
    return mylist.a;
  }
  onChooseItem(mylist) {
    new import_obsidian.Notice(`${mylist.a}\u304C\u9078\u629E\u3055\u308C\u307E\u3057\u305F\u3002`);
  }
};
