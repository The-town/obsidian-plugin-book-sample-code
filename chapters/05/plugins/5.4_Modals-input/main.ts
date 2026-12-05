import { App, Modal, Plugin, Setting, Notice} from 'obsidian';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.addCommand({
      id: 'display-modal',
      name: 'Display modal',
      callback: () => {
        new SampleModal(this.app).open();
      },
    });
  }
}

export class SampleModal extends Modal {
  constructor(app: App) {
    super(app);
    this.setTitle('サンプル');
    this.setContent('これはサンプルモーダルです。');

    new Setting(this.contentEl)
      .setName('入力欄')
      .addText(t => {})
    }
}
