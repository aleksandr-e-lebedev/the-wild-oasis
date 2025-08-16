import Spinner from '@/ui/Spinner';
import Empty from '@/ui/Empty';
import Menus from '@/ui/Menus';
import Table from '@/ui/Table';
import BookingRow from './BookingRow';
import Pagination from '@/ui/Pagination';

import { useBookings } from './useBookings';

export default function BookingTable() {
  // Global Remote State
  const { isLoading, bookings = [], count } = useBookings();

  if (isLoading) {
    return <Spinner />;
  }

  if (!bookings.length) {
    return <Empty resourceName="bookings" />;
  }

  return (
    <Menus>
      <Table columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
        <Table.Header>
          <div>Cabin</div>
          <div>Guest</div>
          <div>Dates</div>
          <div>Status</div>
          <div>Amount</div>
          <div />
        </Table.Header>

        <Table.Body
          items={bookings}
          renderItem={(booking) => (
            <BookingRow key={booking.id} booking={booking} />
          )}
        />

        <Table.Footer>
          <Pagination count={count ?? 0} />
        </Table.Footer>
      </Table>
    </Menus>
  );
}
