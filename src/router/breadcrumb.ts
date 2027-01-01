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

// "/courses/4/sections/1" becomes Courses, the course and the section.
function getCourseItems(currentPath: string, labels: Record<string, string>): BreadcrumbItem[] {
  const match = /^\/courses\/([^/]+)(?:\/sections\/([^/]+))?$/.exec(currentPath);
  if (!match) return [];
  const [, courseId, sectionPosition] = match;
  const coursePath = `/courses/${courseId}`;
  const courseLabel = labels[coursePath] ?? courseId;
  const root = { label: 'Courses', to: '/courses' };

  if (!sectionPosition) return [root, { label: courseLabel }];
  return [
    root,
    { label: courseLabel, to: coursePath },
    { label: labels[currentPath] ?? `Section ${sectionPosition}` },
  ];
}

export function getBreadcrumbItems(
  currentPath: string,
  searchParams: URLSearchParams,
  labels: Record<string, string> = {}
): BreadcrumbItem[] {
  const currentPage = DASHBOARD_PAGES.find((page) => page.path === currentPath);

  if (!currentPage) {
    return getCourseItems(currentPath, labels);
  }

  if (currentPage.path !== '/students') {
    return [{ label: currentPage.label }];
  }

  return [
    { label: currentPage.label, to: currentPage.path },
    { label: getStudentStatusLabel(searchParams) },
  ];
}
