import styled from 'styled-components';

const StyledStat = styled.div`
  padding: 1.6rem;

  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  display: grid;
  grid-template-columns: 6.4rem 1fr;
  grid-template-rows: auto auto;
  column-gap: 1.6rem;
  row-gap: 0.4rem;

  background-color: var(--color-grey-0);
`;

// See GlobalStyles
type Color =
  | 'brand'
  | 'grey'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'silver'
  | 'indigo'
  | 'red';

const Icon = styled.div<{ $color: Color }>`
  grid-row: 1 / -1;

  border-radius: 50%;

  display: flex;
  justify-content: center;
  align-items: center;

  aspect-ratio: 1;

  /* Make these dynamic, based on the received prop */
  background-color: var(--color-${(props) => props.$color}-100);

  & svg {
    width: 3.2rem;
    height: 3.2rem;
    color: var(--color-${(props) => props.$color}-700);
  }
`;

const Title = styled.h5`
  align-self: end;

  font-size: 1.2rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4px;

  color: var(--color-grey-500);
`;

const Value = styled.p`
  font-size: 2.4rem;
  font-weight: 500;
  line-height: 1;
`;

export interface StatProps {
  title: string;
  value: string | number;
  color: Color;
  icon: React.ReactNode;
}

export default function Stat({ title, value, color, icon }: StatProps) {
  return (
    <StyledStat>
      <Icon $color={color}>{icon}</Icon>
      <Title>{title}</Title>
      <Value>{value}</Value>
    </StyledStat>
  );
}
