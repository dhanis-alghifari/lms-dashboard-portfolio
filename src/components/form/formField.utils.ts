export const FIELD_BOX_STYLES =
  'border-input bg-main text-foreground w-full rounded-md border text-sm transition-colors';

export const FIELD_STATE_STYLES =
  'aria-invalid:border-error focus-visible:border-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50';

export function getFieldMessageId(id: string) {
  return `${id}-message`;
}
