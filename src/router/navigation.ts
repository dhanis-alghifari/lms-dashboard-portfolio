import { Icon } from '@/components/icons';
import type { ReactNode } from 'react';

export type NavigationIcon = (props: { className?: string; color?: string }) => ReactNode;

export interface NavigationItem {
  key: string;
  label: string;
  to: string;
  icon: NavigationIcon;
}

export const dashboardNavigation: NavigationItem[] = [
  {
    key: 'students',
    label: 'Students',
    to: '/students',
    icon: Icon.Students,
  },
  {
    key: 'courses',
    label: 'Courses',
    to: '/courses',
    icon: Icon.Courses,
  },
  {
    key: 'schedule',
    label: 'Schedule',
    to: '/schedule',
    icon: Icon.Schedule,
  },
  {
    key: 'live-sessions',
    label: 'Live Sessions',
    to: '/live-sessions',
    icon: Icon.LiveSessions,
  },
  {
    key: 'assignments',
    label: 'Assignments',
    to: '/assignments',
    icon: Icon.Assignments,
  },
  {
    key: 'mentors',
    label: 'Mentors',
    to: '/mentors',
    icon: Icon.Mentors,
  },
  {
    key: 'organizations',
    label: 'Organizations',
    to: '/organizations',
    icon: Icon.Organizations,
  },
  {
    key: 'settings',
    label: 'Settings',
    to: '/settings',
    icon: Icon.Settings,
  },
];
