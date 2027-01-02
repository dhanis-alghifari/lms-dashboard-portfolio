import { z } from 'zod';
import { createDemoId } from './demoId';
import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { paginate, parseBody, route } from './demoRouter';
import { mentorsSeed, type DemoMentor } from './seed/mentors.seed';

const { MENTORS } = API_ENDPOINTS;

const mentors = mentorsSeed.map((mentor) => ({ ...mentor }));
const requiredText = z.string().trim().min(1);
const imageUrl = z.union([
  z.url({ protocol: /^https$/ }),
  z.string().regex(/^(\/\w|data:image\/(svg\+xml,|(png|jpeg|webp);base64,)).+/),
]);
const mentorBody = z.object({
  firstName: requiredText,
  lastName: z.string().trim().nullish(),
  title: requiredText,
  companyLogoUrl: imageUrl,
  shortDescription: requiredText,
  longDescription: requiredText,
  avatarUrl: imageUrl,
  expertises: z.array(requiredText).optional(),
});

const mentorChanges = mentorBody.partial();

export function findMentor(mentorId: string) {
  const mentor = mentors.find((item) => item.id === mentorId);
  if (!mentor) throw new ApiError(404);
  return mentor;
}

function toMentorResponse({ expertises, ...mentor }: DemoMentor) {
  return expertises.length ? { ...mentor, expertises } : mentor;
}

export const mentorRoutes = [
  route('PATCH', `${MENTORS}/:mentorId`, ({ params, body }) => {
    const mentor = findMentor(params[0]);
    const changes = parseBody(mentorChanges, body);
    Object.assign(mentor, changes, { updatedAt: new Date().toISOString() });
  }),
  route('DELETE', `${MENTORS}/:mentorId`, ({ params }) => {
    mentors.splice(mentors.indexOf(findMentor(params[0])), 1);
  }),
  route('POST', MENTORS, ({ body }) => {
    const fields = parseBody(mentorBody, body);
    const now = new Date().toISOString();
    mentors.unshift({
      ...fields,
      lastName: fields.lastName ?? null,
      expertises: fields.expertises ?? [],
      id: createDemoId(),
      createdAt: now,
      updatedAt: now,
    });
  }),
  route('GET', MENTORS, ({ query }) => ({
    data: paginate(mentors, query).data.map(toMentorResponse),
  })),
  route('GET', `${MENTORS}/:mentorId`, ({ params }) => ({
    data: toMentorResponse(findMentor(params[0])),
  })),
];
