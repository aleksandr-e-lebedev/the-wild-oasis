import {
  HiOutlineBriefcase,
  HiOutlineBanknotes,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
} from 'react-icons/hi2';

import Stat from './Stat';

import type {
  BookingAfterDate,
  ConfirmedStayAfterDate,
} from '@/services/apiBookings';

import { formatCurrency } from '@/utils';

export interface StatsProps {
  bookings: BookingAfterDate[];
  confirmedStays: ConfirmedStayAfterDate[];
  numDays: number;
  cabinCount: number;
}

export default function Stats(props: StatsProps) {
  const { bookings, confirmedStays, numDays, cabinCount } = props;

  // 1. Bookings
  const numBookings = bookings.length;

  // 2. Sales
  const sales = bookings.reduce((acc, booking) => acc + booking.totalPrice, 0);

  // 3. Check ins
  const checkins = confirmedStays.length;

  // 4. Occupancy rate
  const numCheckedInNights = confirmedStays.reduce(
    (acc, stay) => acc + stay.numNights,
    0,
  );
  const allAvailableNights = numDays * cabinCount;
  const occupation = numCheckedInNights / allAvailableNights;
  const occupationToDisplay = String(Math.round(occupation * 100)) + '%';

  return (
    <>
      <Stat
        title="Bookings"
        value={numBookings}
        color="blue"
        icon={<HiOutlineBriefcase />}
      />
      <Stat
        title="Sales"
        value={formatCurrency(sales)}
        color="green"
        icon={<HiOutlineBanknotes />}
      />
      <Stat
        title="Check ins"
        value={checkins}
        color="indigo"
        icon={<HiOutlineCalendarDays />}
      />
      <Stat
        title="Occupancy rate"
        value={occupationToDisplay}
        color="yellow"
        icon={<HiOutlineChartBar />}
      />
    </>
  );
}
