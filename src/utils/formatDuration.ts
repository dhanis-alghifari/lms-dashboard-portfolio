export function formatDuration(totalSeconds: number | null): string {
  if (totalSeconds === null) return '-';
  const roundedSeconds = Math.round(totalSeconds);
  const hours = Math.floor(roundedSeconds / 3600);
  const minutes = Math.floor((roundedSeconds % 3600) / 60);
  const seconds = roundedSeconds % 60;

  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

export function formatModuleCount(count: number): string {
  return `${count} ${count === 1 ? 'module' : 'modules'}`;
}
