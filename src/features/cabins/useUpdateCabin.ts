import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { updateCabin as updateCabinApi } from '@/services/apiCabins';

interface UseUpdateCabinArgs {
  onSuccess?: () => void;
  onError?: () => void;
}

export function useUpdateCabin({
  onSuccess,
  onError,
}: UseUpdateCabinArgs = {}) {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { mutate: updateCabin, isPending: isUpdating } = useMutation({
    mutationFn: updateCabinApi,
    onSuccess: () => {
      toast.success('Cabin successfully updated');
      void queryClient.invalidateQueries({ queryKey: ['cabins'] });
      if (onSuccess) onSuccess();
    },
    onError: (err) => {
      toast.error(err.message);
      if (onError) onError();
    },
  });

  return { updateCabin, isUpdating };
}
