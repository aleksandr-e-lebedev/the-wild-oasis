import styled, { css } from 'styled-components';

const variants = {
  horizontal: css`
    justify-content: space-between;
    align-items: center;
  `,
  vertical: css`
    flex-direction: column;
    gap: 1.6rem;
  `,
};

export interface RowProps {
  $variant?: 'horizontal' | 'vertical';
}

const Row = styled.div<RowProps>`
  display: flex;

  ${(props) => variants[props.$variant ?? 'vertical']}
`;

export default Row;
