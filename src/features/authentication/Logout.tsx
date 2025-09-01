import { HiArrowRightOnRectangle } from 'react-icons/hi2';

import ButtonIcon from '@/ui/ButtonIcon';
import SpinnerMini from '@/ui/SpinnerMini';
import { useLogout } from './useLogout';

export default function Logout() {
  // Global Remote State
  const { isPending, logout } = useLogout();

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
