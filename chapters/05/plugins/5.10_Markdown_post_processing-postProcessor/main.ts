import { Plugin } from 'obsidian';

const CODE: Record<string, string> = {
  ':pjcode:': '0090012'
};

export default class SamplePlugin extends Plugin {
  async onload() {
    this.registerMarkdownPostProcessor((element, context) => {
      const codeblocks = element.findAll('code');

      for (let codeblock of codeblocks) {
        const text = codeblock.innerText.trim();
        if (text[0] === ':' && text[text.length - 1] === ':') {
          const codeEl = codeblock.createEl('div', { text: CODE[text] ?? text});
          codeblock.replaceWith(codeEl);
        }
      }
    });
  }
}
