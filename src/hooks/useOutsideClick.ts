import { useRef, useEffect } from 'react';

export function useOutsideClick(handler: () => void, listenCapturing = true) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node | null)) {
        handler();
      }
    }

    window.addEventListener('click', handleClick, listenCapturing);

    return () => {
      window.removeEventListener('click', handleClick, listenCapturing);
    };
  }, [handler, listenCapturing]);

  return ref;
}
