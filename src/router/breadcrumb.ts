interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface DashboardPage {
  path: string;
  label: string;
}

const DASHBOARD_PAGES: DashboardPage[] = [
  {
    path: '/students',
    label: 'Students',
  },
  {
    path: '/courses',
    label: 'Courses',
  },
  {
    path: '/schedule',
    label: 'Schedule',
  },
  {
    path: '/live-sessions',
    label: 'Live Sessions',
  },
  {
    path: '/assignments',
    label: 'Assignments',
  },
  {
    path: '/mentors',
    label: 'Mentors',
  },
  {
    path: '/organizations',
    label: 'Organizations',
  },
  {
    path: '/settings',
    label: 'Settings',
  },
];

function getStudentStatusLabel(searchParams: URLSearchParams): string {
  const status = searchParams.get('status');

  if (status === 'pending') {
    return 'Pending';
  }

  return 'Enrolled';
}

function getCourseItems(currentPath: string): BreadcrumbItem[] {
  const visitedCourseId = /^\/courses\/([^/]+)\/visit$/.exec(currentPath)?.[1];
  if (visitedCourseId) {
    return [
      { label: 'Courses', to: '/courses' },
      { label: visitedCourseId, to: `/courses/${visitedCourseId}` },
      { label: 'Visit' },
    ];
  }

  const match = /^\/courses\/([^/]+)(?:\/sections\/([^/]+))?$/.exec(currentPath);
  if (!match) return [];
  const [, courseId, sectionPosition] = match;
  const coursePath = `/courses/${courseId}`;
  const root = { label: 'Courses', to: '/courses' };

  if (!sectionPosition) return [root, { label: courseId }];
  return [
    root,
    { label: courseId, to: coursePath },
    { label: 'Sections', to: coursePath },
    { label: sectionPosition },
  ];
}

export function getBreadcrumbItems(
  currentPath: string,
  searchParams: URLSearchParams
): BreadcrumbItem[] {
  const currentPage = DASHBOARD_PAGES.find((page) => page.path === currentPath);

  if (!currentPage) {
    if (currentPath === '/mentors/create') {
      return [{ label: 'Mentors', to: '/mentors' }, { label: 'Create' }];
    }

    const mentorId = /^\/mentors\/([^/]+)\/edit$/.exec(currentPath)?.[1];
    if (mentorId) {
      return [{ label: 'Mentors', to: '/mentors' }, { label: mentorId }, { label: 'Edit' }];
    }

    const editId = /^\/assignments\/([^/]+)\/edit$/.exec(currentPath)?.[1];
    if (editId) {
      return [
        { label: 'Assignments', to: '/assignments' },
        { label: editId, to: `/assignments/${editId}` },
        { label: 'Edit' },
      ];
    }

    const assignmentId = /^\/assignments\/([^/]+)$/.exec(currentPath)?.[1];
    if (assignmentId) {
      return [
        { label: 'Assignments', to: '/assignments' },
        { label: assignmentId === 'create' ? 'Create' : assignmentId },
      ];
    }
    return getCourseItems(currentPath);
  }

  if (currentPage.path !== '/students') {
    return [{ label: currentPage.label }];
  }

  return [
    { label: currentPage.label, to: currentPage.path },
    { label: getStudentStatusLabel(searchParams) },
  ];
}
