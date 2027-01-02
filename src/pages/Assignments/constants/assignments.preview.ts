import type { AssignmentDetail, AssignmentListItem } from '@/types/assignment.types';

const tasks = [
  ['Library Search', 'Filter a reading list by title.'],
  ['Trip Planner', 'Arrange stops on a day trip.'],
  ['Recipe Calculator', 'Adjust ingredient quantities for a group.'],
  ['Garden Journal', 'Track plant growth over time.'],
  ['Ticket Counter', 'Display the number of seats remaining.'],
  ['Museum Guide', 'Group exhibits by collection.'],
  ['Bus Timetable', 'Find the next departure.'],
  ['Book Exchange', 'Match readers with books to swap.'],
  ['Photo Gallery', 'Add captions to a collection of images.'],
  ['Practice Timer', 'Track the duration of a practice session.'],
];

export const PREVIEW_ASSIGNMENTS: AssignmentListItem[] = tasks.map(
  ([title, shortDescription], index) => ({
    id: String(index + 1),
    organizationId: '1',
    title,
    shortDescription,
    availableAt: new Date(Date.UTC(2027, 0, 4 + index, 2)).toISOString(),
    dueAt: new Date(Date.UTC(2027, 0, 11 + index, 10)).toISOString(),
    isPublished: index < 8,
  })
);

export const PREVIEW_ASSIGNMENT_DETAIL: AssignmentDetail = {
  ...PREVIEW_ASSIGNMENTS[0],
  longDescription: [
    '### Find a book',
    'Build a **case-insensitive** search using [MDN](https://developer.mozilla.org/).',
    '#### Requirements',
    '- Keep the original order.',
    '- Show *all books* when the search is empty.',
    '#### Try it',
    '1. Enter a title in lowercase.',
    '2. Repeat the search in uppercase.',
    '```js',
    'const matches = books.filter(book =>',
    '  book.title.toLowerCase().includes(query.toLowerCase())',
    ');',
    '```',
  ].join('\n'),
};
