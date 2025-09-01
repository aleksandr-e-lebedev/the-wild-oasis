import { useNavigate } from 'react-router';
import styled from 'styled-components';

import Spinner from '@/ui/Spinner';
import Empty from '@/ui/Empty';
import Row from '@/ui/Row';
import Heading from '@/ui/Heading';
import Tag from '@/ui/Tag';
import ButtonText from '@/ui/ButtonText';
import BookingDataBox from './BookingDataBox';
import ButtonGroup from '@/ui/ButtonGroup';
import Button from '@/ui/Button';
import Modal from '@/ui/Modal';
import ConfirmDelete from '@/ui/ConfirmDelete';

import { useBooking } from './useBooking';
import { useCheckout } from '../check-in-out/useCheckout';
import { useDeleteBooking } from './useDeleteBooking';
import { useMoveBack } from '@/hooks/useMoveBack';

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

type Status = 'unconfirmed' | 'checked-in' | 'checked-out';
type TagType = 'blue' | 'green' | 'silver';

const statusToTagType: Record<Status, TagType> = {
  unconfirmed: 'blue',
  'checked-in': 'green',
  'checked-out': 'silver',
};

export default function BookingDetail() {
  // Global Remote State
  const { isLoading, booking } = useBooking();
  const { isCheckingOut, checkout } = useCheckout();
  const { isDeleting, deleteBooking } = useDeleteBooking();

  // Global Navigation State
  const navigate = useNavigate();
  const moveBack = useMoveBack();

  if (isLoading) {
    return <Spinner />;
  }

  if (!booking) {
    return <Empty resourceName="booking" />;
  }

  return (
    <>
      <Row $variant="horizontal">
        <HeadingGroup>
          <Heading as="h1">Booking #{booking.id}</Heading>
          <Tag $type={statusToTagType[booking.status]}>
            {booking.status.replace('-', ' ')}
          </Tag>
        </HeadingGroup>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      <ButtonGroup>
        {booking.status === 'unconfirmed' && (
          <Button
            onClick={() => {
              void navigate(`/checkin/${String(booking.id)}`);
            }}
          >
            Check in
          </Button>
        )}

        {booking.status === 'checked-in' && (
          <Button
            onClick={() => {
              checkout({ bookingId: booking.id });
            }}
            disabled={isCheckingOut}
          >
            Check out
          </Button>
        )}

        <Modal>
          <Modal.Open opens="delete">
            <Button $variation="danger">Delete booking</Button>
          </Modal.Open>

          <Modal.Window name="delete">
            <ConfirmDelete
              resourceName="booking"
              disabled={isDeleting}
              onConfirm={() => {
                deleteBooking(
                  { bookingId: booking.id },
                  {
                    onSuccess: () => {
                      void navigate('/bookings');
                    },
                  },
                );
              }}
              // onCloseModal will be passed down to the component by Modal.Window
              // onCloseModal={() => {}}
            />
          </Modal.Window>
        </Modal>

        <Button $variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}
