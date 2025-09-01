/* eslint-disable @typescript-eslint/no-empty-function */
import { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { HiEllipsisVertical } from 'react-icons/hi2';
import styled from 'styled-components';

import { useOutsideClick } from '@/hooks/useOutsideClick';
import { useKey } from '@/hooks/useKey';

const Menu = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
`;

const StyledToggle = styled.button`
  padding: 0.4rem;

  border: none;
  border-radius: var(--border-radius-sm);

  background: none;
  transform: translateX(0.8rem);

  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-700);
  }
`;

interface StyledListProps {
  $position: {
    x: number;
    y: number;
  };
}

const StyledList = styled.ul<StyledListProps>`
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-md);

  position: fixed;
  top: ${(props) => props.$position.y}px;
  right: ${(props) => props.$position.x}px;

  background-color: var(--color-grey-0);
`;

const StyledButton = styled.button`
  width: 100%;
  padding: 1.2rem 2.4rem;
  border: none;

  font-size: 1.4rem;
  text-align: left;

  display: flex;
  align-items: center;
  gap: 1.6rem;

  background: none;
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }
`;

interface MenusContext {
  openId: string;
  open: React.Dispatch<React.SetStateAction<string>>;
  close: () => void;
  position: Position;
  setPosition: React.Dispatch<React.SetStateAction<Position>>;
}

const MenusContext = createContext<MenusContext>({
  openId: '',
  open: () => {},
  close: () => {},
  position: { x: 0, y: 0 },
  setPosition: () => {},
});

MenusContext.displayName = 'MenusState';

export interface MenusProps {
  children: React.ReactNode;
}

interface Position {
  x: number;
  y: number;
}

function Menus({ children }: MenusProps) {
  // Local UI State
  const [openId, setOpenId] = useState('');
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });

  const open = setOpenId;

  function close() {
    setOpenId('');
  }

  return (
    <MenusContext.Provider
      value={{ openId, open, close, position, setPosition }}
    >
      {children}
    </MenusContext.Provider>
  );
}

interface ToggleProps {
  id: string;
}

function Toggle({ id }: ToggleProps) {
  const { openId, open, close, setPosition } = useContext(MenusContext);

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    // To make closing work when clicking on a button and when clicking outside the menu
    e.stopPropagation();

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const rect = e.target.closest('button').getBoundingClientRect() as DOMRect;

    setPosition({
      x: window.innerWidth - rect.width - rect.x,
      y: rect.y + rect.height + 8,
    });

    if (openId === '' || openId !== id) {
      open(id);
    } else {
      close();
    }
  }

  return (
    <StyledToggle onClick={handleClick}>
      <HiEllipsisVertical />
    </StyledToggle>
  );
}

interface ListProps {
  children: React.ReactNode;
  id: string;
}

function List({ children, id }: ListProps) {
  const { openId, position, close } = useContext(MenusContext);

  // To make closing work when clicking on a button
  const listRef = useOutsideClick(close, false);

  // Closing will work when pressing Escape and when pressing the open button
  useKey('Escape', close);

  if (openId !== id) return null;

  return createPortal(
    <StyledList
      ref={listRef as React.RefObject<HTMLUListElement>}
      $position={position}
    >
      {children}
    </StyledList>,
    document.body,
  );
}

type BuiltInButtonProps = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

interface ButtonProps extends BuiltInButtonProps {
  icon?: React.ReactNode;
}

function Button({ children, icon, onClick }: ButtonProps) {
  const { close } = useContext(MenusContext);

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(e);
    close();
  }

  return (
    <li>
      <StyledButton onClick={handleClick}>
        {icon}
        <span>{children}</span>
      </StyledButton>
    </li>
  );
}

Menus.Menu = Menu;
Menus.Toggle = Toggle;
Menus.List = List;
Menus.Button = Button;

export default Menus;
