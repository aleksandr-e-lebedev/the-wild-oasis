import styled from 'styled-components';

import { useTheme } from '@/contexts/ThemeContext';

import darkLogo from '@/assets/logo-dark.png';
import lightLogo from '@/assets/logo-light.png';

const StyledLogo = styled.div`
  text-align: center;
`;

const Img = styled.img`
  width: auto;
  height: 9.6rem;
`;

export default function Logo() {
  // Global UI State Management
  const { modeIsDark } = useTheme();

  return (
    <StyledLogo>
      <Img src={modeIsDark ? darkLogo : lightLogo} alt="Logo" />
    </StyledLogo>
  );
}
