import { useState, useEffect } from 'react';
import styled from 'styled-components';

import Spinner from '@/ui/Spinner';
import Empty from '@/ui/Empty';
import Row from '@/ui/Row';
import Heading from '@/ui/Heading';
import ButtonText from '@/ui/ButtonText';
import Checkbox from '@/ui/Checkbox';
import ButtonGroup from '@/ui/ButtonGroup';
import Button from '@/ui/Button';

import BookingDataBox from '../bookings/BookingDataBox';

import { useBooking } from '../bookings/useBooking';
import { useSettings } from '../settings/useSettings';
import { useCheckin } from './useCheckin';
import { useMoveBack } from '@/hooks/useMoveBack';

import { formatCurrency } from '@/utils';

const Box = styled.div`
  padding: 2.4rem 4rem;

  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  background-color: var(--color-grey-0);
`;

export default function CheckinBooking() {
  // Global Remote State
  const { isLoading, booking } = useBooking();
  const { isLoading: isLoadingSettings, settings } = useSettings();
  const { isCheckingIn, checkin } = useCheckin();

  function handleCheckin() {
    if (!paymentConfirmed || !booking?.id) return;

    if (breakfastAdded) {
      checkin({
        bookingId: booking.id,
        breakfast: {
          hasBreakfast: true,
          extrasPrice: optionalBreakfastPrice,
          totalPrice: booking.totalPrice + optionalBreakfastPrice,
        },
      });
    } else {
      checkin({ bookingId: booking.id });
    }
  }

  // Global UI/Navigation State
  const moveBack = useMoveBack();

  // Local UI State
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [breakfastAdded, setBreakfastAdded] = useState(false);

  useEffect(() => {
    if (booking?.isPaid) {
      setPaymentConfirmed(true);
    }
  }, [booking?.isPaid]);

  if (isLoading || isLoadingSettings) {
    return <Spinner />;
  }

  if (!booking || !settings) {
    return <Empty resourceName="booking" />;
  }

  const optionalBreakfastPrice =
    settings.breakfastPrice * booking.numNights * booking.numGuests;

  return (
    <>
      <Row $variant="horizontal">
        <Heading as="h1">Check in booking #{booking.id}</Heading>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      {!booking.hasBreakfast && (
        <Box>
          <Checkbox
            id="breakfast"
            checked={breakfastAdded}
            onChange={() => {
              setBreakfastAdded(!breakfastAdded);
              setPaymentConfirmed(false);
            }}
          >
            Want to add breakfast for {formatCurrency(optionalBreakfastPrice)}?
          </Checkbox>
        </Box>
      )}

      <Box>
        <Checkbox
          id="confirm"
          checked={paymentConfirmed}
          onChange={() => {
            setPaymentConfirmed(!paymentConfirmed);
          }}
          disabled={paymentConfirmed || isCheckingIn}
        >
          I confirm that {booking.guests.fullName} has paid the total amount of{' '}
          {!breakfastAdded
            ? formatCurrency(booking.totalPrice)
            : `${formatCurrency(
                booking.totalPrice + optionalBreakfastPrice,
              )} (${formatCurrency(booking.totalPrice)} + ${formatCurrency(
                optionalBreakfastPrice,
              )})`}
        </Checkbox>
      </Box>

      <ButtonGroup>
        <Button
          onClick={handleCheckin}
          disabled={!paymentConfirmed || isCheckingIn}
        >
          Check in booking #{booking.id}
        </Button>
        <Button $variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}
