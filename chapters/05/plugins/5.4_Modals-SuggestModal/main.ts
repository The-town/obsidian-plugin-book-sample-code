import { SuggestModal, Plugin, Setting, Notice} from 'obsidian';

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

export class SampleModal extends SuggestModal<MY_LIST> {
  getSuggestions(query: string): MY_LIST[] {
    return MY_LIST.filter((mylist) =>
      mylist.a.includes(query)
    );
  }

  renderSuggestion(mylist: MY_LIST, el: HTMLElement) {
    el.createEl('h1', { text: mylist.a });
    el.createEl('div', { text: mylist.b });
  }

  onChooseSuggestion(mylist: MY_LIST) {
    new Notice(`${mylist.a}が選択されました。`);
  }
}
