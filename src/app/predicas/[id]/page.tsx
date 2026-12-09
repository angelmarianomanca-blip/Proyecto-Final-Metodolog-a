import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { getSessionUser } from '@/lib/auth/session';
import { obtenerPredicaDetalle } from '@/services/predicas';
import { extractGoogleDriveFileId } from '@/lib/audio';
import { isApiError } from '@/lib/errors';
import { CampusShell } from '@/components/campus-shell';
import { PublicShell } from '@/components/public-shell';
import { PredicaPlayer } from '@/components/predica-player';
import { ContextualAiChat } from '@/components/contextual-ai-chat';
import { Stack } from '@/components/primitives';

export default async function PredicaDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [user, { id }] = await Promise.all([getSessionUser(), params]);

  let predica;
  try {
    predica = await obtenerPredicaDetalle(id);
  } catch (err) {
    if (isApiError(err) && err.status === 404) notFound();
    throw err;
  }

  // Nunca exponer el enlace privado/público de Google Drive en el cliente
  const safePredica = extractGoogleDriveFileId(predica.urlArchivoAudio)
    ? { ...predica, urlArchivoAudio: `/api/predicas/${predica.id}/audio` }
    : predica;

  const content = (
    <Stack className="gap-5">
        <Link
          href="/predicas"
          className="text-xs font-semibold uppercase tracking-wider text-[#66584B] hover:text-[#241A13] inline-flex items-center gap-1 w-fit"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Volver a prédicas</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 min-w-0">
            <PredicaPlayer
              predica={safePredica}
              isAuthenticated={Boolean(user)}
            />
          </div>
          <div
            id="chat-ia"
            className="lg:col-span-4 lg:sticky lg:top-20 min-w-0"
          >
            <ContextualAiChat
              tipo="predica"
              contextKey={`predica:${predica.id}`}
              tituloContexto={predica.titulo}
              subtituloContexto={`${predica.predicador} · ${predica.pasajeBiblico}`}
              predicaId={predica.id}
            />
          </div>
        </div>
    </Stack>
  );

  return user ? (
    <CampusShell user={user} wide>
      {content}
    </CampusShell>
  ) : (
    <PublicShell user={user} wide>
      {content}
    </PublicShell>
  );
}
