import styled from 'styled-components';

const StyledDataItem = styled.div`
  padding: 0.8rem 0;

  display: flex;
  align-items: center;
  gap: 1.6rem;
`;

const Label = styled.span`
  display: flex;
  align-items: center;
  gap: 0.8rem;

  font-weight: 500;

  & svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-brand-600);
  }
`;

export interface DataItemProps {
  children: React.ReactNode;
  icon: React.ReactNode;
  label: React.ReactNode;
}

export default function DataItem({ children, icon, label }: DataItemProps) {
  return (
    <StyledDataItem>
      <Label>
        {icon}
        <span>{label}</span>
      </Label>
      {children}
    </StyledDataItem>
  );
}
