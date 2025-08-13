import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import styled from 'styled-components';

import Spinner from './Spinner';

import { useUser } from '@/features/authentication/useUser';

const FullPage = styled.div`
  height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  background-color: var(--color-grey-50);
`;

export interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  // 1. Load the authenticated user
  // Global Remote State
  const { isLoading, isAuthenticated } = useUser();

  // Global UI/Navigation State
  const navigate = useNavigate();

  // 3. If there is NO authenticated user, redirect to the /login
  useEffect(() => {
    if (!isLoading && !isAuthenticated) void navigate('/login');
  }, [isLoading, isAuthenticated, navigate]);

  // 2. While loading, show a spinner
  if (isLoading) {
    return (
      <FullPage>
        <Spinner />
      </FullPage>
    );
  }

  // 4. If there IS a user, render the app
  if (isAuthenticated) {
    return children;
  }
}
