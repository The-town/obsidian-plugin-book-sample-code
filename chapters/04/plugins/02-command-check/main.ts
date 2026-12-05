import {Notice, Plugin} from 'obsidian';

// Remember to rename these classes and interfaces!

export default class MySamplePlugin extends Plugin {

    async onload() {
        this.addCommand({
            id: 'sample',
            name: 'Sample',
            checkCallback: (checking: boolean) => {
                const is_check = true;

                if (is_check) {
                    if (!checking) {
                        new Notice("After check");
                    }
                    new Notice("Before check")
                    return true;
                }

                return false;
                
            }
        });
    }
}
