import styled from 'styled-components';

const StyledFormRow = styled.div`
  padding: 1.2rem 0;

  display: grid;
  grid-template-columns: 24rem 1fr 1.2fr;
  align-items: center;
  gap: 2.4rem;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;

export interface FormRowProps {
  children: React.ReactNode;
  label?: string;
  htmlFor?: string;
  error?: string;
}

export default function FormRow(props: FormRowProps) {
  const { children, label, htmlFor, error } = props;

  return (
    <StyledFormRow>
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
}
