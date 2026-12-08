'use client';

import * as React from 'react';

/**
 * Observador liviano basado en IntersectionObserver (0 trabajo en el hilo principal durante el scroll).
 * Hace aparecer cada sección y tarjeta con una animación suave y placentera al scrollear.
 */
export function ScrollGrowObserver() {
  React.useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>('.scroll-grow')
    );
    if (els.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => {
        el.dataset.reveal = 'visible';
      });
      return;
    }

    const vh = window.innerHeight || 800;

    // Ocultar inicialmente los elementos que están debajo de la primera pantalla
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.92) {
        el.dataset.reveal = 'visible';
      } else {
        el.dataset.reveal = 'hidden';
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.dataset.reveal = 'visible';
            observer.unobserve(target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    els.forEach((el) => {
      if (el.dataset.reveal === 'hidden') {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
