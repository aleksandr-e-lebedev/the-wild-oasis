import styled from 'styled-components';

const FileInput = styled.input.attrs({ type: 'file' })`
  border-radius: var(--border-radius-sm);
  font-size: 1.4rem;

  &::file-selector-button {
    margin-right: 1.2rem;
    padding: 0.8rem 1.2rem;

    border: none;
    border-radius: var(--border-radius-sm);

    font: inherit;
    font-weight: 500;
    color: var(--color-brand-50);

    background-color: var(--color-brand-600);
    cursor: pointer;
    transition:
      color 0.2s,
      background-color 0.2s;

    &:hover {
      background-color: var(--color-brand-700);
    }
  }
`;

export default FileInput;
