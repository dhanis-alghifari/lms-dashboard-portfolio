import { isApiMode } from './dataSource';

export interface ApiClient {
  get: (path: string) => Promise<unknown>;
  post: (path: string, body?: string) => Promise<void>;
  patch: (path: string, body: string) => Promise<void>;
  delete: (path: string) => Promise<void>;
}

async function loadClient(): Promise<ApiClient> {
  if (isApiMode) {
    return (await import('./http/httpClient')).httpClient;
  }
  return (await import('./demo/demoClient')).demoClient;
}

// Features call this single entry point and never know which source answers.
export const api: ApiClient = {
  get: async (path) => (await loadClient()).get(path),
  post: async (path, body) => (await loadClient()).post(path, body),
  patch: async (path, body) => (await loadClient()).patch(path, body),
  delete: async (path) => (await loadClient()).delete(path),
};
