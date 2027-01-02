import { organizationsSeed, type DemoOrganization } from './organizations.seed';

const HOUR_MS = 60 * 60 * 1000;
export const INVITATION_LIFETIME_MS = 24 * HOUR_MS;

export interface DemoInvitation {
  id: string;
  email: string;
  organization: DemoOrganization;
  createdAt: string;
  expiresAt: string;
  updatedAt: string;
  acceptedAt: string | null;
}

const FIRST_NAMES = ['Ari', 'Maya', 'Sam', 'Rani', 'Ben', 'Lia', 'Kai', 'Alex'];
const LAST_NAMES = ['Lee', 'Hart', 'Kim', 'Park', 'Ray', 'Tan', 'Bell', 'Wong'];

export type DemoLearningStatus = 'ongoing' | 'published' | 'unpublished';

export const studentsSeed = FIRST_NAMES.flatMap((firstName, row) =>
  LAST_NAMES.map((lastName, column) => {
    const index = row * LAST_NAMES.length + column;
    const organization = organizationsSeed[index % organizationsSeed.length];
    return {
      id: String(index + 1),
      code: `STU-${1001 + index}`,
      firstName,
      lastName,
      email: `${firstName}.${lastName}@example.com`.toLowerCase(),
      organizationId: organization.id,
      organization,
      createdAt: new Date(Date.now() - (60 + index) * 24 * HOUR_MS).toISOString(),
      country: 'Indonesia',
      learningStatus: 'ongoing' as DemoLearningStatus,
    };
  })
);

export function buildInvitation(
  id: string,
  email: string,
  organization: DemoOrganization,
  sentAt: number
): DemoInvitation {
  const createdAt = new Date(sentAt).toISOString();
  return {
    id,
    email,
    organization,
    createdAt,
    updatedAt: createdAt,
    expiresAt: new Date(sentAt + INVITATION_LIFETIME_MS).toISOString(),
    acceptedAt: null,
  };
}

// One invitation per hour keeps all of them inside the 24-hour window.
export const invitationsSeed = Array.from({ length: 12 }, (_, index) =>
  buildInvitation(
    String(index + 1),
    `learner${index + 1}@example.com`,
    organizationsSeed[index % organizationsSeed.length],
    Date.now() - index * HOUR_MS
  )
);
