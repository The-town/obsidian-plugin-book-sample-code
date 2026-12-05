import { TFile, SuggestModal } from 'obsidian';


interface TimelineNoteItem {
    title: string;
    path: string;
}


export class TimelineModal extends SuggestModal<TimelineNoteItem> {
    private timelineNoteItems: TimelineNoteItem[] = [];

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
}
