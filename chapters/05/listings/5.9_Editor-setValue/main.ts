import {MarkdownView, Plugin} from 'obsidian';

export default class MySamplePlugin extends Plugin {
    async onload() {
        this.addRibbonIcon('apple', 'Sample ribbon', () => {
            const mdView = this.app.workspace.getActiveViewOfType(MarkdownView);
            mdView?.editor.setValue('hogehoge');
        })
    }
}
