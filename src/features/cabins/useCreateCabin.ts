import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { createCabin as createCabinApi } from '@/services/apiCabins';

interface UseCreateCabinArgs {
  onSuccess?: () => void;
  onError?: () => void;
}

export function useCreateCabin({
  onSuccess,
  onError,
}: UseCreateCabinArgs = {}) {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { mutate: createCabin, isPending: isCreating } = useMutation({
    mutationFn: createCabinApi,
    onSuccess: () => {
      toast.success('New cabin successfully created');
      void queryClient.invalidateQueries({ queryKey: ['cabins'] });
      if (onSuccess) onSuccess();
    },
    onError: (err) => {
      toast.error(err.message);
      if (onError) onError();
    },
  });

  return { createCabin, isCreating };
}
