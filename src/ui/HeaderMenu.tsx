import { useNavigate } from 'react-router';
import styled from 'styled-components';
import { HiOutlineUser } from 'react-icons/hi2';

import ButtonIcon from './ButtonIcon';
import DarkModeToggle from './DarkModeToggle';
import Logout from '@/features/authentication/Logout';

const StyledHeaderMenu = styled.ul`
  display: flex;
  gap: 0.4rem;
`;

export default function HeaderMenu() {
  // Global UI/Navigation State
  const navigate = useNavigate();

  return (
    <StyledHeaderMenu>
      <li>
        <ButtonIcon
          onClick={() => {
            void navigate('account');
          }}
        >
          <HiOutlineUser />
        </ButtonIcon>
      </li>

      <li>
        <DarkModeToggle />
      </li>

      <li>
        <Logout />
      </li>
    </StyledHeaderMenu>
  );
}
