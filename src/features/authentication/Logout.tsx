import { HiArrowRightOnRectangle } from 'react-icons/hi2';

import ButtonIcon from '@/ui/ButtonIcon';
import SpinnerMini from '@/ui/SpinnerMini';

export default function Logout() {
  // Global Remote State Management
  const isPending = false;
  const logout = () => {
    return;
  };

  return (
    <ButtonIcon
      onClick={() => {
        logout();
      }}
      disabled={isPending}
    >
      {!isPending ? <HiArrowRightOnRectangle /> : <SpinnerMini />}
    </ButtonIcon>
  );
}
