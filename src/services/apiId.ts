import * as z from 'zod';

export const apiIdSchema = z.string().regex(/^[1-9][0-9]{0,18}$/);

export function buildApiBody(
  fields: Record<string, unknown>,
  ids: Record<string, string | string[]> = {}
): string {
  const toDigits = (id: string) => apiIdSchema.parse(id);
  const idEntries = Object.entries(ids).map(([name, id]) => {
    const digits = Array.isArray(id) ? `[${id.map(toDigits).join(',')}]` : toDigits(id);
    return `${JSON.stringify(name)}:${digits}`;
  });
  const fieldEntries = Object.entries(fields)
    .filter(([, value]) => value !== undefined)
    .map(([name, value]) => `${JSON.stringify(name)}:${JSON.stringify(value)}`);
  return `{${[...idEntries, ...fieldEntries].join(',')}}`;
}
