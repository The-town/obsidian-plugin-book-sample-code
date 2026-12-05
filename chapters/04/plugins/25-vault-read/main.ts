import { Plugin } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    const sample_file = this.app.vault.getFileByPath('hogehoge');
    console.log(this.app.vault.read(sample_file));
  }
}
