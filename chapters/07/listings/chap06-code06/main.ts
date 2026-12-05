import { Plugin } from 'obsidian';


interface UpdateDates {
    update_dates: string[];
}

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
            this.app.workspace.on('editor-change', () => {;
                this.updateStatusBar();
            })
        );

        this.updateStatusBar();
    }

    private updateStatusBar(): void {
        const file = this.app.workspace.getActiveFile();
        const formatted = moment(file?.stat.mtime).format('YYYY-MM-DD HH:mm');
        this.saveUpdateDates(file?.path ?? '', formatted);
        this.statusBarItemEl.setText(`更新: ${formatted} 更新回数: ${this.getUpdateNum(file?.path ?? '')}`);
    }

    private saveUpdateDates(file_path: string, update_date: string): void {
        const key = file_path;
        const data: UpdateDates = this.app.loadLocalStorage(key) ?? {update_dates: []};

        if (data.update_dates.includes(update_date)) {
            return;
        }

        data.update_dates.push(update_date);
        this.app.saveLocalStorage(key, data);
    }

    private getUpdateNum(file_path: string): number {
        const update_dates: UpdateDates = this.app.loadLocalStorage(file_path)
        return update_dates?.['update_dates'].length ?? 0;
    }
}
