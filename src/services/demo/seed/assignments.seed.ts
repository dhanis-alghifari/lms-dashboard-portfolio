import { toWibDateKey, wibInputToIso } from '@/utils/wibDate';
import { organizationsSeed } from './organizations.seed';

export interface DemoAssignment {
  id: string;
  organizationId: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  availableAt: string;
  dueAt: string;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

const TASKS = [
  ['Personal Profile Page', 'Write a short page about yourself with headings and links.'],
  ['Product Card Layout', 'Build three product cards that line up in a row.'],
  ['Self-introduction Video', 'Record a one-minute introduction in English.'],
  ['Shopping Cart Total', 'Write a function that adds up the prices in a cart.'],
  ['Weather App', 'Show the weather of a city with data from an API.'],
];
const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS_BETWEEN_DUE_DATES = 9;
const FIRST_DUE_DAYS_AGO = 19;
const DAYS_TO_WORK = 7;

// Due dates are counted from today, like the live sessions of the demo.
export const assignmentsSeed: DemoAssignment[] = organizationsSeed.flatMap(
  (organization, cohortIndex) =>
    TASKS.map(([title, shortDescription], index) => {
      const daysFromToday = index * DAYS_BETWEEN_DUE_DATES - FIRST_DUE_DAYS_AGO + cohortIndex;
      const dueDay = toWibDateKey(new Date(Date.now() + daysFromToday * DAY_MS).toISOString());
      const dueAt = wibInputToIso(`${dueDay}T19:00`);
      const availableAt = new Date(Date.parse(dueAt) - DAYS_TO_WORK * DAY_MS).toISOString();
      return {
        id: String(cohortIndex * TASKS.length + index + 1),
        organizationId: organization.id,
        title,
        shortDescription,
        longDescription: shortDescription,
        availableAt,
        dueAt,
        publishedAt: availableAt,
        createdAt: availableAt,
        updatedAt: availableAt,
      };
    })
);
