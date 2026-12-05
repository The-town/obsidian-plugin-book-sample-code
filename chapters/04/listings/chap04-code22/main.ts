import { Plugin } from 'obsidian';


export default class SamplePlugin extends Plugin {
    private statusBarItemEl!: HTMLElement;

    async onload() {
        this.registerEvent(
            this.app.workspace.on('<event>', () => {
                // 処理
            })
        );

        this.registerEvent(
            this.app.vault.on('<event>', () => {
                // 処理
            })
        );
    }
}
