function pad(value: number) {
    return String(value).padStart(2, "0");
}

export function formatUserDate(value?: string | number | null) {
    if (value === undefined || value === null || value === "") return "--";

    if (typeof value === "string") {
        const parts = value.match(
            /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T\s](\d{1,2}):(\d{2})(?::(\d{2}))?)?/,
        );
        if (parts) {
            const [, year, month, day, hour = "0", minute = "0", second = "0"] = parts;
            return `${year}-${pad(Number(month))}-${pad(Number(day))} ${pad(Number(hour))}:${minute}:${second}`;
        }
    }

    const timestamp =
        typeof value === "number" && Math.abs(value) < 100_000_000_000
            ? value * 1000
            : new Date(value).getTime();
    const date = new Date(timestamp);
    if (Number.isNaN(date.getTime())) return String(value);

    return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())}`;
}