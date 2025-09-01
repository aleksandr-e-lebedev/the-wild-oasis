import styled from 'styled-components';
import { format, isToday } from 'date-fns';
import {
  HiOutlineHomeModern,
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineCheckCircle,
  HiOutlineCurrencyDollar,
} from 'react-icons/hi2';

import type { DetailedBooking } from '@/services/apiBookings';

import DataItem from '@/ui/DataItem';
import Flag from '@/ui/Flag';

import { formatDistanceFromNow, formatCurrency } from '@/utils';

const StyledBookingDataBox = styled.section`
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  background-color: var(--color-grey-0);
  overflow: hidden;
`;

const Header = styled.header`
  padding: 2rem 4rem;

  font-size: 1.8rem;
  font-weight: 500;
  color: #e0e7ff;

  display: flex;
  justify-content: space-between;
  align-items: center;

  background-color: var(--color-brand-500);

  svg {
    width: 3.2rem;
    height: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;

    font-size: 1.8rem;
    font-weight: 600;
  }

  & span {
    margin-left: 4px;

    font-family: 'Sono';
    font-size: 2rem;
  }
`;

const Section = styled.section`
  padding: 3.2rem 4rem 1.2rem;
`;

const Guest = styled.div`
  margin-bottom: 1.6rem;

  display: flex;
  align-items: center;
  gap: 1.2rem;

  color: var(--color-grey-500);

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }
`;

const Price = styled.div<{ $isPaid?: boolean }>`
  margin-top: 2.4rem;
  padding: 1.6rem 3.2rem;

  border-radius: var(--border-radius-sm);

  display: flex;
  justify-content: space-between;
  align-items: center;

  color: ${(props) =>
    props.$isPaid ? 'var(--color-green-700)' : 'var(--color-yellow-700)'};
  background-color: ${(props) =>
    props.$isPaid ? 'var(--color-green-100)' : 'var(--color-yellow-100)'};

  & p:last-child {
    font-size: 1.4rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  svg {
    width: 2.4rem;
    height: 2.4rem;
    color: currentColor !important;
  }
`;

const Footer = styled.footer`
  padding: 1.6rem 4rem;

  font-size: 1.2rem;
  text-align: right;
  color: var(--color-grey-500);
`;

export interface BookingDataBoxProps {
  booking: DetailedBooking;
}

// A purely presentational component
export default function BookingDataBox({ booking }: BookingDataBoxProps) {
  return (
    <StyledBookingDataBox>
      <Header>
        <div>
          <HiOutlineHomeModern />
          <p>
            {booking.numNights} nights in Cabin{' '}
            <span>{booking.cabins.name}</span>
          </p>
        </div>

        <p>
          {format(new Date(booking.startDate), 'EEE, MMM dd yyyy')} (
          {isToday(new Date(booking.startDate))
            ? 'Today'
            : formatDistanceFromNow(booking.startDate)}
          ) &mdash; {format(new Date(booking.endDate), 'EEE, MMM dd yyyy')}
        </p>
      </Header>

      <Section>
        <Guest>
          {booking.guests.countryFlag && (
            <Flag src={booking.guests.countryFlag} alt="Flag of country" />
          )}
          <p>
            {booking.guests.fullName}{' '}
            {booking.numGuests > 1
              ? `+ ${String(booking.numGuests - 1)} guests`
              : ''}
          </p>
          <span>&bull;</span>
          <p>{booking.guests.email}</p>
          <span>&bull;</span>
          <p>National ID {booking.guests.nationalID}</p>
        </Guest>

        {booking.observations && (
          <DataItem
            icon={<HiOutlineChatBubbleBottomCenterText />}
            label="Observations"
          >
            {booking.observations}
          </DataItem>
        )}

        <DataItem icon={<HiOutlineCheckCircle />} label="Breakfast included?">
          {booking.hasBreakfast ? 'Yes' : 'No'}
        </DataItem>

        <Price $isPaid={booking.isPaid}>
          <DataItem icon={<HiOutlineCurrencyDollar />} label={`Total price`}>
            {formatCurrency(booking.totalPrice)}

            {booking.hasBreakfast &&
              ` (${formatCurrency(booking.cabinPrice)} cabin + ${formatCurrency(
                booking.extrasPrice,
              )} breakfast)`}
          </DataItem>

          <p>{booking.isPaid ? 'Paid' : 'Will pay at property'}</p>
        </Price>
      </Section>

      <Footer>
        <p>
          Booked {format(new Date(booking.created_at), 'EEE, MMM dd yyyy, p')}
        </p>
      </Footer>
    </StyledBookingDataBox>
  );
}
