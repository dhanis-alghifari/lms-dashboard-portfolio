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

export const mentorsSeed: DemoMentor[] = [
  {
    id: '1',
    firstName: 'Nadia',
    lastName: 'Prasetya',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
    title: 'Product Designer',
    companyLogoUrl: logo,
    shortDescription:
      'I design tools for independent bookstores. My workshops take you from the first interview with a bookseller to a working prototype you can test at the checkout counter.',
    longDescription:
      'Nadia works with booksellers to simplify inventory checks. In her workshops, students turn interviews into prototypes and test them with shop owners.',
    avatarUrl: avatar('teal'),
    expertises: [
      'UI Design',
      'UX Research',
      'Prototyping',
      'Figma',
      'Design Systems',
      'Usability',
      'Wireframes',
      'Typography',
      'Illustration',
      'Interaction Design',
    ],
  },
  {
    id: '2',
    firstName: 'Bagas',
    lastName: 'Wirawan',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
    title: 'Data Analyst',
    companyLogoUrl: logo,
    shortDescription:
      'I help transit teams understand passenger demand. I started by counting riders at bus stops and now work with planners to decide where extra buses would make the biggest difference. In my classes we use real planning questions to learn how to clean data, test assumptions and explain results to a city council.',
    longDescription:
      'Bagas studies bus routes and ridership. He teaches students how to spot gaps in survey data before making a recommendation.',
    avatarUrl: avatar('slateblue'),
    expertises: ['SQL', 'Python', 'Statistics', 'Tableau', 'Data Visualization'],
  },
  {
    id: '3',
    firstName: 'Clara',
    lastName: 'Hartono',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
    title: 'Frontend Engineer',
    companyLogoUrl: '',
    shortDescription:
      'I build accessible reading apps for public libraries. My first project was a catalogue that readers could browse using just a keyboard. Since then I have worked with librarians, designers and screen reader users to improve the whole borrowing process. In class we build a search page together, test it with a keyboard and fix the places where a reader might lose their way. You will leave with a small library app and a checklist for your own projects.',
    longDescription:
      'Clara helps students build a digital library that readers can navigate with a keyboard. Her classes cover semantic HTML and focus management.',
    avatarUrl: '',
    expertises: [
      'React',
      'Accessibility',
      'Semantic HTML',
      'JavaScript',
      'TypeScript',
      'CSS',
      'Forms',
      'Keyboard Navigation',
      'Testing',
      'Design Systems',
    ],
  },
  {
    id: '4',
    firstName: 'Yusuf',
    lastName: 'Maulana',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
    title: 'Backend Engineer',
    companyLogoUrl: logo,
    shortDescription:
      'I teach engineers how to build reliable delivery systems, from taking orders at a neighborhood bakery to coordinating drivers across several cities during the busiest hours of the day. We test what happens when two orders arrive at once.',
    longDescription: `Yusuf built his first scheduling tool for a bakery that took orders over the phone. When two drivers showed up for the same delivery, he started tracking how orders changed hands.

Today he teaches students to trace a delivery from checkout to the doorstep. Each group designs a small order service, tests what happens when a driver loses connectivity, and decides which updates can safely be repeated.

The final exercise is a mock lunch rush. Students compare their logs, reconstruct a missing delivery, and explain how they would keep the customer informed while the team investigates.`,
    avatarUrl: avatar('steelblue'),
    expertises: [
      'Order processing and delivery automation at scale',
      'Database transactions and locking',
      'Node.js services',
      'Reliable messaging across distributed services',
      'Delivery routing and driver coordination at scale',
      'Monitoring and debugging production systems',
    ],
  },
];
