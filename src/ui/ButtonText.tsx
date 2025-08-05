import styled from 'styled-components';

const ButtonText = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);

  font-weight: 500;
  text-align: center;
  color: var(--color-brand-600);

  background: none;
  transition: all 0.3s;

  &:hover,
  &:active {
    color: var(--color-brand-700);
  }
`;

export default ButtonText;
