import styled from 'styled-components';

const StyledFormRow = styled.div`
  padding: 1.2rem 0;

  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.4rem;
  color: var(--color-red-700);
`;

interface FormRowVerticalProps {
  children: React.ReactNode;
  label?: React.ReactNode;
  htmlFor?: string;
  error?: string;
}

export default function FormRowVertical(props: FormRowVerticalProps) {
  const { children, label, htmlFor, error } = props;

  return (
    <StyledFormRow>
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
}
