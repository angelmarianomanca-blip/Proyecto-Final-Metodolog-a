import { and, desc, eq, inArray, sql } from 'drizzle-orm';
import { db } from '@/db';
import {
  consultasForo,
  cursos,
  inscripciones,
  interaccionesChatIa,
  lecciones,
  modulos,
  predicas,
  progresoLecciones,
  roles,
  usuarios,
} from '@/db/schema';
import type { SessionUser } from '@/lib/auth/session';
import { requireRoles } from './_helpers';

function toArgentinaDayKey(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Argentina/Buenos_Aires',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
  return parts; // YYYY-MM-DD
}

/**
 * RF-23, CA-06: Devuelve en una sola consulta los indicadores KPI y series para gráficos Chart.js (Profesor y Admin).
 */
export async function obtenerDatosTablero(
  user: SessionUser | null,
  dias = 7
) {
  requireRoles(user, ['admin', 'profesor']);
  const totalDias = dias === 30 ? 30 : 7;

  const [
    alumnosActivosRow,
    cursosPubRows,
    allInscripciones,
    allPredicas,
    forosAbiertosRow,
    allInteracciones,
    allForos,
  ] = await Promise.all([
    db
      .select({ count: sql<number>`count(*)` })
      .from(usuarios)
      .innerJoin(roles, eq(usuarios.idRol, roles.idRol))
      .where(and(eq(roles.nombre, 'alumno'), eq(usuarios.activo, true))),
    db
      .select({ id: cursos.idCurso, titulo: cursos.titulo })
      .from(cursos)
      .where(eq(cursos.estado, 'publicado')),
    db.select().from(inscripciones),
    db
      .select({
        id: predicas.idPredica,
        titulo: predicas.titulo,
        predicador: predicas.predicador,
        pasajeBiblico: predicas.pasajeBiblico,
        reproducciones: predicas.reproducciones,
      })
      .from(predicas)
      .orderBy(desc(predicas.reproducciones)),
    db
      .select({ count: sql<number>`count(*)` })
      .from(consultasForo)
      .where(eq(consultasForo.estado, 'abierta')),
    db.select().from(interaccionesChatIa),
    db
      .select({ fechaCreacion: consultasForo.fechaCreacion })
      .from(consultasForo),
  ]);

  // Calcular avance por curso publicado sin consultas N+1
  const cursoIdsPub = cursosPubRows.map((c) => c.id);
  const allInsIds = allInscripciones.map((i) => i.idInscripcion);

  const [allActiveLecs, allProgs] = await Promise.all([
    cursoIdsPub.length > 0
      ? db
          .select({
            idCurso: modulos.idCurso,
            idLeccion: lecciones.idLeccion,
          })
          .from(lecciones)
          .innerJoin(modulos, eq(lecciones.idModulo, modulos.idModulo))
          .where(
            and(
              inArray(modulos.idCurso, cursoIdsPub),
              eq(lecciones.activo, true)
            )
          )
      : Promise.resolve([]),
    allInsIds.length > 0
      ? db
          .select({
            idInscripcion: progresoLecciones.idInscripcion,
            idLeccion: progresoLecciones.idLeccion,
            completada: progresoLecciones.completada,
          })
          .from(progresoLecciones)
          .where(
            and(
              inArray(progresoLecciones.idInscripcion, allInsIds),
              eq(progresoLecciones.completada, true)
            )
          )
      : Promise.resolve([]),
  ]);

  const activeByCurso = new Map<number, Set<number>>();
  for (const l of allActiveLecs) {
    let set = activeByCurso.get(l.idCurso);
    if (!set) {
      set = new Set<number>();
      activeByCurso.set(l.idCurso, set);
    }
    set.add(l.idLeccion);
  }

  const completedByIns = new Map<number, Set<number>>();
  for (const p of allProgs) {
    let set = completedByIns.get(p.idInscripcion);
    if (!set) {
      set = new Set<number>();
      completedByIns.set(p.idInscripcion, set);
    }
    set.add(p.idLeccion);
  }

  const avancePorCurso = cursosPubRows.map((c) => {
    const insCurso = allInscripciones.filter((i) => i.idCurso === c.id);
    const activeSet = activeByCurso.get(c.id);
    const totalActivas = activeSet?.size ?? 0;
    let sumaPct = 0;

    if (insCurso.length > 0 && totalActivas > 0 && activeSet) {
      for (const ins of insCurso) {
        const compSet = completedByIns.get(ins.idInscripcion);
        let comp = 0;
        if (compSet) {
          for (const lid of compSet) {
            if (activeSet.has(lid)) comp++;
          }
        }
        sumaPct += Math.round((comp / totalActivas) * 100);
      }
    }

    const finalizados = insCurso.filter((i) => i.estado === 'finalizado').length;
    const porcentajePromedio =
      insCurso.length > 0 ? Math.round(sumaPct / insCurso.length) : 0;

    return {
      cursoId: c.id,
      titulo: c.titulo,
      inscriptos: insCurso.length,
      finalizados,
      porcentajePromedio,
    };
  });

  const tasaAvancePromedio =
    avancePorCurso.length > 0
      ? Math.round(
          avancePorCurso.reduce((acc, a) => acc + a.porcentajePromedio, 0) /
            avancePorCurso.length
        )
      : 0;

  const valoradas = allInteracciones.filter((i) => i.util !== null);
  const utiles = valoradas.filter((i) => i.util === true).length;
  const tasaUtilidadIa =
    valoradas.length > 0 ? Math.round((utiles / valoradas.length) * 100) : 0;

  const reproduccionesTotales = allPredicas.reduce(
    (acc, p) => acc + p.reproducciones,
    0
  );

  // Actividad semanal (últimos N días sin huecos, hora de Argentina)
  const diasKeys: string[] = [];
  const today = new Date();
  for (let i = totalDias - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86400000);
    diasKeys.push(toArgentinaDayKey(d.toISOString()));
  }

  const insByDay = new Map<string, number>();
  for (const ins of allInscripciones) {
    const k = toArgentinaDayKey(ins.fechaInscripcion);
    insByDay.set(k, (insByDay.get(k) ?? 0) + 1);
  }

  const foroByDay = new Map<string, number>();
  for (const f of allForos) {
    const k = toArgentinaDayKey(f.fechaCreacion);
    foroByDay.set(k, (foroByDay.get(k) ?? 0) + 1);
  }

  const iaByDay = new Map<string, number>();
  for (const ia of allInteracciones) {
    const k = toArgentinaDayKey(ia.fechaHora);
    iaByDay.set(k, (iaByDay.get(k) ?? 0) + 1);
  }

  const actividadSemanal = diasKeys.map((k) => {
    const [, mm, dd] = k.split('-');
    return {
      fecha: k,
      etiqueta: `${dd}/${mm}`,
      inscripciones: insByDay.get(k) ?? 0,
      foros: foroByDay.get(k) ?? 0,
      ia: iaByDay.get(k) ?? 0,
    };
  });

  return {
    resumen: {
      alumnosActivos: Number(alumnosActivosRow[0]?.count ?? 0),
      cursosPublicados: cursosPubRows.length,
      inscripcionesTotales: allInscripciones.length,
      cursosFinalizados: allInscripciones.filter((i) => i.estado === 'finalizado')
        .length,
      tasaAvancePromedio,
      totalPredicas: allPredicas.length,
      reproduccionesTotales,
      consultasForoAbiertas: Number(forosAbiertosRow[0]?.count ?? 0),
      consultasIaTotales: allInteracciones.length,
      tasaUtilidadIa,
    },
    avancePorCurso,
    actividadSemanal,
    predicasMasEscuchadas: allPredicas.slice(0, 5),
  };
}
