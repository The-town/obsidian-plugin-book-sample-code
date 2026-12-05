import { Plugin, Notice } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.registerInterval(window.setInterval(() => {
        new Notice('setInterval');
    }, 1000));
  }
}
