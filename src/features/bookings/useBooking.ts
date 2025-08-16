import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';

import { getBooking } from '@/services/apiBookings';

export function useBooking() {
  // Global UI/Navigation State
  const { bookingId } = useParams();
  const id = bookingId ? Number(bookingId) : 0;

  // Global Remote State
  const { isLoading, error, data } = useQuery({
    queryKey: ['booking', id],
    queryFn: () => getBooking(id),
    retry: false,
  });

  return { isLoading, error, booking: data };
}
