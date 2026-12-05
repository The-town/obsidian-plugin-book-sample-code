export default class TimelinePlugin extends Plugin {
    private statusBarItemEl!: HTMLElement;

    async onload() {
        ...
        this.addCommand({
            id: 'display-timeline-modal',
            name: 'one year ago',
            callback: () => {
              new TimelineModal(this.app).open();
          },
        });
    }
    ...
}
