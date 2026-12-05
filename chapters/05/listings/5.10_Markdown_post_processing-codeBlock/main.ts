import { Plugin } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.registerMarkdownCodeBlockProcessor('zenkaku', (source, el, ctx) => {
      el.createEl('pre', {text: source.replaceAll('　', '全角スペース')});
    });
  };
}
