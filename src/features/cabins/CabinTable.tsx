import { useSearchParams } from 'react-router';

import Spinner from '@/ui/Spinner';
import Empty from '@/ui/Empty';
import Menus from '@/ui/Menus';
import Table from '@/ui/Table';
import CabinRow from './CabinRow';

export default function CabinTable() {
  // Global Remote State Management
  const isLoading = false;
  const error = null;
  const cabins = [
    {
      created_at: '2025-07-26 11:45:26.740197+00',
      description: 'Small luxury cabin in the woods',
      discount: 50,
      id: 1,
      image:
        'https://ckednxuyojebzwhwvxyn.supabase.co/storage/v1/object/public/cabin-images//cabin-001.jpg',
      maxCapacity: 2,
      name: '001',
      regularPrice: 250,
    },
  ];

  // Global Navigation State Management
  const [searchParams] = useSearchParams();

  if (isLoading) {
    return <Spinner />;
  }

  if (!cabins.length) {
    return <Empty resourceName="cabins" />;
  }

  const sortedCabins = cabins;

  return (
    <Menus>
      <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 1fr">
        <Table.Header>
          <div />
          <div>Cabin</div>
          <div>Capacity</div>
          <div>Price</div>
          <div>Discount</div>
          <div />
        </Table.Header>

        <Table.Body
          items={sortedCabins}
          renderItem={(cabin) => <CabinRow key={cabin.id} cabin={cabin} />}
        />
      </Table>
    </Menus>
  );
}
