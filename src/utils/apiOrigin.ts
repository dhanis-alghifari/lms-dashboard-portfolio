export function parseApiOrigin(value?: string) {
  const origin = value?.trim().replace(/\/$/, '');
  if (!origin?.startsWith('https://') || !URL.canParse(origin)) return null;
  const url = new URL(origin);
  return url.origin === origin && !url.hostname.includes('*') ? origin : null;
}
