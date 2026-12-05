import { Menu, Notice, Plugin } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.addRibbonIcon('documents', 'Sample', (event) => {
      const menu = new Menu();

      menu.addItem((item) =>
        item
          .setTitle('Sample menu')
          .setIcon('documents')
          .onClick(() => {
            new Notice('Sample');
          })
      );
      menu.showAtMouseEvent(event);
    })
  }
}
