import {MarkdownView, Plugin} from 'obsidian';

export default class MySamplePlugin extends Plugin {
    async onload() {
        this.addRibbonIcon('apple', 'Sample ribbon', () => {
            const mdView = this.app.workspace.getActiveViewOfType(MarkdownView);
            mdView?.editor.replaceRange(`行の合計数：${mdView?.editor.lineCount().toString()}`, mdView?.editor.getCursor());
        })
    }
}
