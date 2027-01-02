import { useEffect } from 'react';
import { watchSession } from '@/services/session';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router';
import { useAuthStatus } from '@/store/useLoginStore';
import { DashboardLayout } from '@/layouts/DashboardLayout';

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

const courseVisitPage = async () => {
  const { CourseVisitPage } = await import('@/pages/Courses');

  return { Component: CourseVisitPage };
};

const liveSessionsPage = async () => {
  const { LiveSessionsPage } = await import('@/pages/LiveSessions');

  return { Component: LiveSessionsPage };
};

const settingsPage = async () => {
  const { SettingsPage } = await import('@/pages/Settings');

  return { Component: SettingsPage };
};

const assignmentsPage = async () => {
  const { AssignmentsPage } = await import('@/pages/Assignments');

  return { Component: AssignmentsPage };
};

const assignmentFormPage = async () => {
  const { AssignmentFormPage } = await import('@/pages/Assignments');

  return { Component: AssignmentFormPage };
};

const assignmentDetailPage = async () => {
  const { AssignmentDetailPage } = await import('@/pages/Assignments');

  return { Component: AssignmentDetailPage };
};

const mentorsPage = async () => {
  const { MentorsPage } = await import('@/pages/Mentors');

  return { Component: MentorsPage };
};

const mentorFormPage = async () => {
  const { MentorFormPage } = await import('@/pages/Mentors');

  return { Component: MentorFormPage };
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
  const status = useAuthStatus();
  if (status === 'initializing') return <SessionLoading />;
  if (status === 'unauthenticated') {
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
        path: 'courses/:courseId/visit',
        lazy: courseVisitPage,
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
        lazy: assignmentsPage,
      },
      {
        path: 'assignments/create',
        lazy: assignmentFormPage,
      },
      {
        path: 'assignments/:assignmentId',
        lazy: assignmentDetailPage,
      },
      {
        path: 'assignments/:assignmentId/edit',
        lazy: assignmentFormPage,
      },
      {
        path: 'mentors',
        lazy: mentorsPage,
      },
      {
        path: 'mentors/create',
        lazy: mentorFormPage,
      },
      {
        path: 'mentors/:mentorId/edit',
        lazy: mentorFormPage,
      },
      {
        path: 'organizations',
        lazy: organizationsPage,
      },
      {
        path: 'settings',
        lazy: settingsPage,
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
