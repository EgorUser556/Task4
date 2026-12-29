import { useCallback, useRef, useState } from 'react';
import useClickOutside from './useClickOutside';

export default function useBurgerMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
  const close = useCallback(() => setIsOpen(false), []);

  useClickOutside(menuRef, close, isOpen);

  return { isOpen, toggle, close, menuRef };
}
