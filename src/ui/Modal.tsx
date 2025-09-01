import { cloneElement, createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import { HiXMark } from 'react-icons/hi2';

import { useOutsideClick } from '@/hooks/useOutsideClick';
import { useKey } from '@/hooks/useKey';

const StyledModal = styled.div`
  border-radius: var(--border-radius-lg);
  padding: 3.2rem 4rem;

  position: fixed;
  top: 50%;
  left: 50%;

  transform: translate(-50%, -50%);

  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-lg);

  transition: all 0.5s;
`;

const Overlay = styled.div`
  width: 100%;
  height: 100vh;

  position: fixed;
  top: 0;
  left: 0;

  z-index: 1000;

  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);

  transition: all 0.5s;
`;

const CloseButton = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);

  padding: 0.4rem;

  position: absolute;
  top: 1.2rem;
  right: 1.9rem;

  transform: translateX(0.8rem);
  background: none;

  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-500);
  }
`;

interface Context {
  openName: string;
  open: React.Dispatch<React.SetStateAction<string>>;
  close: () => void;
}

const ModalContext = createContext<Context>({
  openName: '',
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  open: () => {},
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  close: () => {},
});
ModalContext.displayName = 'ModalState';

interface ModalProps {
  children: React.ReactNode;
}

function Modal({ children }: ModalProps) {
  const [openName, setOpenName] = useState('');

  const open = setOpenName;

  function close() {
    setOpenName('');
  }

  return (
    <ModalContext.Provider value={{ openName, open, close }}>
      {children}
    </ModalContext.Provider>
  );
}

interface OpenProps {
  children: React.ReactElement;
  opens: string;
}

function Open({ children, opens: opensWindowName }: OpenProps) {
  const { open } = useContext(ModalContext);

  // https://react.dev/reference/react/cloneElement
  return cloneElement(children, {
    onClick: (e) => {
      open(opensWindowName);
    },
  });
}

interface WindowProps {
  children: React.ReactElement;
  name: string;
}

function Window({ children, name }: WindowProps) {
  const { openName, close } = useContext(ModalContext);

  const modalRef = useOutsideClick(close, true);

  useKey('Escape', close);

  if (name !== openName) return null;

  // https://react.dev/reference/react-dom/createPortal
  return createPortal(
    <Overlay>
      <StyledModal ref={modalRef as React.RefObject<HTMLDivElement>}>
        <CloseButton onClick={close}>
          <HiXMark />
        </CloseButton>
        {/* https://react.dev/reference/react/cloneElement */}
        <div>{cloneElement(children, { onCloseModal: close })}</div>
      </StyledModal>
    </Overlay>,
    document.body,
  );
}

Modal.Open = Open;
Modal.Window = Window;

export default Modal;

/* 
  Why do we need to use this portal?

  The main reason why a portal becomes necessary is in order to avoid conflicts whit the CSS property overflow set to hidden. So many times we build a component like a modal and it works just fine but then some other developer will reuse it somewhere else and that somewhere else might be a place where the modal will get cut off by overflow hidden set on the parent. So this is all about reusability and making sure that the component will never be cut off by an overflow property set to hidden on some parent element. So in order to avoid this kind of situation we simply render the modal completely outside of the rest of the DOM. So basically on top of the DOM tree.
*/
