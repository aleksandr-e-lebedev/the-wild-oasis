import styled from 'styled-components';
import {
  HiOutlineHomeModern,
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineCheckCircle,
  HiOutlineCurrencyDollar,
} from 'react-icons/hi2';

import DataItem from '@/ui/DataItem';
import Flag from '@/ui/Flag';

const StyledBookingDataBox = styled.section`
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  background-color: var(--color-grey-0);
  overflow: hidden;
`;

const Header = styled.header`
  padding: 2rem 4rem;

  font-size: 1.8rem;
  font-weight: 500;
  color: #e0e7ff;

  display: flex;
  justify-content: space-between;
  align-items: center;

  background-color: var(--color-brand-500);

  svg {
    width: 3.2rem;
    height: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;

    font-size: 1.8rem;
    font-weight: 600;
  }

  & span {
    margin-left: 4px;

    font-family: 'Sono';
    font-size: 2rem;
  }
`;

const Section = styled.section`
  padding: 3.2rem 4rem 1.2rem;
`;

const Guest = styled.div`
  margin-bottom: 1.6rem;

  display: flex;
  align-items: center;
  gap: 1.2rem;

  color: var(--color-grey-500);

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }
`;

const Price = styled.div<{ $isPaid?: boolean }>`
  margin-top: 2.4rem;
  padding: 1.6rem 3.2rem;

  border-radius: var(--border-radius-sm);

  display: flex;
  justify-content: space-between;
  align-items: center;

  color: ${(props) =>
    props.$isPaid ? 'var(--color-green-700)' : 'var(--color-yellow-700)'};
  background-color: ${(props) =>
    props.$isPaid ? 'var(--color-green-100)' : 'var(--color-yellow-100)'};

  & p:last-child {
    font-size: 1.4rem;
    font-weight: 600;
    text-transform: uppercase;
  }

  svg {
    width: 2.4rem;
    height: 2.4rem;
    color: currentColor !important;
  }
`;

const Footer = styled.footer`
  padding: 1.6rem 4rem;

  font-size: 1.2rem;
  text-align: right;
  color: var(--color-grey-500);
`;

// A purely presentational component
export default function BookingDataBox() {
  return (
    <StyledBookingDataBox>
      <Header>
        <div>
          <HiOutlineHomeModern />
          <p>
            %5% nights in Cabin <span>%123%</span>
          </p>
        </div>

        <p>%Mon, Aug 04 2025 (23 hours ago)% &mdash; %Fri, Aug 08 2025%</p>
      </Header>

      <Section>
        <Guest>
          {'%COUNTRY_FLAG%' && (
            <Flag src="https://flagcdn.com/au.svg" alt="Flag of country" />
          )}
          <p>%USER_NAME% {2 > 1 ? `+ ${String(2 - 1)} guests` : ''}</p>
          <span>&bull;</span>
          <p>%GUEST_EMAIL%</p>
          <span>&bull;</span>
          <p>National ID %12345%</p>
        </Guest>

        {'%OBSERVATIONS%' && (
          <DataItem
            icon={<HiOutlineChatBubbleBottomCenterText />}
            label="Observations"
          >
            %I will arrive at 10pm%
          </DataItem>
        )}

        <DataItem icon={<HiOutlineCheckCircle />} label="Breakfast included?">
          {'%HAS_BREAKFAST%' ? 'Yes' : 'No'}
        </DataItem>

        <Price $isPaid={true}>
          <DataItem icon={<HiOutlineCurrencyDollar />} label={`Total price`}>
            %$420.00%
            {'%HAS_BREAKFAST%' && ` (%$300.00% cabin + %$120.00% breakfast)`}
          </DataItem>

          <p>{'%BOOKING_IS_PAID%' ? 'Paid' : 'Will pay at property'}</p>
        </Price>
      </Section>

      <Footer>
        <p>Booked %Tue, Jul 29 2025, 1:08 PM%</p>
      </Footer>
    </StyledBookingDataBox>
  );
}
