import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';

import { login as loginApi } from '@/services/apiAuth';

export function useLogin() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global UI/Navigation State
  const navigate = useNavigate();

  // Global Remote State
  const { isPending, mutate: login } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => {
      return loginApi({ email, password });
    },
    onSuccess: (user) => {
      queryClient.setQueryData(['user'], user.user); // to immediately update a query's cached data
      void navigate('/dashboard', { replace: true }); // replace the current entry in the history stack
    },
    onError: (err) => {
      console.log('ERROR', err);
      toast.error('Provided email or password are incorrect');
    },
  });

  return { isPending, login };
}
