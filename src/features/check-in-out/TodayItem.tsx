import styled from 'styled-components';
import { Link } from 'react-router';

import Tag from '@/ui/Tag';
import Flag from '@/ui/Flag';
import Button from '@/ui/Button';
import CheckoutButton from './CheckoutButton';

const StyledTodayItem = styled.li`
  padding: 0.8rem 0;
  border-bottom: 1px solid var(--color-grey-100);

  display: grid;
  grid-template-columns: 9rem 2rem 1fr 7rem 9rem;
  align-items: center;
  gap: 1.2rem;

  font-size: 1.4rem;

  &:first-child {
    border-top: 1px solid var(--color-grey-100);
  }
`;

const Guest = styled.div`
  font-weight: 500;
`;

export default function TodayItem() {
  const id = 123;
  const status = 'unconfirmed';
  const guests = {
    fullName: '%GUEST_NAME%',
    nationality: '%NATIONALITY%',
    countryFlag: 'https://flagcdn.com/au.svg',
  };
  const numNights = 5;

  return (
    <StyledTodayItem>
      {status === 'unconfirmed' && <Tag $type="green">Arriving</Tag>}
      {status === 'checked-in' && <Tag $type="blue">Departing</Tag>}

      <Flag src={guests.countryFlag} alt="Country flag" />
      <Guest>{guests.fullName}</Guest>
      <div>{numNights} nights</div>

      {status === 'unconfirmed' && (
        <Button
          $size="small"
          $variation="primary"
          as={Link}
          to={`/checkin/${String(id)}`}
        >
          Check in
        </Button>
      )}

      {status === 'checked-in' && <CheckoutButton bookingId={id} />}
    </StyledTodayItem>
  );
}
