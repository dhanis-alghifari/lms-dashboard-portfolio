// Classes run on Jakarta time (WIB, UTC+7 all year), whatever timezone the browser uses.
const WIB_TIME_ZONE = 'Asia/Jakarta';

const dateKeyFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: WIB_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const timeFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: WIB_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
});

const longDateFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: WIB_TIME_ZONE,
  weekday: 'short',
  month: 'short',
  day: '2-digit',
  year: 'numeric',
});

/** "2026-08-03T12:00:00Z" becomes "2026-08-03". */
export function toWibDateKey(iso: string): string {
  return dateKeyFormat.format(new Date(iso));
}

/** "2026-08-03T12:00:00Z" becomes "07:00 PM". */
export function formatWibTime(iso: string): string {
  return timeFormat.format(new Date(iso));
}

/** "2026-08-03T12:00:00Z" becomes "Mon, Aug 03, 2026". */
export function formatWibLongDate(iso: string): string {
  return longDateFormat.format(new Date(iso));
}

/** Reads a datetime-local value such as "2026-08-03T19:00" as Jakarta time. */
export function wibInputToIso(value: string): string {
  return new Date(`${value}:00+07:00`).toISOString();
}

/** The first and last instant of a range of Jakarta dates, both given as YYYY-MM-DD. */
export function getWibRange(firstDateKey: string, lastDateKey: string) {
  return {
    from: new Date(`${firstDateKey}T00:00:00.000+07:00`).toISOString(),
    to: new Date(`${lastDateKey}T23:59:59.999+07:00`).toISOString(),
  };
}

export function getWibToday(): string {
  return toWibDateKey(new Date().toISOString());
}
