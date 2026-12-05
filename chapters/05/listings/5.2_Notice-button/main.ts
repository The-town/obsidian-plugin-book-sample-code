import { Plugin, Notice } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.addCommand({
        id: 'sample',
        name: 'Sample',
        callback: () => {
            
            const my_notice =new Notice('');
            my_notice.messageEl.createEl('h1', {text: 'Command'});
            my_notice.messageEl.createEl('button', {text: 'click'}, (el:HTMLButtonElement) => {
                el.addEventListener('click', () => {
                    new Notice('Clicked');
                });
            });
        }
    });
  }
}
