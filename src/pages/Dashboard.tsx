import Row from '@/ui/Row';
import Heading from '@/ui/Heading';
import DashboardFilter from '@/features/dashboard/DashboardFilter';
import DashboardLayout from '@/features/dashboard/DashboardLayout';

export default function Dashboard() {
  return (
    <>
      <Row $variant="horizontal">
        <Heading as="h1">Dashboard</Heading>
        <DashboardFilter />
      </Row>

      <DashboardLayout />
    </>
  );
}
