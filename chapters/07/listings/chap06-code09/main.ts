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
