private getNotesForDate(date: Date): TFile[] {
    const files = this.app.vault.getMarkdownFiles();

    const one_year_ago = moment(new Date().setFullYear(date.getFullYear() - 1)).format('YYYY-MM-DD');
    
    const notes = files.filter(file => {
        const cdate = moment(file?.stat.ctime).format('YYYY-MM-DD');
        return cdate === one_year_ago;
    });

    return notes;
}
