import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '@/services/apiAuth';

export function useUser() {
  // Global Remote State Management
  const { isLoading, error, data } = useQuery({
    queryKey: ['user'],
    queryFn: getCurrentUser,
  });

  const user = data;

  return {
    isLoading,
    error,
    user,
    isAuthenticated: user?.role === 'authenticated',
  };
}
