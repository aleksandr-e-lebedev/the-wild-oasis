import styled, { css } from 'styled-components';

interface FormProps {
  $variant: 'regular' | 'modal';
}

const Form = styled.form<FormProps>`
  ${(props) =>
    props.$variant === 'regular' &&
    css`
      padding: 2.4rem 4rem;

      border: 1px solid var(--color-grey-100);
      border-radius: var(--border-radius-md);
      background-color: var(--color-grey-0);
    `}

  ${(props) =>
    props.$variant === 'modal' &&
    css`
      width: 80rem;
    `}
    
  font-size: 1.4rem;
  overflow: hidden;
`;

export default Form;
