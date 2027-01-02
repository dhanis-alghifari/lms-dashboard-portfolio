import booksImage from '@/assets/mentors/biography-books.webp';
import classImage from '@/assets/mentors/biography-class.webp';
import deskImage from '@/assets/mentors/biography-desk.webp';
import chattyMangoLogo from '@/assets/mentors/logo-chatty-mango.svg';
import cloudyPickleLogo from '@/assets/mentors/logo-cloudy-pickle.svg';
import pixelPancakeLogo from '@/assets/mentors/logo-pixel-pancake.svg';
import turboTurnipLogo from '@/assets/mentors/logo-turbo-turnip.svg';
import lunaPhoto from '@/assets/mentors/luna.webp';
import miloPhoto from '@/assets/mentors/milo.webp';
import ottoPhoto from '@/assets/mentors/otto.webp';
import poppyPhoto from '@/assets/mentors/poppy.webp';
import ziggyPhoto from '@/assets/mentors/ziggy.webp';

export interface DemoMentor {
  id: string;
  firstName: string;
  lastName: string | null;
  title: string;
  companyLogoUrl: string;
  shortDescription: string;
  longDescription: string;
  avatarUrl: string;
  expertises: string[];
  createdAt: string;
  updatedAt: string;
}

const SEEDED_AT = '2026-01-01T00:00:00Z';

const MILO_BIOGRAPHY = `I grew up above my parents' repair shop, where every broken radio came with the same question: *what was this supposed to do before it stopped?* I did not own a computer until I was seventeen, so I learned to program on paper first and typed my notes into a library machine on Saturdays. That habit of thinking before typing never left me.

![Stack of old books on a wooden table](${booksImage})

The library had one shelf of programming books, most of them older than I was. I read the same C manual three times, then wrote a small stock counter for the shop. It saved my father an hour every evening, and it taught me that useful software can be very small.

Since then I have spent **15 years** building applications for phones, browsers, servers and desktops. I like the parts nobody sees: how data moves, where it waits, and what happens when the connection drops halfway through a payment.

![Desk with a monitor and a laptop showing code](${deskImage})

At Pixel Pancake I lead the team behind a booking platform used by small ferries and island guesthouses. We rebuilt about **70% of the code** while the service stayed online, one route at a time, and wrote down every decision so that new engineers could follow the trail.

![Students listening to a presenter in a classroom](${classImage})

Teaching started by accident. A neighbour asked me to explain a job test, then brought two friends the following week. Today I mentor students who have never written a line of code, and I still begin on paper. My goal is simple: you should leave each class able to explain your program to someone who has never seen it.`;

export const mentorsSeed: DemoMentor[] = [
  {
    id: '2',
    firstName: 'Milo',
    lastName: 'Pepperwick',
    createdAt: SEEDED_AT,
    updatedAt: SEEDED_AT,
    title: 'Co-founder at Pixel Pancake',
    companyLogoUrl: pixelPancakeLogo,
    shortDescription:
      'With 15 years of programming experience, I design and build dependable applications for phones, browsers, servers, and desktops, from first sketch to daily use.',
    longDescription: MILO_BIOGRAPHY,
    avatarUrl: miloPhoto,
    expertises: [
      'C',
      'C++',
      'C#',
      'Objective-C',
      'Swift',
      'Java',
      'Kotlin',
      'JavaScript',
      'TypeScript',
      'Go',
      'PHP',
      'Python',
      'Bash',
    ],
  },
  {
    id: '4',
    firstName: 'Otto',
    lastName: 'Fernwhistle',
    createdAt: SEEDED_AT,
    updatedAt: SEEDED_AT,
    title: 'Software Engineer at Turbo Turnip',
    companyLogoUrl: turboTurnipLogo,
    shortDescription:
      'I am a backend engineer with 14 years of experience in delivery and logistics systems. I have helped bakeries, warehouses, and courier teams keep their orders moving on the busiest days of the year. I enjoy untangling difficult problems and guiding engineers as they design their first large system.',
    longDescription: `I built my first scheduling tool for a bakery that took orders over the phone. When two drivers showed up for the same delivery, I started tracking how orders changed hands.

Today I teach students to trace a delivery from checkout to the doorstep. Each group designs a small order service, tests what happens when a driver loses connectivity, and decides which updates can safely be repeated.

The final exercise is a mock lunch rush. Students compare their logs, reconstruct a missing delivery, and explain how they would keep the customer informed while the team investigates.`,
    avatarUrl: ottoPhoto,
    expertises: ['Java', 'Kotlin', 'JavaScript', 'TypeScript', 'Go'],
  },
  {
    id: '5',
    firstName: 'Ziggy',
    lastName: 'Moonbrook',
    createdAt: SEEDED_AT,
    updatedAt: SEEDED_AT,
    title: 'Software Engineer at Cloudy Pickle',
    companyLogoUrl: cloudyPickleLogo,
    shortDescription:
      'I am a software engineer who works across frontend, backend, and mobile. Since 2017 I have built products with React, Next.js, Go, Node.js, and Docker, and I like turning a messy problem into a small set of clear steps. I have worked with remote teams on reading apps, payment tools, and community platforms, and I am now exploring smart contracts while I keep sharpening the basics with my students.',
    longDescription: `I learned to code by fixing the website of my high school magazine. It broke every time someone uploaded a photo, so I read the code line by line until I understood why.

In my classes we build one product from start to finish. You write the interface, connect it to a server, deploy it, and then repair the things your classmates manage to break.`,
    avatarUrl: ziggyPhoto,
    expertises: ['JavaScript', 'TypeScript', 'PHP', 'Go', 'Solidity'],
  },
  {
    id: '1',
    firstName: 'Luna',
    lastName: 'Thistlewood',
    createdAt: SEEDED_AT,
    updatedAt: SEEDED_AT,
    title: 'English Mentor at Chatty Mango',
    companyLogoUrl: chattyMangoLogo,
    shortDescription:
      'An English Literature graduate with eight years of classroom experience, I prepare students for work, study, and interviews. My lessons combine careful preparation with plenty of speaking time, so you practise every new phrase before the class ends.',
    longDescription: `I started teaching in a community library, where my students ranged from a fisherman to a hotel manager. They needed different words but the same thing: the courage to use them.

Every course begins with a short conversation about your goals. From there we practise emails, meetings, and interviews using situations from your own work.`,
    avatarUrl: lunaPhoto,
    expertises: [
      'English for professional and workplace settings',
      'English for daily communication',
      'IELTS preparation',
      'Grammar, writing, and speaking enhancement',
      'Public speaking and presentation skills',
      'Coaching for interviews and professional documents',
    ],
  },
  {
    id: '3',
    firstName: 'Poppy',
    lastName: 'Quillfeather',
    createdAt: SEEDED_AT,
    updatedAt: SEEDED_AT,
    title: 'English Mentor at Chatty Mango',
    companyLogoUrl: chattyMangoLogo,
    shortDescription:
      'I fell in love with English through radio dramas and later studied linguistics. I enjoy using the language in everyday conversations as much as in formal settings. I break difficult topics into short, practical steps with examples you can use the same day. My lessons help you build confidence and speak naturally in real situations, whether you are ordering lunch or leading a meeting.',
    longDescription: `As a child I recorded radio dramas and repeated every line until my brother begged me to stop. It turned out to be excellent pronunciation practice.

My students still record themselves today. We listen together, choose one sound to improve, and hear the difference a few weeks later.`,
    avatarUrl: poppyPhoto,
    expertises: [
      'English for professional and workplace settings',
      'English for daily communication',
      'Grammar, writing, and speaking improvement',
      'Pronunciation and basic phonetics',
      'Public speaking fundamentals',
      'Confidence-building in English communication',
    ],
  },
];
