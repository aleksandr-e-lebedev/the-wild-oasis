import styled from 'styled-components';

import Logo from './Logo';
import MainNav from './MainNav';

const StyledSidebar = styled.aside`
  grid-area: sidebar;

  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);

  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  background-color: var(--color-grey-0);
`;

export default function Sidebar() {
  return (
    <StyledSidebar>
      <Logo />
      <MainNav />
    </StyledSidebar>
  );
}
