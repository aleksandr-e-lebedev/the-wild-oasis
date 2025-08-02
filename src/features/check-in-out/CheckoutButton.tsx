import Button from '@/ui/Button';

export interface CheckoutButtonProps {
  bookingId: number;
}

export default function CheckoutButton({ bookingId }: CheckoutButtonProps) {
  // Global Remote State
  const isCheckingOut = false;
  const checkout = () => {
    return;
  };

  return (
    <Button
      $size="small"
      $variation="primary"
      onClick={() => {
        return;
      }}
      disabled={isCheckingOut}
    >
      Check out
    </Button>
  );
}
