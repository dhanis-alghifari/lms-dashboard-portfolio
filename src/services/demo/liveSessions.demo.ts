import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { createDemoId } from './demoId';
import { matchesText, paginate, parseBody, route } from './demoRouter';
import { liveSessionsSeed } from './seed/liveSessions.seed';

const sessions = [...liveSessionsSeed];

const requiredText = (label: string) => z.string().trim().min(1, `${label} is required`);

const sessionBody = z
  .object({
    organizationId: z.number(),
    title: requiredText('title'),
    description: requiredText('description'),
    startAt: z.iso.datetime(),
    endAt: z.iso.datetime(),
  })
  .refine(({ startAt, endAt }) => endAt > startAt, {
    path: ['endAt'],
    message: 'endAt must be after startAt',
  });

export function getFinishedSessions(organizationId: string) {
  return sessions.filter(
    (session) => session.organizationId === organizationId && Date.parse(session.endAt) < Date.now()
  );
}

// Like the API, the list is empty without a cohort and starts with the newest session.
function listSessions(query: URLSearchParams) {
  const organizationId = query.get('organizationId');
  const from = query.get('startAtFrom') ?? '';
  const to = query.get('startAtTo');
  const rows = sessions
    .filter(
      (session) =>
        session.organizationId === organizationId &&
        session.startAt >= from &&
        (!to || session.startAt <= to) &&
        matchesText(query, session.title)
    )
    .sort((a, b) => b.startAt.localeCompare(a.startAt));
  return paginate(rows, query);
}

// The demo creates no Zoom meeting, so its sessions have no zoomJoinUrl.
function createSession(body: unknown) {
  const { organizationId, ...fields } = parseBody(sessionBody, body);
  const now = new Date().toISOString();
  sessions.push({
    ...fields,
    id: createDemoId(),
    organizationId: String(organizationId),
    provider: 'zoom',
    createdAt: now,
    updatedAt: now,
  });
}

function findSession(id: string) {
  const session = sessions.find((item) => item.id === id);
  if (!session) throw new ApiError(404);
  return session;
}

function updateSession(id: string, body: unknown) {
  const { organizationId, ...fields } = parseBody(sessionBody, body);
  Object.assign(findSession(id), fields, {
    organizationId: String(organizationId),
    updatedAt: new Date().toISOString(),
  });
}

function deleteSession(id: string) {
  sessions.splice(sessions.indexOf(findSession(id)), 1);
}

export const liveSessionRoutes = [
  route('GET', API_ENDPOINTS.LIVE_SESSIONS, ({ query }) => listSessions(query)),
  route('POST', API_ENDPOINTS.LIVE_SESSIONS, ({ body }) => createSession(body)),
  route('PATCH', `${API_ENDPOINTS.LIVE_SESSIONS}/:id`, ({ params, body }) =>
    updateSession(params[0], body)
  ),
  route('DELETE', `${API_ENDPOINTS.LIVE_SESSIONS}/:id`, ({ params }) => deleteSession(params[0])),
];
