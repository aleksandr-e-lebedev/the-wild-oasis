import styled from 'styled-components';

import Spinner from '@/ui/Spinner';

import Row from '@/ui/Row';
import Heading from '@/ui/Heading';
import TodayItem from './TodayItem';

import { useTodayActivity } from './useTodayActivity';

const StyledToday = styled.div`
  grid-column: 1 / span 2;

  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  padding: 3.2rem;
  padding-top: 2.4rem;

  display: flex;
  flex-direction: column;
  gap: 2.4rem;

  background-color: var(--color-grey-0);
`;

const TodayList = styled.ul`
  overflow: scroll;
  overflow-x: hidden;

  /* Removing scrollbars for webkit, firefox, and ms, respectively */
  &::-webkit-scrollbar {
    width: 0 !important;
  }

  scrollbar-width: none;
  -ms-overflow-style: none;
`;

const NoActivity = styled.p`
  margin-top: 0.8rem;

  font-size: 1.8rem;
  font-weight: 500;
  text-align: center;
`;

export default function TodayActivity() {
  // Global Remote State
  const { isLoading, activities } = useTodayActivity();

  return (
    <StyledToday>
      <Row $variant="horizontal">
        <Heading as="h2">Today</Heading>
      </Row>

      {isLoading ? (
        <Spinner />
      ) : !activities?.length ? (
        <NoActivity>No activity today...</NoActivity>
      ) : (
        <TodayList>
          {activities.map((activity) => (
            <TodayItem key={activity.id} activity={activity} />
          ))}
        </TodayList>
      )}
    </StyledToday>
  );
}

/* 
  Location of this component.

  This TodayActivity component is actually located in the check-in-out folder because this one here will really allow us to check users in and out. So it's really more about check-in and check-out. And so therefore it is in this folder, even though technically in the application layout it will appear in the dashboard. But these folders here are about the features and not about where the components appear in the UI.
*/

/* 
  What an activity means.

  In our application, an activity means that there is a guest arriving or leaving at that day.
*/
