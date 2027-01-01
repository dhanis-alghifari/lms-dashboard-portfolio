export function formatDateTime(isoDateString?: string | null): string {
  // 1. Tangani Kasus Negatif: Data null, undefined, atau string kosong
  if (!isoDateString || typeof isoDateString !== 'string') {
    return '-';
  }
  const date = new Date(isoDateString);
  // 2. Tangani Kasus Negatif: Format teks rusak (Invalid Date)
  if (Number.isNaN(date.getTime())) {
    return '-';
  }
  // 3. Ambil Tanggal Lokal (Otomatis 2-digit tanpa padStart!) -> "2026-06-05"
  const datePart = date.toLocaleDateString('en-CA');
  // 4. Ambil Jam Lokal -> "6:02 PM"
  const timePart = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  // 5. Gabungkan keduanya: "2026-06-05 6:02 PM"
  return `${datePart} ${timePart}`;
}
