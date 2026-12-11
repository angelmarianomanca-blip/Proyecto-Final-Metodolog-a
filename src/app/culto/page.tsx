import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth/session';
import { obtenerConfiguracionCulto } from '@/services/culto';
import { CampusShell } from '@/components/campus-shell';
import { CultoClient } from '@/components/culto-client';

export default async function CultoPage() {
  const user = await getSessionUser();
  if (!user) redirect('/login');

  const config = await obtenerConfiguracionCulto();

  return (
    <CampusShell user={user} wide>
      <CultoClient initialConfig={config} role={user.rol} />
    </CampusShell>
  );
}
