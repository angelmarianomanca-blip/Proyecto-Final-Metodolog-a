import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Iglesia de Cristo · Formación Teológica',
    short_name: 'Iglesia de Cristo',
    description:
      'Plataforma de formación bíblica y teológica gratuita y asincrónica: cursos, prédicas con transcripción y asistente teológico de IA.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FAF7F1',
    theme_color: '#241A13',
    lang: 'es',
    categories: ['education', 'books'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
