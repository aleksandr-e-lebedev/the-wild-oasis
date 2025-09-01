import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { duplicateCabin as duplicateCabinApi } from '@/services/apiCabins';

export function useDuplicateCabin() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { mutate: duplicateCabin, isPending: isDuplicating } = useMutation({
    mutationFn: duplicateCabinApi,
    onSuccess: () => {
      toast.success('New cabin successfully created');
      void queryClient.invalidateQueries({ queryKey: ['cabins'] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { duplicateCabin, isDuplicating };
}
