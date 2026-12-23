// Half-hour slots a visitor can pick for a callback.
const FIRST_HOUR = 9;
const LAST_HOUR = 18;

export const CONTACT_TIME_SLOTS: string[] = Array.from({ length: (LAST_HOUR - FIRST_HOUR) * 2 + 1 }, (_, i) => {
  const minutes = FIRST_HOUR * 60 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});

/** Stored form of the chosen day and time, e.g. "2026-12-24 10:30". */
export function formatContactTime(date: Date | undefined, time: string): string {
  const day = date
    ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    : "";
  return [day, time].filter(Boolean).join(" ");
}

export function parseContactTime(value: string): { date: Date | undefined; time: string } {
  const day = /(\d{4})-(\d{2})-(\d{2})/.exec(value);
  const time = /\b(\d{2}:\d{2})\b/.exec(value);
  return {
    date: day ? new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3])) : undefined,
    time: time?.[1] ?? "",
  };
}
