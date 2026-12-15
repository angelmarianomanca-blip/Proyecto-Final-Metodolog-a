import * as React from 'react';
import type { Metadata, Viewport } from 'next';
import { Toaster } from 'sonner';
import { NavigationProgress } from '@/components/navigation-progress';
import { PwaRegistrar } from '@/components/pwa-registrar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Iglesia de Cristo · Plataforma de Formación Teológica',
  description:
    'Formación bíblica y teológica gratuita, continua y asincrónica. Cursos estructurados, prédicas con transcripción 1:1, foros moderados y asistente pedagógico de IA.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Iglesia de Cristo',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/app-icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/icons/icon-192.png',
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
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
