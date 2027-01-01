import { createBrowserRouter, RouterProvider, Navigate } from 'react-router';
import { useAuth } from '@/store/useLoginStore';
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

function ProtectedRoute() {
  if (!useAuth()) {
    return <Navigate to="/login" replace />;
  }

  return <DashboardLayout />;
}

const router = createBrowserRouter([
  {
    path: '/login',
    lazy: loginPage,
  },
  {
    element: <ProtectedRoute />,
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
        element: <DashboardPlaceholder title="Courses" />,
      },
      {
        path: 'schedule',
        element: <DashboardPlaceholder title="Schedule" />,
      },
      {
        path: 'live-sessions',
        element: <DashboardPlaceholder title="Live Sessions" />,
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
        element: <DashboardPlaceholder title="Organizations" />,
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
  return <RouterProvider router={router} />;
}

export default App;
