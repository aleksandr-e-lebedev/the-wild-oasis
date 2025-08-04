import styled from 'styled-components';

import Button from './Button';
import Heading from './Heading';

const StyledConfirmDelete = styled.div`
  width: 40rem;

  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  & p {
    margin-bottom: 1.2rem;
    color: var(--color-grey-500);
  }

  & div {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

export interface ConfirmDeleteProps {
  resourceName: string;
  disabled: boolean;
  onCloseModal: () => void;
  onConfirm: () => void;
}

export default function ConfirmDelete(props: ConfirmDeleteProps) {
  const { resourceName, disabled, onCloseModal, onConfirm } = props;

  return (
    <StyledConfirmDelete>
      <Heading as="h3">Delete {resourceName}</Heading>
      <p>
        Are you sure you want to delete this {resourceName} permanently? This
        action cannot be undone.
      </p>

      <div>
        <Button
          type="button"
          $variation="secondary"
          disabled={disabled}
          onClick={onCloseModal}
        >
          Cancel
        </Button>
        <Button
          type="button"
          $variation="danger"
          disabled={disabled}
          onClick={onConfirm}
        >
          Delete
        </Button>
      </div>
    </StyledConfirmDelete>
  );
}
