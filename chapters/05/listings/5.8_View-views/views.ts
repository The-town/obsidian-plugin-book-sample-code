import { ItemView, MarkdownView, WorkspaceLeaf } from 'obsidian';

export const VIEW_TYPE_SAMPLE = 'sample-view';

export class SampleView extends ItemView {
  constructor(leaf: WorkspaceLeaf) {
    super(leaf);
  }

  getViewType() {
    return VIEW_TYPE_SAMPLE;
  }

  getDisplayText() {
    return 'Sample view';
  }

  async onOpen() {
    const container = this.contentEl;
    const mdView = this.app.workspace.getActiveViewOfType(MarkdownView);
    
    container.empty();
    container.createEl('p', { text: mdView?.editor.getValue()});
  }

  async onClose() {
  }
}
