import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { ApiError } from '@/services/apiError';

/** Shows API validation messages under the matching inputs. Returns false when none matched. */
export function applyFieldErrors<T extends FieldValues>(
  error: unknown,
  fieldNames: Path<T>[],
  setError: UseFormSetError<T>
): boolean {
  if (!(error instanceof ApiError)) return false;
  const matched = fieldNames.filter((name) => error.fieldErrors[name]?.length);
  matched.forEach((name) => setError(name, { message: error.fieldErrors[name][0] }));
  return matched.length > 0;
}
