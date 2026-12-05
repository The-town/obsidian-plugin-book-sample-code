import {MarkdownView, Plugin, Editor} from 'obsidian';

// Remember to rename these classes and interfaces!

export default class MySamplePlugin extends Plugin {

    async onload() {
        this.addCommand({
            id: 'sample',
            name: 'Sample',
            editorCallback: (editor: Editor, view: MarkdownView ) => {
                editor.setValue("Sample Command");
            }
        });
    }
}
