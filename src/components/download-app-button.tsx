'use client';

import * as React from 'react';
import { Check, Copy, Download, Share2, Smartphone, X } from 'lucide-react';
import { toast } from 'sonner';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const MIN_DESKTOP_WIDTH_QUERY = '(min-width: 768px)';

export function DownloadAppButton({
  variant = 'dark',
}: {
  variant?: 'dark' | 'light';
}) {
  const [isLargeScreen, setIsLargeScreen] = React.useState<boolean>(true);
  const [isStandalone, setIsStandalone] = React.useState<boolean>(false);
  const [deferredPrompt, setDeferredPrompt] =
    React.useState<BeforeInstallPromptEvent | null>(null);
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [installing, setInstalling] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;

    // Detectar si ya está abierta como app instalada
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;
    setIsStandalone(standalone);

    // Detectar dinámicamente el tamaño de pantalla: si es chica (< 768px), ocultar la opción
    const mql = window.matchMedia(MIN_DESKTOP_WIDTH_QUERY);
    const handleMediaChange = () => {
      const large = mql.matches;
      setIsLargeScreen(large);
      if (!large) setOpen(false);
    };
    handleMediaChange();
    mql.addEventListener('change', handleMediaChange);

    // Escuchar evento nativo de instalación PWA
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setOpen(false);
      toast.success('¡App instalada correctamente!');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      mql.removeEventListener('change', handleMediaChange);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  if (!isLargeScreen || isStandalone) {
    return null;
  }

  const appUrl =
    typeof window !== 'undefined' ? window.location.origin : '';

  const handleNativeInstall = async () => {
    if (!deferredPrompt) return;
    setInstalling(true);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setDeferredPrompt(null);
        setOpen(false);
      }
    } finally {
      setInstalling(false);
    }
  };

  const handleCopyLink = async () => {
    if (!appUrl) return;
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      toast.success('Enlace copiado. Abrilo en tu celular para instalar la app.');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      toast.error('No se pudo copiar el enlace.');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
          variant === 'dark'
            ? 'border border-[#D4A366]/65 text-[#F7E3BA] hover:bg-[#A46B29] hover:text-white hover:border-[#A46B29]'
            : 'border border-[#D6CBB8] text-[#241A13] hover:bg-[#FAF7F1]'
        }`}
        title="Descargar la app para celular"
      >
        <Smartphone className="w-3.5 h-3.5" />
        <span>Descargar App</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-app-title"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-[#E3DACB] rounded-2xl shadow-2xl overflow-hidden text-[#241A13]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#241A13] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#A46B29] flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4 text-white" />
                </span>
                <div>
                  <h2 id="download-app-title" className="text-sm font-bold">
                    Descargar App en tu Celular
                  </h2>
                  <p className="text-[11px] text-[#E9D5B5]">
                    Llevá tus cursos, prédicas y asistente IA a donde vayas
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {deferredPrompt && (
                <button
                  type="button"
                  disabled={installing}
                  onClick={handleNativeInstall}
                  className="w-full py-2.5 px-4 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#88561D] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {installing
                      ? 'Preparando instalación...'
                      : 'Instalar App Ahora'}
                  </span>
                </button>
              )}

              <div className="rounded-xl bg-[#FAF7F1] border border-[#E3DACB] p-3.5 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#A46B29]">
                  1. Abrí la plataforma en tu celular
                </div>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-xs bg-white border border-[#E3DACB] rounded-lg px-3 py-2 text-[#241A13] truncate">
                    {appUrl || 'https://proyecto-final-metodolog-a.vercel.app'}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="px-3 py-2 rounded-lg bg-[#241A13] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#A46B29] transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-[#E3DACB] p-3.5 space-y-1.5">
                  <div className="font-bold text-[#241A13] flex items-center gap-1.5">
                    <Download className="w-3.5 h-3.5 text-[#A46B29]" />
                    <span>Android (Chrome)</span>
                  </div>
                  <ol className="text-[#66584B] space-y-1 list-decimal list-inside leading-relaxed">
                    <li>Abrí el enlace en Chrome.</li>
                    <li>Tocá el menú (⋮) arriba a la derecha.</li>
                    <li>
                      Elegí <strong>«Instalar aplicación»</strong> o{' '}
                      <strong>«Agregar a pantalla principal»</strong>.
                    </li>
                  </ol>
                </div>

                <div className="rounded-xl border border-[#E3DACB] p-3.5 space-y-1.5">
                  <div className="font-bold text-[#241A13] flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-[#A46B29]" />
                    <span>iPhone (Safari)</span>
                  </div>
                  <ol className="text-[#66584B] space-y-1 list-decimal list-inside leading-relaxed">
                    <li>Abrí el enlace en Safari.</li>
                    <li>
                      Tocá el botón <strong>Compartir</strong> abajo.
                    </li>
                    <li>
                      Tocá <strong>«Agregar a inicio»</strong> y confirmá.
                    </li>
                  </ol>
                </div>
              </div>

              <p className="text-[11px] text-[#66584B] text-center">
                Funciona como aplicación nativa sin ocupar espacio en tu
                celular.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
