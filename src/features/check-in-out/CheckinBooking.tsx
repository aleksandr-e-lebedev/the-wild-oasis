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

import { useMoveBack } from '@/hooks/useMoveBack';

const Box = styled.div`
  padding: 2.4rem 4rem;

  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  background-color: var(--color-grey-0);
`;

export default function CheckinBooking() {
  // Global Remote State
  const isLoading = false;
  const error = null;
  const booking = {
    id: 123,
    isPaid: true,
    numNights: 4,
    numGuests: 2,
    hasBreakfast: true,
    guests: { fullName: '%USER_NAME%' },
  };

  // Global Remote State
  const isLoadingSettings = false;
  const settings = { breakfastPrice: 120.0 };

  // Global Remote State
  const isCheckingIn = false;
  const checkin = () => {};

  function handleCheckin() {
    checkin();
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

      <BookingDataBox />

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
            Want to add breakfast for {optionalBreakfastPrice}?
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
          I confirm that {booking.guests.fullName} has paid the total amount of
          "%420.00%"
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
