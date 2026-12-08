'use client';

import * as React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

/**
 * Barra superior minimalista que reacciona al instante (0ms) al hacer clic
 * en cualquier enlace interno, dando feedback visual inmediato durante navegaciones.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = React.useState(false);

  // Finalizar indicador cuando la nueva ruta terminó de montarse
  React.useEffect(() => {
    setNavigating(false);
  }, [pathname, searchParams]);

  React.useEffect(() => {
    let safetyTimer: number | null = null;

    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        anchor.target === '_blank' ||
        anchor.hasAttribute('download')
      ) {
        return;
      }

      try {
        const dest = new URL(anchor.href, window.location.origin);
        if (dest.origin !== window.location.origin) return;
        if (
          dest.pathname === window.location.pathname &&
          dest.search === window.location.search
        ) {
          return;
        }
        setNavigating(true);
        if (safetyTimer) window.clearTimeout(safetyTimer);
        safetyTimer = window.setTimeout(() => setNavigating(false), 8000);
      } catch {
        // Ignorar URL inválida
      }
    };

    document.addEventListener('click', handleClick, { capture: true });
    return () => {
      document.removeEventListener('click', handleClick, { capture: true });
      if (safetyTimer) window.clearTimeout(safetyTimer);
    };
  }, []);

  if (!navigating) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] overflow-hidden bg-[#241A13]/20 pointer-events-none"
    >
      <div className="nav-progress-bar h-full w-full bg-gradient-to-r from-[#A46B29] via-[#F3DFC1] to-[#D4A366]" />
    </div>
  );
}
