import { Notice, Plugin } from 'obsidian';

export default class MySamplePlugin extends Plugin {
  async onload() {
    this.registerEvent(
      this.app.workspace.on('file-menu', (menu, file) => {
        menu.addItem((item) => {
          item
            .setTitle('Sample menu')
            .setIcon('document')
            .onClick(async () => {
              new Notice('Sample');
            });
        });
      })
    );
  }
}
