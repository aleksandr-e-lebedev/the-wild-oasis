import {
  HiOutlineBriefcase,
  HiOutlineBanknotes,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
} from 'react-icons/hi2';

import Stat from './Stat';

export default function Stats() {
  // 1. Bookings
  const numBookings = 876;

  // 2. Sales
  const sales = '$1,090,360.00';

  // 3. Check ins
  const checkins = 6;

  // 4. Occupancy rate
  const occupationToDisplay = '48%';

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
        value={sales}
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
