import Row from '@/ui/Row';
import Heading from '@/ui/Heading';
import CabinTableOperations from '@/features/cabins/CabinTableOperations';
import CabinTable from '@/features/cabins/CabinTable';
import CreateCabinButton from '@/features/cabins/CreateCabinButton';

export default function Cabins() {
  return (
    <>
      <Row $variant="horizontal">
        <Heading as="h1">All cabins</Heading>
        <CabinTableOperations />
      </Row>

      <Row>
        <CabinTable />
        <CreateCabinButton />
      </Row>
    </>
  );
}
