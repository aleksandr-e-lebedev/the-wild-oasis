import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { deleteBooking as deleteBookingApi } from '@/services/apiBookings';

export function useDeleteBooking() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global Remote State
  const { isPending: isDeleting, mutate: deleteBooking } = useMutation({
    mutationFn: ({ bookingId }: { bookingId: number }) => {
      return deleteBookingApi(bookingId);
    },
    onSuccess: () => {
      toast.success('Booking successfully deleted');
      void queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
    onError: () => {
      toast.error('There was an error deleting the booking');
    },
  });

  return { isDeleting, deleteBooking };
}
