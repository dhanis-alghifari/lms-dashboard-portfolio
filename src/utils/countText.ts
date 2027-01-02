export function countText(text: string) {
  return {
    characters: text.replace(/\n/g, '').length,
    words: text.split(/\s+/).filter(Boolean).length,
  };
}
