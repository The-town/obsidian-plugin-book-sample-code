private saveUpdateDates(file_path: string, update_date: string): void {
    const key = file_path;
    const data: UpdateDates = this.app.loadLocalStorage(key) ?? {update_dates: []};

    if (data.update_dates.includes(update_date)) {
        return;
    }

    data.update_dates.push(update_date);
    this.app.saveLocalStorage(key, data);
}
