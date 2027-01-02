export function formatDateTime(isoDateString?: string | null): string {
  if (!isoDateString || typeof isoDateString !== 'string') {
    return '-';
  }
  const date = new Date(isoDateString);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }
  const datePart = date.toLocaleDateString('en-CA');
  const timePart = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `${datePart} ${timePart}`;
}
