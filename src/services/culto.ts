import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { cultoConfiguracion } from '@/db/schema';
import type { CultoConfiguracion } from '@/lib/culto';
import type { SessionUser } from '@/lib/auth/session';
import { ApiError } from '@/lib/errors';
import { editarCultoSchema, parseOrThrow } from '@/lib/schemas';
import { requireRoles } from './_helpers';

async function ensureCultoConfiguracion() {
  await db
    .insert(cultoConfiguracion)
    .values({ id: 1 })
    .onConflictDoNothing();

  const [config] = await db
    .select()
    .from(cultoConfiguracion)
    .where(eq(cultoConfiguracion.id, 1))
    .limit(1);

  if (!config) {
    throw new ApiError(
      500,
      'ERROR_INTERNO',
      'No se pudo cargar la configuración del culto.'
    );
  }
  return config;
}

function toCultoConfiguracion(
  config: Awaited<ReturnType<typeof ensureCultoConfiguracion>>
): CultoConfiguracion {
  return {
    meetUrl: config.meetUrl,
    whatsappNumero: config.whatsappNumero,
    enVivoManual: config.enVivoManual,
    devocionalInicio: config.devocionalInicio,
    devocionalFin: config.devocionalFin,
    cultoDominical: config.cultoDominical,
    transmisionInicio: config.transmisionInicio,
    transmisionFin: config.transmisionFin,
  };
}

export async function obtenerConfiguracionCulto(): Promise<CultoConfiguracion> {
  return toCultoConfiguracion(await ensureCultoConfiguracion());
}

export async function editarConfiguracionCulto(
  user: SessionUser | null,
  input: unknown
): Promise<CultoConfiguracion> {
  const editor = requireRoles(user, ['profesor', 'admin']);
  const data = parseOrThrow(editarCultoSchema, input);
  const esAdmin = editor.rol === 'admin';
  const camposSoloAdmin = [
    'whatsappNumero',
    'devocionalInicio',
    'devocionalFin',
    'cultoDominical',
    'transmisionInicio',
    'transmisionFin',
  ] as const;

  if (
    !esAdmin &&
    camposSoloAdmin.some((field) => data[field] !== undefined)
  ) {
    throw new ApiError(
      403,
      'SIN_PERMISO',
      'Solo administración puede editar horarios y WhatsApp.'
    );
  }

  await ensureCultoConfiguracion();
  await db
    .update(cultoConfiguracion)
    .set({
      meetUrl: data.meetUrl,
      enVivoManual: data.enVivoManual,
      ...(esAdmin && data.whatsappNumero !== undefined
        ? { whatsappNumero: data.whatsappNumero }
        : {}),
      ...(esAdmin && data.devocionalInicio !== undefined
        ? {
            devocionalInicio: data.devocionalInicio,
            devocionalFin: data.devocionalFin!,
            cultoDominical: data.cultoDominical!,
            transmisionInicio: data.transmisionInicio!,
            transmisionFin: data.transmisionFin!,
          }
        : {}),
    })
    .where(eq(cultoConfiguracion.id, 1));

  return obtenerConfiguracionCulto();
}
