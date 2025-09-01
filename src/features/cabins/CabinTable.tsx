import { useSearchParams } from 'react-router';

import Spinner from '@/ui/Spinner';
import Empty from '@/ui/Empty';
import Menus from '@/ui/Menus';
import Table from '@/ui/Table';
import CabinRow from './CabinRow';

import type { Cabin } from '@/services/apiCabins';

import type {
  DiscountFilterValue,
  SortByField,
  SortByDirection,
} from './CabinTableOperations';

import { useCabins } from './useCabins';

export default function CabinTable() {
  // Global Remote State
  const { isLoading, cabins = [] } = useCabins();

  // Global Navigation State
  const [searchParams] = useSearchParams();

  if (isLoading) {
    return <Spinner />;
  }

  if (!cabins.length) {
    return <Empty resourceName="cabins" />;
  }

  // 1) FILTER
  const filterValue: DiscountFilterValue =
    (searchParams.get('discount') as DiscountFilterValue | null) ?? 'all';

  let filteredCabins: Cabin[] = cabins;

  if (filterValue === 'all') {
    filteredCabins = cabins;
  }

  if (filterValue === 'no-discount') {
    filteredCabins = cabins.filter((cabin) => cabin.discount === 0);
  }

  if (filterValue === 'with-discount') {
    filteredCabins = cabins.filter((cabin) => cabin.discount > 0);
  }

  // 2) SORT
  const sortBy = searchParams.get('sortBy') ?? 'name-asc';
  const [field, direction] = sortBy.split('-') as [
    SortByField,
    SortByDirection,
  ];
  const modifier = direction === 'asc' ? 1 : -1;
  const sortedCabins = filteredCabins.sort(
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion, @typescript-eslint/no-unnecessary-type-assertion
    (a, b) => (a[field]! - b[field]!) * modifier,
  );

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
