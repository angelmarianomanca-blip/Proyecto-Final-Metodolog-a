'use client';

import * as React from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  ExternalLink,
  MessageCircle,
  Radio,
  Video,
} from 'lucide-react';
import { toast } from 'sonner';
import type { RolNombre } from '@/lib/constants';
import {
  obtenerEstadoCulto,
  type CultoConfiguracion,
} from '@/lib/culto';

const ZONA_HORARIA = 'America/Argentina/Tucuman';

export function CultoClient({
  initialConfig,
  role,
}: {
  initialConfig: CultoConfiguracion;
  role: RolNombre;
}) {
  const [config, setConfig] = React.useState(initialConfig);
  const [form, setForm] = React.useState(initialConfig);
  const [now, setNow] = React.useState(() => new Date());
  const [saving, setSaving] = React.useState(false);
  const canEdit = role === 'profesor' || role === 'admin';
  const isAdmin = role === 'admin';
  const status = obtenerEstadoCulto(config, now);

  React.useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15_000);
    const refresh = async () => {
      try {
        const response = await fetch('/api/culto', { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`No se pudo actualizar el culto (${response.status}).`);
        }
        const data = (await response.json()) as {
          config: CultoConfiguracion;
        };
        setConfig(data.config);
      } catch (error) {
        console.error('Error actualizando la configuración del culto:', error);
      }
    };
    const refreshTimer = window.setInterval(refresh, 60_000);
    return () => {
      window.clearInterval(timer);
      window.clearInterval(refreshTimer);
    };
  }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = isAdmin
        ? form
        : { meetUrl: form.meetUrl, enVivoManual: form.enVivoManual };
      const response = await fetch('/api/culto', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as
        | { config: CultoConfiguracion }
        | { error?: { message?: string } };
      if (!response.ok || !('config' in data)) {
        throw new Error(
          'error' in data
            ? data.error?.message ?? 'No se pudo guardar la configuración.'
            : 'No se pudo guardar la configuración.'
        );
      }
      setConfig(data.config);
      setForm(data.config);
      toast.success('Configuración del culto guardada.');
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar la configuración.'
      );
    } finally {
      setSaving(false);
    }
  };

  const horaLocal = new Intl.DateTimeFormat('es-AR', {
    timeZone: ZONA_HORARIA,
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(now);

  return (
    <div className="space-y-7">
      <section className="relative isolate overflow-hidden rounded-3xl bg-[#1C140E] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,163,102,0.3),_transparent_55%),linear-gradient(125deg,_#1C140E_15%,_#3B2718_100%)]" />
        <div className="absolute -right-10 -top-14 -z-10 h-64 w-64 rounded-full border border-[#E9D5B5]/10 sm:right-12 sm:top-4 sm:h-80 sm:w-80" />
        <div className="absolute right-8 top-12 -z-10 hidden h-48 w-48 rounded-full border border-[#E9D5B5]/10 sm:block" />

        <div className="max-w-3xl space-y-6">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold tracking-wider ${
              status.enVivo
                ? 'border-red-300/40 bg-red-500/15 text-red-100'
                : 'border-[#E9D5B5]/25 bg-white/5 text-[#E9D5B5]'
            }`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                status.enVivo ? 'animate-pulse bg-red-400' : 'bg-[#D4A366]'
              }`}
            />
            {status.etiqueta}
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A366]">
              Iglesia de Cristo
            </p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Tiempo con Dios
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#E9D5B5] sm:text-base">
              Reunidos para adorar, escuchar la Palabra y compartir en comunidad,
              estés donde estés.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {config.meetUrl ? (
              <a
                href={config.meetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A46B29] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-[#B77A34]"
              >
                <Video className="h-5 w-5" />
                Unirse por Google Meet
                <ExternalLink className="h-4 w-4 opacity-80" />
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold text-white/60">
                <Video className="h-5 w-5" />
                Enlace de Google Meet pendiente
              </span>
            )}
            <span className="text-xs text-[#D6CBB8]">
              Hora de Tucumán: {horaLocal}
            </span>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A46B29]">
            Encontrémonos
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#241A13]">
            Horarios de reunión
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <article
            className={`rounded-2xl border p-5 ${
              status.actividad === 'devocional'
                ? 'border-[#A46B29] bg-[#F8EFE2] shadow-md'
                : 'border-[#E3DACB] bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-xl bg-[#F8EFE2] p-2.5 text-[#88561D]">
                <Clock3 className="h-5 w-5" />
              </span>
              {status.actividad === 'devocional' && <LiveBadge />}
            </div>
            <h3 className="mt-4 text-lg font-bold">Devocional</h3>
            <p className="mt-1 text-sm text-[#66584B]">
              Lunes a Viernes
            </p>
            <p className="mt-2 text-xl font-semibold text-[#88561D]">
              {config.devocionalInicio} a {config.devocionalFin} hs.
            </p>
          </article>

          <article
            className={`rounded-2xl border p-5 ${
              status.actividad === 'culto-dominical'
                ? 'border-[#A46B29] bg-[#F8EFE2] shadow-md'
                : 'border-[#E3DACB] bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-xl bg-[#F8EFE2] p-2.5 text-[#88561D]">
                <CalendarDays className="h-5 w-5" />
              </span>
              {status.actividad === 'culto-dominical' && <LiveBadge />}
            </div>
            <h3 className="mt-4 text-lg font-bold">Culto Dominical</h3>
            <p className="mt-1 text-sm text-[#66584B]">Domingos</p>
            <p className="mt-2 text-xl font-semibold text-[#88561D]">
              {config.cultoDominical} hs.
            </p>
          </article>

          <article
            className={`rounded-2xl border p-5 ${
              status.actividad === 'transmision'
                ? 'border-red-300 bg-red-50 shadow-md'
                : 'border-[#E3DACB] bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-xl bg-red-50 p-2.5 text-red-700">
                <Radio className="h-5 w-5" />
              </span>
              {status.actividad === 'transmision' && <LiveBadge />}
            </div>
            <h3 className="mt-4 text-lg font-bold">Transmisión en vivo</h3>
            <p className="mt-1 text-sm text-[#66584B]">Domingos</p>
            <p className="mt-2 text-xl font-semibold text-[#88561D]">
              {config.transmisionInicio} a {config.transmisionFin} hs.
            </p>
          </article>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E3DACB] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="text-lg font-bold">¿Tenés alguna consulta?</h2>
          <p className="mt-1 text-sm text-[#66584B]">
            Escribinos por WhatsApp y te ayudamos.
          </p>
        </div>
        <a
          href={`https://wa.me/${config.whatsappNumero}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#168A58] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#117447]"
        >
          <MessageCircle className="h-4 w-4" />
          Contactar por WhatsApp
        </a>
      </section>

      {canEdit && (
        <section className="rounded-2xl border border-[#E3DACB] bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold">Administrar culto</h2>
          <p className="mt-1 text-sm text-[#66584B]">
            Actualizá el acceso y el estado de la transmisión.
          </p>
          <form onSubmit={submit} className="mt-5 space-y-5">
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold">Enlace de Google Meet</span>
              <input
                type="url"
                value={form.meetUrl}
                onChange={(event) =>
                  setForm({ ...form, meetUrl: event.target.value })
                }
                placeholder="https://meet.google.com/..."
                className="w-full rounded-xl border border-[#D6CBB8] px-3.5 py-2.5 text-sm"
              />
            </label>

            <label className="flex items-start gap-3 rounded-xl bg-[#FAF7F1] p-4">
              <input
                type="checkbox"
                checked={form.enVivoManual}
                onChange={(event) =>
                  setForm({ ...form, enVivoManual: event.target.checked })
                }
                className="mt-0.5 h-4 w-4 accent-[#A46B29]"
              />
              <span>
                <span className="block text-sm font-semibold">
                  Activar estado EN VIVO manualmente
                </span>
                <span className="mt-0.5 block text-xs text-[#66584B]">
                  Útil para anunciar una transmisión fuera del horario habitual.
                </span>
              </span>
            </label>

            {isAdmin && (
              <div className="space-y-4 border-t border-[#E3DACB] pt-5">
                <label className="block space-y-1.5">
                  <span className="text-sm font-semibold">
                    WhatsApp (número internacional, solo dígitos)
                  </span>
                  <input
                    type="tel"
                    value={form.whatsappNumero}
                    onChange={(event) =>
                      setForm({ ...form, whatsappNumero: event.target.value })
                    }
                    className="w-full rounded-xl border border-[#D6CBB8] px-3.5 py-2.5 text-sm"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <TimeInput
                    label="Devocional: inicio"
                    value={form.devocionalInicio}
                    onChange={(value) =>
                      setForm({ ...form, devocionalInicio: value })
                    }
                  />
                  <TimeInput
                    label="Devocional: fin"
                    value={form.devocionalFin}
                    onChange={(value) =>
                      setForm({ ...form, devocionalFin: value })
                    }
                  />
                  <TimeInput
                    label="Culto dominical"
                    value={form.cultoDominical}
                    onChange={(value) =>
                      setForm({ ...form, cultoDominical: value })
                    }
                  />
                  <TimeInput
                    label="Transmisión: inicio"
                    value={form.transmisionInicio}
                    onChange={(value) =>
                      setForm({ ...form, transmisionInicio: value })
                    }
                  />
                  <TimeInput
                    label="Transmisión: fin"
                    value={form.transmisionFin}
                    onChange={(value) =>
                      setForm({ ...form, transmisionFin: value })
                    }
                  />
                </div>
                <p className="text-xs text-[#66584B]">
                  Los horarios se interpretan en America/Argentina/Tucuman.
                </p>
              </div>
            )}
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#241A13] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A46B29] disabled:opacity-60"
            >
              {saving ? 'Guardando...' : 'Guardar configuración'}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
      EN VIVO
    </span>
  );
}

function TimeInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-semibold text-[#66584B]">{label}</span>
      <input
        type="time"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[#D6CBB8] px-3.5 py-2.5 text-sm"
      />
    </label>
  );
}
