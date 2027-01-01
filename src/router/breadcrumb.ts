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

export function getBreadcrumbItems(
  currentPath: string,
  searchParams: URLSearchParams,
): BreadcrumbItem[] {
  const currentPage = DASHBOARD_PAGES.find(
    (page) => page.path === currentPath,
  );

  if (!currentPage) {
    return [];
  }

  if (currentPage.path !== '/students') {
    return [
      {
        label: currentPage.label,
      },
    ];
  }

  const studentStatusLabel =
    getStudentStatusLabel(searchParams);

  return [
    {
      label: currentPage.label,
      to: currentPage.path,
    },
    {
      label: studentStatusLabel,
    },
  ];
}