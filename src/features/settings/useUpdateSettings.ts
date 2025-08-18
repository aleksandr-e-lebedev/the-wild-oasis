import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { updateSettings as updateSettingsApi } from '@/services/apiSettings';

export function useUpdateSettings() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { isPending: isUpdating, mutate: updateSettings } = useMutation({
    mutationFn: updateSettingsApi,
    onSuccess: () => {
      toast.success('Settings successfully updated');
      void queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { isUpdating, updateSettings };
}
