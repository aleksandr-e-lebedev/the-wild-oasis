import { HiOutlineSun, HiOutlineMoon } from 'react-icons/hi2';

import ButtonIcon from './ButtonIcon';
import { useTheme } from '@/contexts/ThemeContext';

export default function DarkModeToggle() {
  // Global UI State Management
  const { modeIsDark, toggleMode } = useTheme();

  return (
    <ButtonIcon onClick={toggleMode}>
      {modeIsDark ? <HiOutlineSun /> : <HiOutlineMoon />}
    </ButtonIcon>
  );
}
