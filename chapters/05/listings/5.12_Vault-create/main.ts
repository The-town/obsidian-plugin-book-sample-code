import { Plugin } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.app.vault.create('hogehoge', 'createで作成しました。');
  }
}
