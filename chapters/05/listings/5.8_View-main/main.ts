import { Plugin, WorkspaceLeaf } from 'obsidian';
import { SampleView, VIEW_TYPE_SAMPLE } from './view';

export default class SamplePlugin extends Plugin {
  async onload() {
    this.registerView(
      VIEW_TYPE_SAMPLE,
      (leaf) => new SampleView(leaf)
    );

    this.addRibbonIcon('apple', 'Activate view', () => {
      this.activateView();
    });
  }

  async onunload() {
  }

  async activateView() {
    const { workspace } = this.app;

    let leaf: WorkspaceLeaf | null = null;
    const leaves = workspace.getLeavesOfType(VIEW_TYPE_SAMPLE);

    if (leaves.length > 0) {
      leaf = leaves[0];
    } else {
      leaf = workspace.getRightLeaf(false);
      await leaf.setViewState({ type: VIEW_TYPE_SAMPLE, active: true });
    }

    workspace.revealLeaf(leaf);
  }
}
