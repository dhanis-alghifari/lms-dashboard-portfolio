import { useEffect } from 'react';
import { watchSession } from '@/services/session';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router';
import { useLoginStore } from '@/store/useLoginStore';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { DashboardPlaceholder } from './layouts/DashboardPlaceholder';

const loginPage = async () => {
  const { Login } = await import('@/pages/Login');
  return { Component: Login };
};

const studentsPage = async () => {
  const { StudentsPage } = await import('@/pages/Students');

  return {
    Component: StudentsPage,
  };
};

const coursesPage = async () => {
  const { CoursesPage } = await import('@/pages/Courses');

  return { Component: CoursesPage };
};

const courseDetailPage = async () => {
  const { CourseDetailPage } = await import('@/pages/Courses');

  return { Component: CourseDetailPage };
};

const sectionDetailPage = async () => {
  const { SectionDetailPage } = await import('@/pages/Courses');

  return { Component: SectionDetailPage };
};

const liveSessionsPage = async () => {
  const { LiveSessionsPage } = await import('@/pages/LiveSessions');

  return { Component: LiveSessionsPage };
};

const organizationsPage = async () => {
  const { OrganizationsPage } = await import('@/pages/Organizations');

  return { Component: OrganizationsPage };
};

const schedulePage = async () => {
  const { SchedulePage } = await import('@/pages/Schedule');

  return { Component: SchedulePage };
};

function SessionLoading() {
  return <p role="status">Checking your session…</p>;
}

function ProtectedRoute() {
  const status = useLoginStore((state) => state.status);
  if (status === 'checking') return <SessionLoading />;
  if (status !== 'authenticated') {
    return <Navigate to="/login" replace />;
  }

  return <DashboardLayout />;
}

const router = createBrowserRouter([
  {
    path: '/login',
    lazy: loginPage,
    HydrateFallback: SessionLoading,
  },
  {
    element: <ProtectedRoute />,
    HydrateFallback: SessionLoading,
    children: [
      {
        index: true,
        element: <Navigate to="/students" replace />,
      },
      {
        path: 'students',
        lazy: studentsPage,
      },
      {
        path: 'courses',
        lazy: coursesPage,
      },
      {
        path: 'courses/:courseId',
        lazy: courseDetailPage,
      },
      {
        path: 'courses/:courseId/sections/:sectionPosition',
        lazy: sectionDetailPage,
      },
      {
        path: 'schedule',
        lazy: schedulePage,
      },
      {
        path: 'live-sessions',
        lazy: liveSessionsPage,
      },
      {
        path: 'assignments',
        element: <DashboardPlaceholder title="Assignments" />,
      },
      {
        path: 'mentors',
        element: <DashboardPlaceholder title="Mentors" />,
      },
      {
        path: 'organizations',
        lazy: organizationsPage,
      },
      {
        path: 'settings',
        element: <DashboardPlaceholder title="Settings" />,
      },
      {
        path: '*',
        element: <Navigate to="/students" replace />,
      },
    ],
  },
  { path: '*', element: <Navigate to="/login" replace /> },
]);

function App() {
  useEffect(watchSession, []);
  return <RouterProvider router={router} />;
}

export default App;
