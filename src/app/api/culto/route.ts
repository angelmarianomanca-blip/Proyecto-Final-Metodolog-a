import { apiHandler } from '@/lib/api/handler';
import {
  editarConfiguracionCulto,
  obtenerConfiguracionCulto,
} from '@/services/culto';

export const GET = apiHandler(async () => ({
  config: await obtenerConfiguracionCulto(),
}), { requireAuth: true });

export const PUT = apiHandler(
  async ({ user, json }) => ({
    config: await editarConfiguracionCulto(user, await json()),
  }),
  { requireAuth: true }
);
