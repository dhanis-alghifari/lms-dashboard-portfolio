import { z } from 'zod';
import { ApiError, type FieldErrors } from '../apiError';

export type DemoMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export interface DemoRequest {
  params: string[];
  query: URLSearchParams;
  body: unknown;
}

export interface DemoRoute {
  method: DemoMethod;
  pattern: RegExp;
  handle: (request: DemoRequest) => unknown;
}

// Turns "/v1/courses/:id" into a pattern that captures one path segment per parameter.
export function route(
  method: DemoMethod,
  path: string,
  handle: (request: DemoRequest) => unknown
): DemoRoute {
  return { method, pattern: new RegExp(`^${path.replace(/:\w+/g, '([^/]+)')}$`), handle };
}

export function parseBody<T>(schema: z.ZodType<T>, body: unknown): T {
  const result = schema.safeParse(body);
  if (result.success) return result.data;
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0] ?? 'form');
    errors[field] = [...(errors[field] ?? []), issue.message];
  }
  throw new ApiError(400, errors);
}

export function paginate<T>(rows: T[], query: URLSearchParams) {
  const offset = Number(query.get('offset') ?? 0);
  const limit = Number(query.get('limit') ?? 10);
  return { data: rows.slice(offset, offset + limit), meta: { total: rows.length } };
}

export function matchesText(query: URLSearchParams, ...values: string[]) {
  const text = query.get('query')?.trim().toLowerCase() ?? '';
  return values.join(' ').toLowerCase().includes(text);
}
