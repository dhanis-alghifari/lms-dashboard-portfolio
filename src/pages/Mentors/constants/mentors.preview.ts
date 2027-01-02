import type { Mentor } from '@/types/mentor.types';

const logo =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="teal" d="M12 1 23 12 12 23 1 12Z"/></svg>'
  );

const avatar = (color: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${color}"/><circle cx="32" cy="24" r="13" fill="white"/><circle cx="32" cy="65" r="24" fill="white"/></svg>`
  );

export const PREVIEW_MENTORS: Mentor[] = [
  {
    id: '1',
    fullName: 'Laras Pradani',
    firstName: 'Laras',
    lastName: 'Pradani',
    title: 'Product Designer',
    companyLogoUrl: logo,
    shortDescription: 'I design tools for independent bookstores.',
    longDescription:
      'Laras works with booksellers to simplify inventory checks. In her workshops, students turn interviews into prototypes and test them with shop owners.',
    avatarUrl: avatar('teal'),
    expertises: ['UI Design', 'UX Research', 'Prototyping', 'Figma', 'Design Systems'],
  },
  {
    id: '2',
    fullName: 'Reno Adikara',
    firstName: 'Reno',
    lastName: 'Adikara',
    title: 'Data Analyst',
    companyLogoUrl: logo,
    shortDescription: 'I help transit teams understand passenger demand.',
    longDescription:
      'Reno studies bus routes and ridership. He teaches students how to spot gaps in survey data before making a recommendation.',
    avatarUrl: avatar('slateblue'),
    expertises: [],
  },
  {
    id: '3',
    fullName: 'Nila Aruna',
    firstName: 'Nila',
    lastName: 'Aruna',
    title: 'Frontend Engineer',
    companyLogoUrl: null,
    shortDescription: 'I build accessible reading apps.',
    longDescription:
      'Nila helps students build a digital library that readers can navigate with a keyboard. Her classes cover semantic HTML and focus management.',
    avatarUrl: null,
    expertises: ['React', 'Accessibility'],
  },
  {
    id: '4',
    fullName: 'Damar Wening',
    firstName: 'Damar',
    lastName: 'Wening',
    title: 'Backend Engineer',
    companyLogoUrl: logo,
    shortDescription:
      'I teach engineers how to build reliable delivery systems, from taking orders at a neighborhood bakery to coordinating drivers across several cities during the busiest hours of the day.',
    longDescription: `Damar built his first scheduling tool for a bakery that took orders over the phone. When two drivers showed up for the same delivery, he started tracking how orders changed hands.

Today he teaches students to trace a delivery from checkout to the doorstep. Each group designs a small order service, tests what happens when a driver loses connectivity, and decides which updates can safely be repeated.

The final exercise is a mock lunch rush. Students compare their logs, reconstruct a missing delivery, and explain how they would keep the customer informed while the team investigates.`,
    avatarUrl: avatar('steelblue'),
    expertises: ['Node.js', 'SQL', 'API Design'],
  },
];
