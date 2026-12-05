import { Plugin } from 'obsidian';
import { TFile, SuggestModal } from 'obsidian';


interface UpdateDates {
    update_dates: string[];
}

interface TimelineNoteItem {
    title: string;
    path: string;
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
        this.addCommand({
            id: 'display-timeline-modal',
            name: 'one year ago',
            callback: () => {
              new TimelineModal(this.app).open();
          },
        });
        this.registerMarkdownPostProcessor((element, ctx) => {
            this.applyStaleContent(element);
        });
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

    private applyStaleContent(element: HTMLElement){
        const STALE_NOTE_ID = ':stale_note:';
        const file_mdate = moment(this.app.workspace.getActiveFile()?.stat?.mtime).format('YYYY-MM-DD');
        const one_year_ago = moment(new Date().setFullYear(new Date().getFullYear()-1)).format('YYYY-MM-DD')
        
        const codeblocks = element.findAll('code');
        for (let codeblock of codeblocks) {
            const text = codeblock.innerText.trim();
            if (text === STALE_NOTE_ID) {
                if (file_mdate > one_year_ago) {
                    const codeEl = codeblock.createEl('div', { text: ''});
                    codeblock.replaceWith(codeEl);
                    return;
                }
                const codeEl = codeblock.createEl('div', { text: 'これは1年以上前に書いたノートです。', cls: 'stale-note' });
                codeblock.replaceWith(codeEl);
            }
        }
    }
}

export class TimelineModal extends SuggestModal<TimelineNoteItem> {
    private timelineNoteItems: TimelineNoteItem[] = [];

    constructor(app: App) {
        super(app);
        const notes = this.getNotesForDate(new Date());
        for (const note of notes) {
            this.timelineNoteItems.push({
                title: note.basename,
                path: note.path
            });
        }
    }

    getSuggestions(query: string): TimelineNoteItem[] {
      return this.timelineNoteItems.filter((note: TimelineNoteItem) =>
        note.title.includes(query)
      );
    }
  
    renderSuggestion(note: TimelineNoteItem, el: HTMLElement) {
      el.createEl('h1', { text: note.title });
    }
  
    onChooseSuggestion(note: TimelineNoteItem) {
      this.app.workspace.openLinkText(note.title, note.path);
    }
  
    private getNotesForDate(date: Date): TFile[] {
        const files = this.app.vault.getMarkdownFiles();

        const one_year_ago = moment(new Date().setFullYear(date.getFullYear()-1)).format('YYYY-MM-DD');
        
        const notes = files.filter(file => {
            const cdate = moment(file?.stat.ctime).format('YYYY-MM-DD');
            return cdate === one_year_ago;
        });

        return notes;
    }
}
