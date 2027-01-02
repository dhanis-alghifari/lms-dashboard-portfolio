import { API_ENDPOINTS } from '../apiEndpoints';
import { ApiError } from '../apiError';
import { paginate, route } from './demoRouter';
import { mentorsSeed, type DemoMentor } from './seed/mentors.seed';

const { MENTORS } = API_ENDPOINTS;

export function findMentor(mentorId: string) {
  const mentor = mentorsSeed.find((item) => item.id === mentorId);
  if (!mentor) throw new ApiError(404);
  return mentor;
}

function toMentorResponse({ expertises, ...mentor }: DemoMentor) {
  return expertises.length ? { ...mentor, expertises } : mentor;
}

export const mentorRoutes = [
  route('GET', MENTORS, ({ query }) => ({
    data: paginate(mentorsSeed, query).data.map(toMentorResponse),
  })),
  route('GET', `${MENTORS}/:mentorId`, ({ params }) => ({
    data: toMentorResponse(findMentor(params[0])),
  })),
];
