import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';

export default function useActiveNav() {
  const { pathname } = useLocation();

  return useCallback(
    (isActive, activePaths = []) =>
      isActive ||
      activePaths.some(
        (path) => pathname === path || pathname.startsWith(`${path}/`),
      ),
    [pathname],
  );
}
