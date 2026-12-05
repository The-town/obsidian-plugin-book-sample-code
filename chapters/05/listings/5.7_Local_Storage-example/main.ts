import { Plugin } from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.app.saveLocalStorage('hogehoge', {hugahuga: 'huga'});
    console.log(this.app.loadLocalStorage('hogehoge'));
  }
}
