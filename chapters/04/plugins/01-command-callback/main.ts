import {Notice, Plugin} from 'obsidian';


export default class MySamplePlugin extends Plugin {

    async onload() {
        this.addCommand({
            id: 'sample',
            name: 'Sample',
            callback: () => {
                new Notice("Command")
            }
        });
    }
}
