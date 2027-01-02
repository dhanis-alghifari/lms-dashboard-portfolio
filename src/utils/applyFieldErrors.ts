import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { ApiError } from '@/services/apiError';

export function applyFieldErrors<FormValues extends FieldValues>(
  error: unknown,
  fieldNames: Path<FormValues>[],
  setError: UseFormSetError<FormValues>
): boolean {
  if (!(error instanceof ApiError)) return false;
  const matched = fieldNames.filter((name) => error.fieldErrors[name]?.length);
  matched.forEach((name) => setError(name, { message: error.fieldErrors[name][0] }));
  return matched.length > 0;
}
