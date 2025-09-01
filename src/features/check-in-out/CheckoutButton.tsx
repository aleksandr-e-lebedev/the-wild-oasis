import Button from '@/ui/Button';
import { useCheckout } from './useCheckout';

export interface CheckoutButtonProps {
  bookingId: number;
}

export default function CheckoutButton({ bookingId }: CheckoutButtonProps) {
  // Global Remote State
  const { isCheckingOut, checkout } = useCheckout();

  return (
    <Button
      $size="small"
      $variation="primary"
      onClick={() => {
        checkout({ bookingId });
      }}
      disabled={isCheckingOut}
    >
      Check out
    </Button>
  );
}
