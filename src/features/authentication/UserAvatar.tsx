import styled from 'styled-components';

import defaultUserAvatar from '@/assets/default-user.jpg';

const StyledUserAvatar = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;

  font-size: 1.4rem;
  font-weight: 500;
  color: var(--color-grey-600);
`;

const Avatar = styled.img`
  display: block;
  width: 3.6rem;

  border-radius: 50%;

  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;

  outline: 2px solid var(--color-grey-100);
`;

export default function UserAvatar() {
  // Global Remote State
  const user = null;

  return (
    <StyledUserAvatar>
      <Avatar src={defaultUserAvatar} alt="Avatar of %USER_NAME%" />
      <span>%USER_NAME%</span>
    </StyledUserAvatar>
  );
}
