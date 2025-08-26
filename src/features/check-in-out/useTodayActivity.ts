import { useQuery } from '@tanstack/react-query';

import { getStaysTodayActivity } from '@/services/apiBookings';

export function useTodayActivity() {
  // Global Remote State
  const { isLoading, error, data } = useQuery({
    queryKey: ['today-activity'],
    queryFn: getStaysTodayActivity,
  });

  // Here activities means active bookings
  return { isLoading, error, activities: data };
}
