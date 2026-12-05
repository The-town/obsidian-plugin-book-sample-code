import { Plugin, Notice } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.addCommand({
        id: 'sample',
        name: 'Sample',
        callback: () => {
            new Notice("Command");
            
            const my_notice =new Notice('');
            my_notice.messageEl.createEl('h1', {text: 'Command'});
            my_notice.messageEl.createEl('p', {text: 'Hello, world!'});
        }
    });
  }
}
