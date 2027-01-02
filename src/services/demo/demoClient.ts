import type { ApiClient } from '../api';
import { ApiError } from '../apiError';
import { assignmentRoutes } from './assignments.demo';
import { courseContentRoutes } from './courseContent.demo';
import { courseRoutes } from './courses.demo';
import type { DemoMethod } from './demoRouter';
import { liveSessionRoutes } from './liveSessions.demo';
import { mentorRoutes } from './mentors.demo';
import { organizationRoutes } from './organizations.demo';
import { studentRoutes } from './students.demo';

const RESPONSE_DELAY_MS = 150;
const routes = [
  ...organizationRoutes,
  ...studentRoutes,
  ...mentorRoutes,
  ...courseRoutes,
  ...courseContentRoutes,
  ...liveSessionRoutes,
  ...assignmentRoutes,
];

async function send(method: DemoMethod, path: string, body?: string): Promise<unknown> {
  await new Promise((resolve) => setTimeout(resolve, RESPONSE_DELAY_MS));
  const [pathname, search] = path.split('?');
  for (const { method: routeMethod, pattern, handle } of routes) {
    const match = routeMethod === method ? pattern.exec(pathname) : null;
    if (match) {
      const response = handle({
        params: match.slice(1),
        query: new URLSearchParams(search),
        body: body ? JSON.parse(body) : undefined,
      });
      return structuredClone(response);
    }
  }
  throw new ApiError(404);
}

export const demoClient: ApiClient = {
  get: (path) => send('GET', path),
  post: async (path, body) => {
    await send('POST', path, body);
  },
  patch: async (path, body) => {
    await send('PATCH', path, body);
  },
  delete: async (path) => {
    await send('DELETE', path);
  },
};
