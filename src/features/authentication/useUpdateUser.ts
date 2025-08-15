import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { updateCurrentUser } from '@/services/apiAuth';

interface Variables {
  fullName?: string;
  password?: string;
  avatar?: File | null;
}

export function useUpdateUser() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { isPending: isUpdating, mutate: updateUser } = useMutation({
    mutationFn: ({ fullName, password, avatar }: Variables) => {
      return updateCurrentUser({ fullName, password, avatar });
    },
    onSuccess: () => {
      toast.success('User account successfully updated');
      void queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { isUpdating, updateUser };
}
