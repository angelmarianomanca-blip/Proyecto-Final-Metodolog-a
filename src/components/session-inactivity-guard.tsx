'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  SESSION_INACTIVITY_MINUTES,
  SESSION_INACTIVITY_MS,
  SESSION_LAST_ACTIVITY_KEY,
} from '@/lib/constants';

// Solo eventos intencionales (sin mousemove para no saturar el hilo principal)
const ACTIVITY_EVENTS: Array<keyof WindowEventMap> = [
  'pointerdown',
  'keydown',
  'touchstart',
];

const WRITE_THROTTLE_MS = 30_000;
const CHECK_INTERVAL_MS = 30_000;

export function SessionInactivityGuard() {
  const router = useRouter();
  const loggingOutRef = React.useRef(false);
  const lastActivityRef = React.useRef<number>(Date.now());
  const lastWriteRef = React.useRef<number>(0);

  React.useEffect(() => {
    const readLastActivity = (): number | null => {
      try {
        const raw = window.localStorage.getItem(SESSION_LAST_ACTIVITY_KEY);
        if (!raw) return null;
        const parsed = Number(raw);
        return Number.isFinite(parsed) ? parsed : null;
      } catch {
        return null;
      }
    };

    const writeLastActivity = (now: number) => {
      lastActivityRef.current = now;
      lastWriteRef.current = now;
      try {
        window.localStorage.setItem(SESSION_LAST_ACTIVITY_KEY, String(now));
      } catch {
        // Ignorar si localStorage no está disponible
      }
    };

    const triggerAutoLogout = async () => {
      if (loggingOutRef.current) return;
      loggingOutRef.current = true;
      try {
        window.localStorage.removeItem(SESSION_LAST_ACTIVITY_KEY);
      } catch {
        // Ignorar
      }
      try {
        await fetch('/api/auth/logout', { method: 'POST' });
      } catch {
        // Aunque falle la red, redirigimos al login
      }
      toast.info(
        `Tu sesión se cerró automáticamente tras ${SESSION_INACTIVITY_MINUTES} minutos de inactividad. Volvé a iniciar sesión.`
      );
      router.push('/login');
      router.refresh();
    };

    const checkInactivity = () => {
      if (loggingOutRef.current) return;
      const stored = readLastActivity();
      const now = Date.now();
      const latest = Math.max(stored ?? 0, lastActivityRef.current);
      if (stored === null) {
        writeLastActivity(now);
        return;
      }
      if (now - latest >= SESSION_INACTIVITY_MS) {
        void triggerAutoLogout();
      }
    };

    // Actualización puramente en memoria (O(1), 0 I/O síncrono) con sync esporádico
    const handleActivity = () => {
      if (loggingOutRef.current) return;
      const now = Date.now();
      if (now - lastActivityRef.current >= SESSION_INACTIVITY_MS) {
        checkInactivity();
        return;
      }
      lastActivityRef.current = now;
      if (now - lastWriteRef.current >= WRITE_THROTTLE_MS) {
        writeLastActivity(now);
      }
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        checkInactivity();
      }
    };

    checkInactivity();

    for (const evt of ACTIVITY_EVENTS) {
      window.addEventListener(evt, handleActivity, { passive: true });
    }
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    const intervalId = window.setInterval(checkInactivity, CHECK_INTERVAL_MS);

    return () => {
      for (const evt of ACTIVITY_EVENTS) {
        window.removeEventListener(evt, handleActivity);
      }
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      window.clearInterval(intervalId);
    };
  }, [router]);

  return null;
}
