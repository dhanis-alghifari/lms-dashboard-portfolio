import { QueryClient } from '@tanstack/react-query';
import type {
  CreateStudentInvitationPayload,
  UpdateStudentStatusPayload,
} from '@/pages/Students/types/students.types';
import type { StatusPillVariantType } from '@/pages/Students/constants/students.constants';
import { API_ENDPOINTS } from './apiEndpoints';
import { useLoginStore } from '@/store/useLoginStore';

export const queryClient = new QueryClient();
const organizations = ['Cohort 1', 'Cohort 2', 'Cohort 3'].map((name, index) => ({
  id: String(index + 1),
  name,
}));

const students = ['Ari', 'Maya', 'Sam', 'Rani', 'Ben', 'Lia', 'Kai', 'Alex'].flatMap(
  (firstName, row) =>
    ['Lee', 'Hart', 'Kim', 'Park', 'Ray', 'Tan', 'Bell', 'Wong'].map((lastName, column) => {
      const index = row * 8 + column;
      return {
        id: String(index + 1),
        code: `STU-${1001 + index}`,
        firstName,
        lastName,
        email: `${firstName}.${lastName}@example.com`.toLowerCase(),
        organization: organizations[index % organizations.length],
        progressStatus: 'ongoing' as StatusPillVariantType,
      };
    })
);

function invitation(email: string, organizationId: number, time: number) {
  const organization = organizations.find((item) => item.id === String(organizationId));
  if (!organization) throw new Error('Select a valid cohort.');
  return {
    id: crypto.randomUUID(),
    email,
    organization,
    createdAt: new Date(time).toISOString(),
    expiresAt: new Date(time + 7 * 86400000).toISOString(),
    acceptedAt: null,
  };
}

const invitations = Array.from({ length: 12 }, (_, i) =>
  invitation(`learner${i + 1}@example.com`, (i % 3) + 1, Date.now() - i * 3600000)
);

function resourceId(endpoint: string, collection: string) {
  if (!endpoint.startsWith(`${collection}/`)) throw new Error('Unsupported demo action.');
  return endpoint.slice(collection.length + 1);
}

export async function clearUserSession() {
  queryClient.clear();
  useLoginStore.getState().setLogout();
}

// Preserve the response contract so the same Zod parsers and query hooks run in the demo.
export const api = {
  async get(endpoint: string) {
    const [path, search] = endpoint.split('?');
    if (path === API_ENDPOINTS.ORGANIZATIONS) {
      return { data: organizations, meta: { total: organizations.length } };
    }
    if (path !== API_ENDPOINTS.STUDENTS && path !== API_ENDPOINTS.STUDENT_INVITATIONS) {
      throw new Error('This resource is unavailable in the local demo.');
    }
    const params = new URLSearchParams(search);
    const cohort = params.get('organizationId');
    const query = params.get('query')?.trim().toLowerCase() ?? '';
    const offset = Number(params.get('offset') ?? 0);
    const limit = Number(params.get('limit') ?? 10);
    const rows = path === API_ENDPOINTS.STUDENTS ? students : invitations;
    const matches = rows.filter((row) => {
      const name = 'firstName' in row ? `${row.firstName} ${row.lastName}` : '';
      return (!cohort || cohort === row.organization.id) &&
        `${name} ${row.email}`.toLowerCase().includes(query);
    });
    return { data: matches.slice(offset, offset + limit), meta: { total: matches.length } };
  },

  async post(path: string, payload: CreateStudentInvitationPayload) {
    if (path !== API_ENDPOINTS.STUDENT_INVITATIONS) throw new Error('Unsupported demo action.');
    const email = payload.email.trim().toLowerCase();
    if (invitations.some((item) => item.email === email)) {
      throw new Error('An invitation is already pending for this email.');
    }
    const entry = invitation(email, payload.organizationId, Date.now());
    invitations.unshift(entry);
    return entry;
  },

  async patch(endpoint: string, payload: UpdateStudentStatusPayload) {
    const id = resourceId(endpoint, API_ENDPOINTS.STUDENTS);
    const index = students.findIndex((item) => item.id === id);
    if (index === -1) throw new Error('This student no longer exists.');
    students[index] = { ...students[index], progressStatus: payload.status };
    return students[index];
  },

  async delete(endpoint: string) {
    const id = resourceId(endpoint, API_ENDPOINTS.STUDENT_INVITATIONS);
    const index = invitations.findIndex((item) => item.id === id);
    if (index === -1) throw new Error('This invitation no longer exists.');
    invitations.splice(index, 1);
    return null;
  },
};
