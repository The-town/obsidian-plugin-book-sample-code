import { FuzzySuggestModal, Plugin, Notice} from 'obsidian';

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

interface MY_LIST {
  a: string;
  b: string;
}

const MY_LIST = [
  {
    a: 'Hogehoge',
    b: 'Hoge',
  },
  {
    a: 'Hugahuga',
    b: 'Huga'
  },
  {
    a: 'Hogahoga',
    b: 'Hoga'
  },
];

export class SampleModal extends FuzzySuggestModal<MY_LIST> {
  getItems(): MY_LIST[] {
    return MY_LIST
  }

  getItemText(mylist: MY_LIST): string {
    return mylist.a
  }

  onChooseItem(mylist: MY_LIST) {
    new Notice(`${mylist.a}が選択されました。`);
  }
}
