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

const inputTimeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: WIB_TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
});

const monthFormat = new Intl.DateTimeFormat('en-US', { timeZone: WIB_TIME_ZONE, month: 'long' });

const longDateFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: WIB_TIME_ZONE,
  weekday: 'short',
  month: 'short',
  day: '2-digit',
  year: 'numeric',
});

export function toWibDateKey(iso: string): string {
  return dateKeyFormat.format(new Date(iso));
}

export function formatWibTime(iso: string): string {
  return timeFormat.format(new Date(iso));
}

export function formatWibLongDate(iso: string): string {
  return longDateFormat.format(new Date(iso));
}

export function isoToWibInput(iso: string): string {
  return `${toWibDateKey(iso)}T${inputTimeFormat.format(new Date(iso))}`;
}

function getOrdinal(day: number): string {
  const isTeen = day > 10 && day < 14;
  return `${day}${(!isTeen && ['', 'st', 'nd', 'rd'][day % 10]) || 'th'}`;
}

export function formatWibInput(value: string, hasTime = true): string {
  const iso = wibInputToIso(value);
  const [year, , day] = value.slice(0, 10).split('-').map(Number);
  const date = `${monthFormat.format(new Date(iso))} ${getOrdinal(day)}, ${year}`;
  return hasTime ? `${date} - ${formatWibTime(iso)}` : date;
}

export function wibInputToIso(value: string): string {
  return new Date(`${value}:00+07:00`).toISOString();
}

export function getWibRange(firstDateKey: string, lastDateKey: string) {
  return {
    from: new Date(`${firstDateKey}T00:00:00.000+07:00`).toISOString(),
    to: new Date(`${lastDateKey}T23:59:59.999+07:00`).toISOString(),
  };
}

export function getWibToday(): string {
  return toWibDateKey(new Date().toISOString());
}

export function formatWibDateTime(iso: string): string {
  const time = formatWibTime(iso).replace(/^0/, '').toLowerCase();
  return `${formatWibLongDate(iso)} - ${time}`;
}

export function formatDaysBetween(fromIso: string, toIso: string): string {
  const start = Date.parse(toWibDateKey(fromIso));
  const end = Date.parse(toWibDateKey(toIso));
  const days = (end - start) / (24 * 60 * 60 * 1000);
  return `${days} ${days === 1 ? 'day' : 'days'} duration`;
}
