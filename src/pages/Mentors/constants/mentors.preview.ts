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
    shortDescription:
      'I design tools for independent bookstores. My workshops take you from the first interview with a bookseller to a working prototype you can test at the checkout counter.',
    longDescription:
      'Laras works with booksellers to simplify inventory checks. In her workshops, students turn interviews into prototypes and test them with shop owners.',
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
    fullName: 'Reno Adikara',
    firstName: 'Reno',
    lastName: 'Adikara',
    title: 'Data Analyst',
    companyLogoUrl: logo,
    shortDescription:
      'I help transit teams understand passenger demand. I started by counting riders at bus stops and now work with planners to decide where extra buses would make the biggest difference. In my classes we use real planning questions to learn how to clean data, test assumptions and explain results to a city council.',
    longDescription:
      'Reno studies bus routes and ridership. He teaches students how to spot gaps in survey data before making a recommendation.',
    avatarUrl: avatar('slateblue'),
    expertises: ['SQL', 'Python', 'Statistics', 'Tableau', 'Data Visualization'],
  },
  {
    id: '3',
    fullName: 'Nila Aruna',
    firstName: 'Nila',
    lastName: 'Aruna',
    title: 'Frontend Engineer',
    companyLogoUrl: null,
    shortDescription:
      'I build accessible reading apps for public libraries. My first project was a catalogue that readers could browse using just a keyboard. Since then I have worked with librarians, designers and screen reader users to improve the whole borrowing process. In class we build a search page together, test it with a keyboard and fix the places where a reader might lose their way. You will leave with a small library app and a checklist for your own projects.',
    longDescription:
      'Nila helps students build a digital library that readers can navigate with a keyboard. Her classes cover semantic HTML and focus management.',
    avatarUrl: null,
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
    fullName: 'Damar Wening',
    firstName: 'Damar',
    lastName: 'Wening',
    title: 'Backend Engineer',
    companyLogoUrl: logo,
    shortDescription:
      'I teach engineers how to build reliable delivery systems, from taking orders at a neighborhood bakery to coordinating drivers across several cities during the busiest hours of the day. We test what happens when two orders arrive at once.',
    longDescription: `Damar built his first scheduling tool for a bakery that took orders over the phone. When two drivers showed up for the same delivery, he started tracking how orders changed hands.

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
  {
    id: '5',
    fullName: 'Maya Kirana',
    firstName: 'Maya',
    lastName: 'Kirana',
    title: 'Communication Coach',
    companyLogoUrl: logo,
    shortDescription:
      'I coach engineers who give presentations in English. We practice explaining technical decisions to people outside the team, asking useful questions and handling unexpected feedback. Bring a project you know well and we will turn it into a short talk together. Each session ends with a recording you can review before your next presentation. We also practice answering questions from the audience.',
    longDescription:
      'Maya began coaching speakers at a community meetup. She now runs small workshops where engineers rehearse product demos and work through audience questions in pairs.',
    avatarUrl: avatar('coral'),
    expertises: [
      'Technical communication for engineering teams',
      'English for daily communication',
      'Grammar, writing, and speaking enhancement',
      'Public speaking and presentation',
      'Technical interview practice',
      'Product demos and stakeholder communication',
    ],
  },
];
