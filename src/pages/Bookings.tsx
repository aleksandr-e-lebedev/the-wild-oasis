import Row from '@/ui/Row';
import Heading from '@/ui/Heading';
import BookingTableOperations from '@/features/bookings/BookingTableOperations';
import BookingTable from '@/features/bookings/BookingTable';

export default function Bookings() {
  return (
    <>
      <Row $variant="horizontal">
        <Heading as="h1">All bookings</Heading>
        <BookingTableOperations />
      </Row>

      <BookingTable />
    </>
  );
}
