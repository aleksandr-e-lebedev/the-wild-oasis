import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';

import { logout as logoutApi } from '@/services/apiAuth';

export function useLogout() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global UI/Navigation State
  const navigate = useNavigate();

  const { isPending, mutate: logout } = useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      void navigate('/login', { replace: true });
      queryClient.removeQueries(); // remove queries from the cache based on their query keys
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { isPending, logout };
}
