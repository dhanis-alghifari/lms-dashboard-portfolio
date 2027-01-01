import { toWibDateKey, wibInputToIso } from '@/utils/wibDate';
import { organizationsSeed } from './organizations.seed';

export interface DemoLiveSession {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  provider: 'zoom';
  startAt: string;
  endAt: string;
  createdAt: string;
  updatedAt: string;
}

const TOPICS = [
  ['HTML Foundations', 'Build a page with headings, links and lists.'],
  ['English Small Talk', 'Practise short conversations with a partner.'],
  ['CSS Flexbox', 'Line up cards and menus with flexible boxes.'],
  ['CSS Grid', 'Turn a sketch into a page layout.'],
  ['English for Interviews', 'Answer common interview questions clearly.'],
  ['JavaScript Functions', 'Split a long script into small functions.'],
  ['Arrays and Objects', 'Store, search and change lists of data.'],
  ['English Presentations', 'Present a project in three minutes.'],
  ['React Components', 'Break a page into reusable components.'],
  ['React State', 'Make a component remember what changed.'],
  ['English Code Review', 'Give clear and polite feedback on code.'],
  ['Working with APIs', 'Load data and handle slow or failed requests.'],
];
const DAYS_BETWEEN_SESSIONS = 5;
const FIRST_SESSION_DAYS_AGO = 25;

// Dates are counted from today, so the calendar has sessions whenever the demo is opened.
function getDateKey(daysFromToday: number) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysFromToday);
  return toWibDateKey(date.toISOString());
}

export const liveSessionsSeed: DemoLiveSession[] = organizationsSeed.flatMap(
  (organization, cohortIndex) =>
    TOPICS.map(([title, description], index) => {
      const daysFromToday = index * DAYS_BETWEEN_SESSIONS - FIRST_SESSION_DAYS_AGO + cohortIndex;
      const dateKey = getDateKey(daysFromToday);
      const startAt = wibInputToIso(`${dateKey}T19:00`);
      return {
        id: String(cohortIndex * TOPICS.length + index + 1),
        organizationId: organization.id,
        title,
        description,
        provider: 'zoom',
        startAt,
        endAt: wibInputToIso(`${dateKey}T21:00`),
        createdAt: startAt,
        updatedAt: startAt,
      };
    })
);
