import styled from 'styled-components';

import Spinner from '@/ui/Spinner';
import Empty from '@/ui/Empty';

import Stats from './Stats';
import TodayActivity from '../check-in-out/TodayActivity';
import DurationChart from './DurationChart';
import SalesChart from './SalesChart';

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

export default function DashboardLayout() {
  // Global Remote State
  const isLoadingBookings = false;
  const bookings = [];

  // Global Remote State
  const isLoadingStays = false;
  const confirmedStays = [];
  const numDays = 0;

  // Global Remote State
  const isLoadingCabins = false;
  const error = null;
  const cabins = [];

  if (isLoadingBookings || isLoadingStays || isLoadingCabins) {
    return <Spinner />;
  }

  if (!bookings) {
    return <Empty resourceName="bookings" />;
  }

  if (!confirmedStays) {
    return <Empty resourceName="confirmed stays" />;
  }

  if (!cabins) {
    return <Empty resourceName="cabins" />;
  }

  return (
    <StyledDashboardLayout>
      <Stats />
      <TodayActivity />
      <DurationChart />
      <SalesChart />
    </StyledDashboardLayout>
  );
}
