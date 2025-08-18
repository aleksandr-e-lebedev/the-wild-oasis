import { useQuery } from '@tanstack/react-query';
import { getSettings } from '@/services/apiSettings';

export function useSettings() {
  // Global Remote State
  const { isLoading, error, data } = useQuery({
    queryFn: getSettings,
    queryKey: ['settings'],
  });

  return { isLoading, error, settings: data };
}
