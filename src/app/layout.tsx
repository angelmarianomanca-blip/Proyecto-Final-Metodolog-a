import * as React from 'react';
import type { Metadata, Viewport } from 'next';
import { Toaster } from 'sonner';
import { NavigationProgress } from '@/components/navigation-progress';
import { PwaRegistrar } from '@/components/pwa-registrar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Iglesia de Cristo · Plataforma de Formación Teológica Autodidacta',
  description:
    'Formación bíblica y teológica gratuita, continua y asincrónica. Cursos estructurados, prédicas con transcripción 1:1, foros moderados y asistente pedagógico de IA.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Formación Teológica',
  },
  icons: {
    icon: '/icons/app-icon.svg',
    apple: '/icons/app-icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#241A13',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#FAF7F1] text-[#241A13] antialiased">
        <React.Suspense fallback={null}>
          <NavigationProgress />
        </React.Suspense>
        <PwaRegistrar />
        {children}
        <Toaster position="bottom-center" richColors />
      </body>
    </html>
  );
}
