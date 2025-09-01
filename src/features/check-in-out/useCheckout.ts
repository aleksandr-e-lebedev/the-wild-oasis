import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { updateBooking } from '@/services/apiBookings';

export function useCheckout() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { isPending: isCheckingOut, mutate: checkout } = useMutation({
    mutationFn: ({ bookingId }: { bookingId: number }) => {
      return updateBooking({
        id: bookingId,
        values: { status: 'checked-out' },
      });
    },
    onSuccess: (booking) => {
      toast.success(`Booking #${String(booking.id)} successfully checked out`);
      void queryClient.invalidateQueries(); // invalidate all the queries that are currently active on the page
    },
    onError: (_err) => {
      toast.error('There was an error while checking out');
    },
  });

  return { isCheckingOut, checkout };
}
