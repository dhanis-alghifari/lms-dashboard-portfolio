export interface DemoModule {
  title: string;
  description: string;
  source: 'youtube_url' | 'live_session';
  assetUrl: string | null;
  duration: number | null;
  isPreparing: boolean;
  updatedAt: string;
}

export interface DemoSection {
  name: string;
  updatedAt: string;
  modules: DemoModule[];
}

// A position is never stored. It comes from the array order, so it cannot repeat or skip.
export interface DemoCourse {
  id: string;
  mentorId: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  organizationIds: string[];
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  sections: DemoSection[];
}

const DAY_MS = 24 * 60 * 60 * 1000;
const daysAgo = (days: number) => new Date(Date.now() - days * DAY_MS).toISOString();

function createThumbnail(label: string, from: string, to: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="640" height="420" fill="url(#g)"/><circle cx="540" cy="80" r="150" fill="#fff" opacity=".06"/><text x="48" y="362" font-family="Inter,Arial,sans-serif" font-size="92" font-weight="700" fill="#fff">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const ENGLISH_THUMBNAIL = createThumbnail('Aa', '#1e3a8a', '#0f172a');
const ENGLISH_CLASS_THUMBNAIL = createThumbnail('EN', '#065f46', '#0f172a');
const CODING_THUMBNAIL = createThumbnail('&lt;/&gt;', '#5b21b6', '#0f172a');
const FUNDAMENTALS_THUMBNAIL = createThumbnail('01', '#9a3412', '#0f172a');

// Public lessons by VOA Learning English, BBC Learning English and Learn Easy English.
function lesson(title: string, description: string, videoId: string, duration: number): DemoModule {
  return {
    title,
    description,
    source: 'youtube_url',
    assetUrl: `https://www.youtube.com/watch?v=${videoId}`,
    duration,
    isPreparing: false,
    updatedAt: daysAgo(40),
  };
}

function recording(title: string): DemoModule {
  return {
    title,
    description: 'The class recording is being prepared and will be available soon.',
    source: 'live_session',
    assetUrl: null,
    duration: null,
    isPreparing: true,
    updatedAt: daysAgo(3),
  };
}

const clearPronunciation = (): DemoSection => ({
  name: 'Clear Pronunciation',
  updatedAt: daysAgo(40),
  modules: [
    lesson(
      'Alphabet Sounds',
      'Say all 26 letters clearly and spell your name with confidence.',
      'JzjjQR6U-Xk',
      295
    ),
    lesson(
      'Same Letters, Different Sounds',
      'Hear how one spelling can be pronounced in more than one way.',
      '5BLBe43SxNg',
      120
    ),
    lesson(
      'Days of the Week',
      'Practise the seven days, including the silent letter in Wednesday.',
      'wOfwDOnO2c4',
      100
    ),
    lesson(
      'Months of the Year',
      'Pronounce every month and avoid the common February mistake.',
      'pLuGVVrOeTU',
      92
    ),
    lesson(
      'Years',
      'Learn the natural way to read years such as 1999 and 2026.',
      'UjJ7IeLI3sY',
      120
    ),
  ],
});

const commonMistakes = (): DemoSection => ({
  name: 'Common English Mistakes',
  updatedAt: daysAgo(35),
  modules: [
    lesson(
      'Native Speaker Mistakes',
      'Spot grammar mistakes that even native speakers make.',
      '_8yrPMHq10o',
      120
    ),
    lesson(
      'Make or Do',
      'Choose the right verb for homework, plans and decisions.',
      'N9B59PHIFbA',
      45
    ),
    lesson(
      'Regret Doing or Regret to Do',
      'See how a small change after the verb changes the meaning.',
      'CV5i4U9srrs',
      59
    ),
  ],
});

const ENGLISH_DESCRIPTION =
  'A collection of English learning videos covering various topics to help you build and improve your overall English skills.';

function recordingsCourse(
  id: string,
  topic: 'Programming' | 'English',
  organizationId: string,
  age: number,
  titles: string[]
): DemoCourse {
  return {
    id,
    mentorId: topic === 'English' ? '1' : '2',
    title: `Live Session Recordings - ${topic}`,
    description: `Rewatch the ${topic} classes from Cohort ${organizationId}, take notes and practise at your own pace.`,
    thumbnailUrl: topic === 'English' ? ENGLISH_CLASS_THUMBNAIL : CODING_THUMBNAIL,
    organizationIds: [organizationId],
    publishedAt: daysAgo(age),
    createdAt: daysAgo(age),
    updatedAt: daysAgo(3),
    sections: [{ name: 'Class Recordings', updatedAt: daysAgo(3), modules: titles.map(recording) }],
  };
}

// Newest first, the same order the API uses.
export const coursesSeed: DemoCourse[] = [
  {
    id: '7',
    mentorId: '1',
    title: 'English Learning Videos',
    description: ENGLISH_DESCRIPTION,
    thumbnailUrl: ENGLISH_THUMBNAIL,
    organizationIds: ['2'],
    publishedAt: daysAgo(38),
    createdAt: daysAgo(40),
    updatedAt: daysAgo(38),
    sections: [clearPronunciation()],
  },
  recordingsCourse('6', 'Programming', '2', 45, ['CSS Demo #1', 'CSS Demo #2', 'CSS Demo #3']),
  recordingsCourse('5', 'English', '2', 46, ['Learning with Strategy', 'Workplace English']),
  {
    id: '4',
    mentorId: '1',
    title: 'English Learning Videos',
    description: ENGLISH_DESCRIPTION,
    thumbnailUrl: ENGLISH_THUMBNAIL,
    organizationIds: ['1'],
    publishedAt: daysAgo(58),
    createdAt: daysAgo(60),
    updatedAt: daysAgo(35),
    sections: [clearPronunciation(), commonMistakes()],
  },
  recordingsCourse('3', 'English', '1', 70, ['Small Talk', 'Daily Routines']),
  recordingsCourse('2', 'Programming', '1', 72, ['HTML Basics', 'Semantic HTML', 'CSS Basics']),
  {
    id: '1',
    mentorId: '3',
    title: 'Programming Fundamentals',
    description:
      'A short foundation course on how computers store numbers and text, and how programming languages talk to them.',
    thumbnailUrl: FUNDAMENTALS_THUMBNAIL,
    organizationIds: ['1', '2'],
    publishedAt: null,
    createdAt: daysAgo(90),
    updatedAt: daysAgo(90),
    sections: [],
  },
];
