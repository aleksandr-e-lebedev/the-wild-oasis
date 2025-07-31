import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router';
import { Toaster } from 'react-hot-toast';

import { ThemeProvider } from './contexts/ThemeContext';

import ProtectedRoute from './ui/ProtectedRoute';
import AppLayout from './ui/AppLayout';

import ErrorPage from './pages/ErrorPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Bookings from './pages/Bookings';
import Booking from './pages/Booking';
import Checkin from './pages/Checkin';
import Cabins from './pages/Cabins';
import Users from './pages/Users';
import Settings from './pages/Settings';
import Account from './pages/Account';

import GlobalStyles from './styles/GlobalStyles';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

const router = createBrowserRouter([
  {
    errorElement: <ErrorPage />,
    children: [
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/',
        element: (
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <Navigate replace to="/dashboard" />,
          },
          {
            path: '/dashboard',
            Component: Dashboard,
          },
          {
            path: '/bookings',
            Component: Bookings,
          },
          {
            path: '/bookings/:bookingId',
            Component: Booking,
          },
          {
            path: '/checkin/:bookingId',
            Component: Checkin,
          },
          {
            path: '/cabins',
            Component: Cabins,
          },
          {
            path: '/users',
            Component: Users,
          },
          {
            path: '/settings',
            Component: Settings,
          },
          {
            path: '/account',
            Component: Account,
          },
        ],
      },
    ],
  },
]);

export default function App() {
  return (
    <>
      {/* Global Remote State */}
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />

        {/* CSS Variables and CSS Reset */}
        <GlobalStyles />

        {/* Light Mode and Dark Mode With CSS Variables */}
        <ThemeProvider>
          {/* Global UI/Navigation State */}
          <RouterProvider router={router} />

          {/* React Notifications */}
          <Toaster
            position="top-center"
            gutter={12}
            containerStyle={{ margin: '8px' }}
            toastOptions={{
              success: {
                duration: 3_000,
              },
              error: {
                duration: 5_000,
              },
              style: {
                maxWidth: '500px',
                padding: '16px 24px',
                fontSize: '16px',
                color: 'var(--color-grey-700)',
                backgroundColor: 'var(--color-grey-0)',
              },
            }}
          />
        </ThemeProvider>
      </QueryClientProvider>
    </>
  );
}
