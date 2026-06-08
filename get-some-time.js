function firstDayWeek(week, year) {
    const jan1 = new Date(`${year}-01-01T00:00:00Z`)
    const dow = jan1.getUTCDay()
    const deltaToMonday = (dow + 6) % 7
    const mondayWeek1 = new Date(jan1)
    mondayWeek1.setUTCDate(jan1.getUTCDate() - deltaToMonday)

    let result = new Date(mondayWeek1)
    result.setUTCDate(mondayWeek1.getUTCDate() + (week - 1) * 7)

    if (week === 1 && mondayWeek1.getUTCFullYear() < Number(year)) {
        result = jan1
    }

    const dd = String(result.getUTCDate()).padStart(2, "0")
    const mm = String(result.getUTCMonth() + 1).padStart(2, "0")
    const yyyy = String(result.getUTCFullYear()).padStart(4, "0")
    return `${dd}-${mm}-${yyyy}`
}