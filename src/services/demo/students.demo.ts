import { z } from 'zod';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { createDemoId } from './demoId';
import { matchesText, paginate, parseBody, route } from './demoRouter';
import { organizationsSeed } from './seed/organizations.seed';
import { getFinishedSessions } from './liveSessions.demo';
import { buildInvitation, invitationsSeed, studentsSeed } from './seed/students.seed';

const { ORGANIZATIONS, STUDENTS, STUDENT_INVITATIONS } = API_ENDPOINTS;

let students = [...studentsSeed];
let invitations = [...invitationsSeed];

const invitationBody = z.object({ email: z.email(), organizationId: z.number() });
const studentStatusBody = z.object({
  learningStatus: z.enum(['ongoing', 'published', 'unpublished']),
});

function isInCohort(organizationId: string, query: URLSearchParams) {
  const cohort = query.get('organizationId');
  return !cohort || cohort === organizationId;
}

function listStudents(query: URLSearchParams) {
  const rows = students.filter(
    (student) =>
      isInCohort(student.organization.id, query) &&
      matchesText(query, student.firstName, student.lastName, student.email, student.code)
  );
  return paginate(rows, query);
}

function updateStudentStatus(studentId: string, body: unknown) {
  if (!students.some(({ id }) => id === studentId)) throw new ApiError(404);
  const changes = parseBody(studentStatusBody, body);
  students = students.map((student) =>
    student.id === studentId ? { ...student, ...changes } : student
  );
}

const MINUTE_MS = 60 * 1000;

// Each pattern lists the minutes a student was in the meeting. They repeat in a fixed order,
// so the same student always has the same record.
const ATTENDANCE_PATTERNS = [
  [[0, 120]],
  [
    [5, 60],
    [65, 118],
  ],
  [],
  [[2, 119]],
  [[0, 45]],
];

function listStudentSessions(studentId: string, query: URLSearchParams) {
  const student = studentsSeed.find((item) => item.id === studentId);
  if (!student) throw new ApiError(404);
  const rows = getFinishedSessions(query.get('organizationId') ?? student.organizationId).map(
    ({ id, title, startAt, endAt }) => {
      const pattern =
        ATTENDANCE_PATTERNS[(Number(id) + Number(studentId)) % ATTENDANCE_PATTERNS.length];
      const toIso = (minute: number) =>
        new Date(Date.parse(startAt) + minute * MINUTE_MS).toISOString();
      return {
        liveSessionId: id,
        title,
        startAt,
        endAt,
        isRequired: true,
        segments: pattern.map(([from, to]) => ({ joinedAt: toIso(from), leftAt: toIso(to) })),
      };
    }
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
  route('PATCH', `${STUDENTS}/:id`, ({ params, body }) => updateStudentStatus(params[0], body)),
  route('GET', `${STUDENTS}/:id/attendances`, ({ params, query }) =>
    listStudentSessions(params[0], query)
  ),
  route('GET', STUDENT_INVITATIONS, ({ query }) => listInvitations(query)),
  route('POST', STUDENT_INVITATIONS, ({ body }) => createInvitation(body)),
  route('POST', `${STUDENT_INVITATIONS}/:id/revoke`, ({ params }) => revokeInvitation(params[0])),
];
