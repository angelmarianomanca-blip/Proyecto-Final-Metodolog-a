import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Iglesia de Cristo · Formación Teológica',
    short_name: 'Formación Teológica',
    description:
      'Plataforma de formación bíblica y teológica gratuita y asincrónica: cursos, prédicas con transcripción y asistente teológico de IA.',
    start_url: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FAF7F1',
    theme_color: '#241A13',
    lang: 'es',
    categories: ['education', 'books'],
    icons: [
      {
        src: '/icons/app-icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icons/app-icon-maskable.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'maskable',
      },
    ],
  };
}
