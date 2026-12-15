'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ExternalLink,
  GraduationCap,
  MapPin,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import type { SessionUser } from '@/lib/auth/session';
import { BrandLogo } from './brand-logo';
import { SessionInactivityGuard } from './session-inactivity-guard';

const NAV_ITEMS = [
  { href: '/', label: 'Inicio' },
  { href: '/cursos', label: 'Cursos Online' },
  { href: '/predicas', label: 'Prédicas' },
  { href: '/institucional', label: 'Doctrinas' },
];

export function PublicShell({
  user,
  isLanding = false,
  wide = false,
  children,
}: {
  user: SessionUser | null;
  isLanding?: boolean;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const showAssistantLink =
    pathname.startsWith('/cursos') || pathname.startsWith('/predicas');

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isLanding ? 'bg-[#241A13]' : 'bg-[#FAF7F1]'
      }`}
    >
      <header
        className={`${
          isLanding
            ? 'fixed top-0 left-0 right-0 bg-[#1B130E]/90'
            : 'sticky top-0 bg-[#241A13]'
        } z-30 border-b border-white/10 text-white`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4">
          <div className="justify-self-start">
            <BrandLogo href="/" />
          </div>

          <nav className="hidden md:flex items-center justify-center gap-2 justify-self-center">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition-colors ${
                    active
                      ? 'bg-[#A46B29] text-white border-[#A46B29]'
                      : 'border-[#E9D5B5]/50 text-[#FAF7F1] hover:border-[#E9D5B5] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center justify-end gap-2 justify-self-end">
            {user && showAssistantLink && (
              <Link
                href="/asistente"
                className="px-4 py-1.5 rounded-full border border-[#E9D5B5]/55 text-xs font-semibold uppercase tracking-wider text-[#FAF7F1] hover:bg-white/10 flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Asistente IA</span>
              </Link>
            )}
            {user ? (
              <Link
                href={
                  user.rol === 'admin'
                    ? '/panel'
                    : user.rol === 'profesor'
                      ? '/gestion/cursos'
                      : '/mi-aprendizaje'
                }
                className="px-4 py-1.5 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#88561D] flex items-center gap-1.5"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Campus</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="px-4 py-1.5 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#88561D] transition-colors"
              >
                Ingresar
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-full border border-[#E9D5B5]/45 text-[#FAF7F1]"
            aria-label="Menú"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-white/15 bg-[#241A13] px-4 py-4 space-y-3">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border text-center ${
                      active
                        ? 'bg-[#A46B29] text-white border-[#A46B29]'
                        : 'border-[#E9D5B5]/45 text-[#FAF7F1]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="pt-3 border-t border-white/15 flex gap-2">
              {user ? (
                <Link
                  href="/mi-aprendizaje"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 py-2 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase text-center"
                >
                  Ir al Campus
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 py-2 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase text-center"
                >
                  Ingresar
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {isLanding ? (
        <main className="flex-1 w-full">{children}</main>
      ) : (
        <main
          className={`flex-1 ${
            wide ? 'max-w-[1380px]' : 'max-w-6xl'
          } w-full mx-auto px-4 py-6 sm:py-8`}
        >
          {children}
        </main>
      )}

      <footer className="bg-[#1C140E] text-[#CFC4B4] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm items-start">
          <div className="space-y-2.5">
            <BrandLogo href="/" compact showSubtitle={false} />
            <p className="text-xs text-[#B3A593] leading-relaxed max-w-xs">
              Plataforma de formación teológica. Educación continua, gratuita y
              asincrónica.
            </p>
          </div>
          <div className="space-y-2 text-xs">
            <div className="font-semibold text-[#FAF7F1] uppercase tracking-wider mb-1">
              Explorar
            </div>
            <div>
              <Link href="/cursos" className="text-[#B3A593] hover:text-white">
                Cursos Online
              </Link>
            </div>
            <div>
              <Link href="/predicas" className="text-[#B3A593] hover:text-white">
                Prédicas y Transcripciones
              </Link>
            </div>
            <div>
              <Link
                href="/institucional"
                className="text-[#B3A593] hover:text-white"
              >
                Nuestras Doctrinas
              </Link>
            </div>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="font-semibold text-[#FAF7F1] uppercase tracking-wider">
              Congregación
            </div>
            <div className="flex items-start gap-1.5 text-[#D8CBB8]">
              <MapPin className="w-3.5 h-3.5 text-[#D4A366] shrink-0 mt-0.5" />
              <span>Crisóstomo Álvarez 22, San Miguel de Tucumán</span>
            </div>

            <div className="w-full max-w-[230px] rounded-lg overflow-hidden border border-white/15 bg-[#241A13]">
              <iframe
                title="Ubicación GPS — Crisóstomo Álvarez 22, San Miguel de Tucumán"
                src="https://maps.google.com/maps?q=Crisostomo%20Alvarez%2022,%20San%20Miguel%20de%20Tucuman,%20Tucuman,%20Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-24 border-0"
              />
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Crisostomo+Alvarez+22,+San+Miguel+de+Tucuman,+Tucuman,+Argentina"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#D4A366] hover:text-[#F5E1BE] font-medium transition-colors"
            >
              <span>Ver ubicación en GPS</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      {user && <SessionInactivityGuard />}
    </div>
  );
}
