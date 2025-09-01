import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { deleteCabin as deleteCabinApi } from '@/services/apiCabins';

export function useDeleteCabin() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { mutate: deleteCabin, isPending: isDeleting } = useMutation({
    mutationFn: ({ cabinId }: { cabinId: number }) => {
      return deleteCabinApi(cabinId);
    },
    onSuccess: () => {
      toast.success('Cabin successfully deleted');
      void queryClient.invalidateQueries({ queryKey: ['cabins'] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { deleteCabin, isDeleting };
}
