export const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_SIZE_BYTES = 2 * 1024 * 1024;
const FILE_ERROR = 'Choose a PNG, JPG or WebP up to 2 MB';

function readAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(FILE_ERROR));
    reader.readAsDataURL(file);
  });
}

export async function readImageFile(file: File) {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type) || file.size > MAX_SIZE_BYTES) {
    throw new Error(FILE_ERROR);
  }
  return readAsDataUrl(file);
}
