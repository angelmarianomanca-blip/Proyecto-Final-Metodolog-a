import { apiHandler } from '@/lib/api/handler';
import { consultarAsistenteContextual } from '@/services/ia';

export const POST = apiHandler(
  async ({ user, json }) => consultarAsistenteContextual(user, await json()),
  { requireAuth: false, status: 200 }
);
