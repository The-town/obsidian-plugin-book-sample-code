import { Plugin } from 'obsidian';


export default class TimelinePlugin extends Plugin {
    private statusBarItemEl!: HTMLElement;

    async onload() {
        this.statusBarItemEl = this.addStatusBarItem();

        this.registerEvent(
            this.app.workspace.on('active-leaf-change', () => {
                this.updateStatusBar();
            })
        );
        this.registerEvent(
            this.app.workspace.on('editor-change', () => {
                this.updateStatusBar();
            })
        );

        this.updateStatusBar();
    }

    private updateStatusBar(): void {
        const file = this.app.workspace.getActiveFile();
        const formatted = moment(file?.stat.mtime).format('YYYY-MM-DD HH:mm');
        this.statusBarItemEl.setText(`更新: ${formatted}`);
    }
}
