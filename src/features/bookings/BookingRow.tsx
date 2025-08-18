import { useNavigate } from 'react-router';
import styled from 'styled-components';
import { isToday, format } from 'date-fns';
import {
  HiEye,
  HiArrowDownOnSquare,
  HiArrowUpOnSquare,
  HiTrash,
} from 'react-icons/hi2';

import Table from '@/ui/Table';
import Tag from '@/ui/Tag';
import Menus from '@/ui/Menus';
import Modal from '@/ui/Modal';
import ConfirmDelete from '@/ui/ConfirmDelete';

import type { Booking } from '@/services/apiBookings';

import { formatDistanceFromNow, formatCurrency } from '@/utils';

import { useCheckout } from '../check-in-out/useCheckout';
import { useDeleteBooking } from './useDeleteBooking';

const Cabin = styled.div`
  font-family: 'Sono';
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    font-size: 1.2rem;
    color: var(--color-grey-500);
  }
`;

const Amount = styled.div`
  font-family: 'Sono';
  font-weight: 500;
`;

type Status = 'unconfirmed' | 'checked-in' | 'checked-out';
type TagType = 'blue' | 'green' | 'silver';

const statusToTagType: Record<Status, TagType> = {
  unconfirmed: 'blue',
  'checked-in': 'green',
  'checked-out': 'silver',
};

export interface BookingRowProps {
  booking: Booking;
}

export default function BookingRow({ booking }: BookingRowProps) {
  // Global Remote State
  const { isCheckingOut, checkout } = useCheckout();
  const { isDeleting, deleteBooking } = useDeleteBooking();

  // Global UI/Navigation State
  const navigate = useNavigate();

  return (
    <Table.Row>
      <Cabin>{booking.cabins.name}</Cabin>

      <Stacked>
        <span>{booking.guests.fullName}</span>
        <span>{booking.guests.email}</span>
      </Stacked>

      <Stacked>
        <span>
          {isToday(new Date(booking.startDate))
            ? 'Today'
            : formatDistanceFromNow(booking.startDate)}{' '}
          &rarr; {booking.numNights} night stay
        </span>
        <span>
          {format(new Date(booking.startDate), 'MMM dd yyyy')} &mdash;{' '}
          {format(new Date(booking.endDate), 'MMM dd yyyy')}
        </span>
      </Stacked>

      <Tag $type={statusToTagType[booking.status]}>
        {booking.status.replace('-', ' ')}
      </Tag>

      <Amount>{formatCurrency(booking.totalPrice)}</Amount>

      <Modal>
        <Menus.Menu>
          <Menus.Toggle id={String(booking.id)} />
          <Menus.List id={String(booking.id)}>
            <Menus.Button
              icon={<HiEye />}
              onClick={() => {
                void navigate(`/bookings/${String(booking.id)}`);
              }}
            >
              See details
            </Menus.Button>

            {booking.status === 'unconfirmed' && (
              <Menus.Button
                icon={<HiArrowDownOnSquare />}
                onClick={() => {
                  void navigate(`/checkin/${String(booking.id)}`);
                }}
              >
                Check in
              </Menus.Button>
            )}

            {booking.status === 'checked-in' && (
              <Menus.Button
                icon={<HiArrowUpOnSquare />}
                onClick={() => {
                  checkout({ bookingId: booking.id });
                }}
                disabled={isCheckingOut}
              >
                Check out
              </Menus.Button>
            )}

            <Modal.Open opens="delete">
              <Menus.Button icon={<HiTrash />}>Delete booking</Menus.Button>
            </Modal.Open>
          </Menus.List>
        </Menus.Menu>

        <Modal.Window name="delete">
          <ConfirmDelete
            resourceName="booking"
            disabled={isDeleting}
            onConfirm={() => {
              deleteBooking({ bookingId: booking.id });
            }}
            // onCloseModal will be passed down to the component by Modal.Window
            // onCloseModal={() => {}}
          />
        </Modal.Window>
      </Modal>
    </Table.Row>
  );
}
