
export default class TimelinePlugin extends Plugin {
    private statusBarItemEl!: HTMLElement;

    async onload() {
        // 省略
        this.registerMarkdownPostProcessor((element, ctx) => {
            this.applyStaleContent(element);
        });
    }

    //省略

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
