const VIDEO_ID = /^[\w-]{11}$/;
const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com'];

/** Returns the video id of a YouTube link, or null for playlists, other sites and plain text. */
export function getYouTubeId(value: string): string | null {
  const text = value.trim();
  if (!URL.canParse(text)) return null;
  const url = new URL(text);
  if (url.protocol !== 'https:') return null;

  const [first, second] = url.pathname.split('/').filter(Boolean);
  let id: string | null | undefined = null;
  if (url.hostname === 'youtu.be') {
    id = first;
  } else if (YOUTUBE_HOSTS.includes(url.hostname)) {
    if (first === 'watch') id = url.searchParams.get('v');
    else if (['embed', 'shorts', 'live'].includes(first)) id = second;
  }
  return id && VIDEO_ID.test(id) ? id : null;
}

/** Turns every accepted link shape into one watch URL, or null when the link is not valid. */
export function toYouTubeWatchUrl(value: string): string | null {
  const id = getYouTubeId(value);
  return id && `https://www.youtube.com/watch?v=${id}`;
}
