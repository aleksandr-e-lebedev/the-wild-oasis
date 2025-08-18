import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';

import { updateBooking } from '@/services/apiBookings';

interface Variables {
  bookingId: number;
  breakfast?: {
    hasBreakfast: boolean;
    extrasPrice: number;
    totalPrice: number;
  };
}

export function useCheckin() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global UI/Navigation State
  const navigate = useNavigate();

  // Global Remote State
  const { isPending: isCheckingIn, mutate: checkin } = useMutation({
    mutationFn: ({ bookingId, breakfast }: Variables) => {
      return updateBooking({
        id: bookingId,
        values: breakfast
          ? { status: 'checked-in', isPaid: true, ...breakfast }
          : { status: 'checked-in', isPaid: true },
      });
    },
    onSuccess: (booking) => {
      toast.success(`Booking #${String(booking.id)} successfully checked in`);
      void queryClient.invalidateQueries(); // invalidate all the queries that are currently active on the page
      void navigate('/');
    },
    onError: (_err) => {
      toast.error('There was an error while checking in');
    },
  });

  return { isCheckingIn, checkin };
}
