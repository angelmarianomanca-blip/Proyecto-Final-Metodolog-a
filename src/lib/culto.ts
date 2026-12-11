export interface CultoConfiguracion {
  meetUrl: string;
  whatsappNumero: string;
  enVivoManual: boolean;
  devocionalInicio: string;
  devocionalFin: string;
  cultoDominical: string;
  transmisionInicio: string;
  transmisionFin: string;
}

export type CultoActividad =
  | 'devocional'
  | 'culto-dominical'
  | 'transmision'
  | 'manual'
  | null;

export interface CultoEstado {
  enVivo: boolean;
  actividad: CultoActividad;
  etiqueta: string;
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function inRange(time: number, start: string, end: string): boolean {
  return time >= toMinutes(start) && time < toMinutes(end);
}

export function obtenerEstadoCulto(
  config: CultoConfiguracion,
  date = new Date()
): CultoEstado {
  if (config.enVivoManual) {
    return { enVivo: true, actividad: 'manual', etiqueta: 'EN VIVO' };
  }

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Tucuman',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const weekday = values.weekday;
  const time = Number(values.hour) * 60 + Number(values.minute);

  if (
    weekday === 'Sunday' &&
    inRange(time, config.transmisionInicio, config.transmisionFin)
  ) {
    return {
      enVivo: true,
      actividad: 'transmision',
      etiqueta: 'TRANSMISIÓN EN VIVO',
    };
  }

  if (
    weekday === 'Sunday' &&
    inRange(time, config.cultoDominical, config.transmisionInicio)
  ) {
    return {
      enVivo: true,
      actividad: 'culto-dominical',
      etiqueta: 'CULTO DOMINICAL EN VIVO',
    };
  }

  if (
    ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(
      weekday
    ) &&
    inRange(time, config.devocionalInicio, config.devocionalFin)
  ) {
    return {
      enVivo: true,
      actividad: 'devocional',
      etiqueta: 'DEVOCIONAL EN VIVO',
    };
  }

  return { enVivo: false, actividad: null, etiqueta: 'PRÓXIMO ENCUENTRO' };
}
