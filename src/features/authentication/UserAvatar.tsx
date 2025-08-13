import styled from 'styled-components';

import defaultUserAvatar from '@/assets/default-user.jpg';

import type { UserMetadata } from '@/services/apiAuth';
import { useUser } from './useUser';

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
  const { user } = useUser();

  return (
    <StyledUserAvatar>
      <Avatar
        src={(user?.user_metadata as UserMetadata).avatar || defaultUserAvatar}
        alt={`Avatar of ${(user?.user_metadata as UserMetadata).fullName}`}
      />
      <span>{(user?.user_metadata as UserMetadata).fullName}</span>
    </StyledUserAvatar>
  );
}
