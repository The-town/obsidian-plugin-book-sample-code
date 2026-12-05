import { Plugin } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    const sample = this.addStatusBarItem();
    sample.createEl('button', { text: 'Hogehoge' });
    sample.createEl('span', { text: 'Hugahuga' });
  }
}
