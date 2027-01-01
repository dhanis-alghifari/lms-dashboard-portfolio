export type QueryParamValue = string | number | boolean | null | undefined;

export interface QueryParams {
  [parameterName: string]: QueryParamValue;
}

export function createQueryParams(params: QueryParams): string {
  const searchParams = new URLSearchParams();

  for (const [name, value] of Object.entries(params)) {
    const isEmpty = value === undefined || value === null || value === '';

    if (isEmpty) {
      continue;
    }

    searchParams.set(name, String(value));
  }

  return searchParams.toString();
}
