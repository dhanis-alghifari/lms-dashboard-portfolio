const MESSAGES: Record<number, string> = {
  400: 'Check the submitted details and try again.',
  401: 'Session expired. Please sign in again.',
  403: 'This account does not have permission for this action.',
  404: 'This record is no longer available.',
  405: 'Changes are turned off here while the dashboard is connected to the real API.',
  409: 'The record has changed or already exists. Refresh the list and try again.',
  422: 'This item is not ready to be used yet.',
};

export type FieldErrors = Record<string, string[]>;

export class ApiError extends Error {
  readonly statusCode: number;
  readonly fieldErrors: FieldErrors;

  constructor(statusCode: number, fieldErrors: FieldErrors = {}) {
    super(MESSAGES[statusCode] ?? 'Request failed. Check your connection and try again.');
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
  }
}

export function isNotFound(error: unknown) {
  return error instanceof ApiError && error.statusCode === 404;
}
