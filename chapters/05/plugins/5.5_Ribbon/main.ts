import { Plugin, Notice } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.addRibbonIcon('apple', 'Sample ribbon', () => {
      new Notice('This is sample!');
    });
  }
}
