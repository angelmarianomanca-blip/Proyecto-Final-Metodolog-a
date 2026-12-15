'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

/**
 * Tarjeta fotográfica limpia de la Confesión original firmada por la iglesia.
 * Al hacer clic se agranda adaptándose por completo al tamaño de la pantalla (sin scroll).
 */
export function ConfesionPhotoCard() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative w-full max-w-[250px] mx-auto lg:mx-0 block rounded-2xl overflow-hidden border border-[#D4A366]/45 bg-[#1B130E] p-1.5 shadow-[0_20px_45px_-16px_rgba(0,0,0,0.75)] transition-all duration-300 hover:border-[#E9D5B5] hover:-translate-y-1 cursor-zoom-in"
        aria-label="Ver fotografía completa de la Confesión de la Iglesia de Cristo"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#16100C]">
          <img
            src="/images/confesion-iglesia.jpg"
            alt="Confesión original enmarcada de la Iglesia de Cristo de la provincia de Tucumán"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] h-[100dvh] w-[100dvw] overflow-hidden flex items-center justify-center p-4 sm:p-6 bg-black/92"
            role="dialog"
            aria-modal="true"
            aria-label="Confesión de la Iglesia de Cristo de la provincia de Tucumán"
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="fixed top-4 right-4 z-[110] w-10 h-10 rounded-full bg-[#241A13] border border-[#E9D5B5]/50 text-[#FAF7F1] flex items-center justify-center hover:bg-[#A46B29] hover:border-[#A46B29] transition-colors cursor-pointer shadow-lg"
              aria-label="Cerrar imagen"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src="/images/confesion-iglesia.jpg"
              alt="Confesión original de la Iglesia de Cristo de la provincia de Tucumán"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[calc(100dvh-2.5rem)] max-w-[calc(100dvw-2.5rem)] w-auto h-auto rounded-xl object-contain shadow-2xl border border-[#D4A366]/45"
            />
          </div>,
          document.body
        )}
    </>
  );
}

const CREDO_ESTROFAS = [
  {
    num: 'I',
    texto: 'Creo en Dios Todopoderoso, Creador del cielo y de la tierra.',
  },
  {
    num: 'II',
    texto:
      'En Jesucristo su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo. Y nació de Santa María virgen. Padeció bajo el poder de Poncio Pilato. Fue crucificado, muerto y sepultado. Descendió a los infiernos. Al tercer día resucitó. Subió a los cielos. Y está sentado a la diestra de Dios Padre Todopoderoso. Desde allí ha de venir a juzgar a los vivos y a los muertos.',
  },
  {
    num: 'III',
    texto:
      'Creo en el Espíritu Santo. En la Santa Iglesia Universal. En la comunión de los Santos. En el perdón de los pecados. En la resurrección de la carne. En la vida perdurable. Amén.',
  },
];

/**
 * Credo Apostólico en formato pergamino/pliego clásico editorial.
 * Al presionar encima se abre en modo lectura ampliada centrada en pantalla (igual que la foto).
 */
export function CredoApostolicoCard() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4A366]">
          Fe Histórica de la Iglesia
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF7F1]">
          CREDO APOSTÓLICO
        </h3>
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir Credo Apostólico en vista ampliada para leer mejor"
        className="w-full max-w-4xl mx-auto block bg-[#1C140E]/90 border border-[#D4A366]/25 hover:border-[#D4A366]/65 rounded-2xl p-6 sm:p-10 shadow-xl space-y-5 text-center transition-all duration-300 hover:-translate-y-0.5 cursor-zoom-in"
      >
        {CREDO_ESTROFAS.map((e) => (
          <p
            key={e.num}
            className="font-serif-editorial text-base sm:text-lg leading-relaxed text-[#EFE6D6]"
          >
            {e.texto}
          </p>
        ))}
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] h-[100dvh] w-[100dvw] overflow-hidden flex items-center justify-center p-4 sm:p-8 bg-black/92"
            role="dialog"
            aria-modal="true"
            aria-label="Credo Apostólico — Vista de lectura ampliada"
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="fixed top-4 right-4 z-[110] w-10 h-10 rounded-full bg-[#241A13] border border-[#E9D5B5]/50 text-[#FAF7F1] flex items-center justify-center hover:bg-[#A46B29] hover:border-[#A46B29] transition-colors cursor-pointer shadow-lg"
              aria-label="Cerrar Credo Apostólico"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[calc(100dvh-2.5rem)] overflow-y-auto rounded-2xl bg-[#1C140E] border border-[#D4A366]/45 p-7 sm:p-12 shadow-2xl space-y-6 text-center"
            >
              <div className="space-y-1.5 pb-2 border-b border-white/10">
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A366]">
                  Fe Histórica de la Iglesia
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#FAF7F1]">
                  CREDO APOSTÓLICO
                </h2>
              </div>

              <div className="space-y-6">
                {CREDO_ESTROFAS.map((e) => (
                  <p
                    key={e.num}
                    className="font-serif-editorial text-lg sm:text-[1.28rem] leading-[1.85] text-[#F1E8D8]"
                  >
                    {e.texto}
                  </p>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

const PARRAFOS_MARCELO = [
  'Soy Marcelo Baik, creyente, y me identifico como cristiano de 2da. En un tiempo de liderazgos rimbombantes (apóstoles, ángeles, y, fuera del mundo evangélico, títulos como novicio o cardenal, o nombres propios del mundo mormón como Helder), preferí identificarme con lo mínimo, lo que no puedo ni quiero negar: soy cristiano. Como no encuadro en los estándares denominacionales, adopté este eslogan.',
  'Creo en Jesucristo, quien vendrá a juzgar a los vivos y a los muertos. Como siempre hay falsedades y calumnias, prefiero que me juzguen antes que dar explicaciones largas. Mi reputación no es mala y soy más o menos conocido, aunque definitivamente no encajo en los parámetros de liderazgo tradicionales.',
  'Busco la invisibilidad: prefiero que me oigan y me entiendan. Algunos me dijeron que tengo el don de enseñanza y que soy, por lo tanto, maestro; yo prefiero ser un intérprete.',
];

/**
 * Presentación destacada y expandible del Pr. Marcelo Baik.
 * Muestra un anticipo elegante y despliega la presentación completa al presionar.
 */
export function MarceloBaikSpotlight() {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <article
      onClick={() => setExpanded((prev) => !prev)}
      className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#2E2118] via-[#261B13] to-[#1B130D] border border-[#D4A366]/30 hover:border-[#D4A366]/65 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] transition-all duration-300 cursor-pointer"
    >
      <div
        className="h-1 w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #A46B29 25%, #E9D5B5 50%, #A46B29 75%, transparent 100%)',
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8 items-start">
        {/* Retrato editorial enmarcado */}
        <div className="md:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border border-[#E9D5B5]/25 bg-[#1B130E] p-1.5 shadow-xl">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
              <img
                src="/images/profesor-marcelo-baik.jpg"
                alt="Pr. Marcelo Baik"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(24,17,12,0) 58%, rgba(20,14,10,0.86) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="font-serif-editorial text-2xl font-bold text-[#FAF7F1] leading-tight">
                  Pr. Marcelo Baik
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Presentación con vista previa y despliegue completo al presionar */}
        <div className="md:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-1">
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#FAF7F1] tracking-tight">
              Pr. Marcelo Baik
            </h3>
            <p className="text-xs text-[#C7B59B] uppercase tracking-[0.16em]">
              Iglesia de Cristo · San Miguel de Tucumán
            </p>
          </div>

          <div className="relative">
            {!expanded ? (
              <div className="relative">
                <p className="font-serif-editorial text-[0.98rem] sm:text-base leading-relaxed text-[#E7DEC8]">
                  Soy Marcelo Baik, creyente, y me identifico como cristiano de
                  2da. En un tiempo de liderazgos rimbombantes (apóstoles,
                  ángeles, y, fuera del mundo evangélico, títulos como novicio o
                  cardenal, o nombres propios del mundo mormón como Helder),
                  preferí identificarme con lo mínimo, lo que no puedo ni quiero
                  negar: soy cristiano...
                </p>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(38,27,19,0) 0%, rgba(32,22,15,0.95) 100%)',
                  }}
                />
              </div>
            ) : (
              <div className="space-y-4 font-serif-editorial text-[0.97rem] sm:text-[1.02rem] leading-[1.82] text-[#ECE3D0]">
                <p>{PARRAFOS_MARCELO[0]}</p>
                <p>{PARRAFOS_MARCELO[1]}</p>
                <blockquote className="rounded-xl bg-[#1A120C]/80 border-l-2 border-[#D4A366] px-4 py-3.5 text-[#F6E8CC] italic">
                  {PARRAFOS_MARCELO[2]}
                </blockquote>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((prev) => !prev);
              }}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C07F34] transition-colors cursor-pointer shadow-md"
            >
              <span>
                {expanded
                  ? 'Ocultar presentación'
                  : 'Leer presentación completa'}
              </span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
