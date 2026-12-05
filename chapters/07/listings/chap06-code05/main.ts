private getUpdateNum(file_path: string): number {
    const update_dates: UpdateDates = this.app.loadLocalStorage(file_path)
    return update_dates?.['update_dates'].length ?? 0;
}
