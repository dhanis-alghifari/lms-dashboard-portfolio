import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { createDemoId } from './demoId';
import { matchesText, paginate, parseBody, route } from './demoRouter';
import { organizationsSeed } from './seed/organizations.seed';
import { buildInvitation, invitationsSeed, studentsSeed } from './seed/students.seed';

const { ORGANIZATIONS, STUDENTS, STUDENT_INVITATIONS } = API_ENDPOINTS;

let invitations = [...invitationsSeed];

const invitationBody = z.object({ email: z.email(), organizationId: z.number() });

function isInCohort(organizationId: string, query: URLSearchParams) {
  const cohort = query.get('organizationId');
  return !cohort || cohort === organizationId;
}

function listStudents(query: URLSearchParams) {
  const rows = studentsSeed.filter(
    (student) =>
      isInCohort(student.organization.id, query) &&
      matchesText(query, student.firstName, student.lastName, student.email, student.code)
  );
  return paginate(rows, query);
}

function listInvitations(query: URLSearchParams) {
  const rows = invitations.filter(
    (invitation) =>
      isInCohort(invitation.organization.id, query) &&
      matchesText(query, invitation.email) &&
      Date.parse(invitation.expiresAt) > Date.now()
  );
  return paginate(rows, query);
}

function createInvitation(body: unknown) {
  const { email, organizationId } = parseBody(invitationBody, body);
  const organization = organizationsSeed.find((item) => item.id === String(organizationId));
  if (!organization) throw new ApiError(400, { organizationId: ['Select a valid cohort'] });
  const normalizedEmail = email.toLowerCase();
  const isTaken =
    invitations.some((item) => item.email === normalizedEmail) ||
    studentsSeed.some((item) => item.email === normalizedEmail);
  if (isTaken) throw new ApiError(409);
  invitations = [
    buildInvitation(createDemoId(), normalizedEmail, organization, Date.now()),
    ...invitations,
  ];
}

function revokeInvitation(id: string) {
  if (!invitations.some((item) => item.id === id)) throw new ApiError(404);
  invitations = invitations.filter((item) => item.id !== id);
}

export const studentRoutes = [
  route('GET', ORGANIZATIONS, ({ query }) => paginate(organizationsSeed, query)),
  route('GET', STUDENTS, ({ query }) => listStudents(query)),
  route('GET', STUDENT_INVITATIONS, ({ query }) => listInvitations(query)),
  route('POST', STUDENT_INVITATIONS, ({ body }) => createInvitation(body)),
  route('POST', `${STUDENT_INVITATIONS}/:id/revoke`, ({ params }) => revokeInvitation(params[0])),
];
