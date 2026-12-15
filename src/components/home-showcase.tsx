'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Search,
  X,
} from 'lucide-react';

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
              className="scrollbar-dark w-full max-w-3xl max-h-[calc(100dvh-2.5rem)] overflow-y-auto rounded-2xl bg-[#1C140E] border border-[#D4A366]/45 p-7 sm:p-12 shadow-2xl space-y-6 text-center"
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

const BERKHOF_DRIVE_FILE_ID = '1RNTfQz-d48JEPk7qrK6fP-k6TywzkqEC';
const BERKHOF_PREVIEW_URL = `https://drive.google.com/file/d/${BERKHOF_DRIVE_FILE_ID}/preview`;
const BERKHOF_VIEW_URL = `https://drive.google.com/file/d/${BERKHOF_DRIVE_FILE_ID}/view?usp=sharing`;

interface BerkhofTopic {
  parte: string;
  titulo: string;
  keywords: string;
  resumen: string;
}

const BERKHOF_INDICE: BerkhofTopic[] = [
  {
    parte: 'Parte I · Doctrina de Dios',
    titulo: 'Existencia y Cognoscibilidad de Dios',
    keywords: 'dios existencia cognoscibilidad revelacion general especial teismo',
    resumen: 'Revelación general y especial; pruebas de la existencia de Dios y conocimiento verdadero de Él.',
  },
  {
    parte: 'Parte I · Doctrina de Dios',
    titulo: 'Los Nombres y Atributos de Dios',
    keywords: 'atributos incomunicables comunicables jehova aseidad inmutabilidad santidad amor justicia soberania omnipresencia omnisciencia',
    resumen: 'Atributos incomunicables (independencia, inmutabilidad, infinitud, unidad) y comunicables (santidad, justicia, amor, gracia).',
  },
  {
    parte: 'Parte I · Doctrina de Dios',
    titulo: 'La Santa Trinidad',
    keywords: 'trinidad padre hijo espiritu santo tres personas esencia deidad cristo',
    resumen: 'Un solo Dios en esencia que subsiste eternamente en tres Personas distintas iguales en poder y gloria.',
  },
  {
    parte: 'Parte I · Doctrina de Dios',
    titulo: 'Los Decretos Divinos y Predestinación',
    keywords: 'decretos predestinacion eleccion reprobacion soberania voluntad dios',
    resumen: 'El propósito eterno de Dios, la elección incondicional en Cristo y la soberanía divina.',
  },
  {
    parte: 'Parte I · Doctrina de Dios',
    titulo: 'La Creación y la Providencia',
    keywords: 'creacion ex nihilo angeles providencia preservacion concurrencia gobierno milagros',
    resumen: 'Creación del mundo de la nada, preservación, concurrencia y gobierno providencial de toda la historia.',
  },
  {
    parte: 'Parte II · Doctrina del Hombre',
    titulo: 'El Hombre a Imagen de Dios y Pacto de Obras',
    keywords: 'hombre antropologia imagen dios alma cuerpo pacto obras eden adan',
    resumen: 'Creación del hombre a imagen de Dios (conocimiento, justicia y santidad) y su estado original.',
  },
  {
    parte: 'Parte II · Doctrina del Hombre',
    titulo: 'El Pecado, la Caída y Depravación Total',
    keywords: 'pecado caida depravacion total original culpa corrupcion castigo muerte',
    resumen: 'Origen del pecado, naturaleza moral del pecado, pecado original, imputación y depravación total.',
  },
  {
    parte: 'Parte II · Doctrina del Hombre',
    titulo: 'El Pacto de Gracia',
    keywords: 'pacto gracia redencion promesa abraham antiguo nuevo testamento mediador',
    resumen: 'El plan gratuito de redención establecido por Dios en Cristo como Mediador de su pueblo.',
  },
  {
    parte: 'Parte III · Doctrina de Cristo',
    titulo: 'La Persona y Naturalezas de Cristo',
    keywords: 'cristologia persona cristo dos naturalezas encarnacion union hipostatica humano divino',
    resumen: 'Jesucristo verdaderamente Dios y verdaderamente hombre unidos en una sola Persona sin confusión.',
  },
  {
    parte: 'Parte III · Doctrina de Cristo',
    titulo: 'Estados de Humillación y Exaltación',
    keywords: 'humillacion exaltacion encarnacion cruz muerte sepultura resurreccion ascension',
    resumen: 'Sufrimiento, crucifixión y muerte; resurrección, ascensión, sesión a la diestra y segunda venida.',
  },
  {
    parte: 'Parte III · Doctrina de Cristo',
    titulo: 'Los Oficios de Cristo y la Expiación',
    keywords: 'oficios profeta sacerdote rey expiacion sacrificio sustitucion penal rescate reconciliacion intercesion',
    resumen: 'Cristo como Profeta, Sacerdote y Rey; la expiación vicaria y penal sustitutiva en la cruz.',
  },
  {
    parte: 'Parte IV · Aplicación de la Redención',
    titulo: 'Gracia Común, Llamamiento y Regeneración',
    keywords: 'soteriologia gracia comun especial salvifica llamamiento eficaz regeneracion nuevo nacimiento espiritu santo',
    resumen: 'Obra del Espíritu Santo: gracia común y salvífica, llamamiento eficaz y regeneración.',
  },
  {
    parte: 'Parte IV · Aplicación de la Redención',
    titulo: 'Conversión, Arrepentimiento y Fe',
    keywords: 'conversion arrepentimiento fe salvadora confianza evangelio',
    resumen: 'Elementos de la conversión genuina: arrepentimiento verdadero y fe salvadora en Jesucristo.',
  },
  {
    parte: 'Parte IV · Aplicación de la Redención',
    titulo: 'Justificación, Santificación y Perseverancia',
    keywords: 'justificacion imputacion adopcion santificacion buenas obras ley perseverancia santos seguridad salvacion',
    resumen: 'Justificación solo por fe, adopción, santificación progresiva y perseverancia de los santos.',
  },
  {
    parte: 'Parte V · Doctrina de la Iglesia',
    titulo: 'Naturaleza, Atributos y Gobierno de la Iglesia',
    keywords: 'eclesiologia iglesia visible invisible cuerpo cristo marcas disciplina pastores ancianos diaconos',
    resumen: 'La iglesia invisible y visible, sus marcas verdaderas, autoridad espiritual y gobierno bíblico.',
  },
  {
    parte: 'Parte V · Doctrina de la Iglesia',
    titulo: 'Medios de Gracia: Palabra, Bautismo y Cena',
    keywords: 'medios gracia palabra predicacion escritura biblia inspiracion sacramentos ordenanzas bautismo cena señor oracion',
    resumen: 'La Palabra de Dios como medio primario de gracia junto con el Bautismo y la Cena del Señor.',
  },
  {
    parte: 'Parte VI · Doctrina de las Últimas Cosas',
    titulo: 'Muerte, Estado Intermedio y Segunda Venida',
    keywords: 'escatologia muerte inmortalidad estado intermedio segunda venida parusia señales milenio',
    resumen: 'El estado del creyente tras la muerte y las señales y naturaleza del regreso glorioso de Cristo.',
  },
  {
    parte: 'Parte VI · Doctrina de las Últimas Cosas',
    titulo: 'Resurrección, Juicio Final y Estado Eterno',
    keywords: 'resurreccion juicio final cielo infierno vida eterna cielos nuevos tierra nueva',
    resumen: 'Resurrección corporal de los muertos, el juicio final y la consumación eterna del Reino.',
  },
];

function normSearch(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Tarjeta editorial del libro "Teología Sistemática" de Louis Berkhof.
 * Solo carga la portada liviana en el Inicio y abre el lector PDF desde Google Drive
 * en un modal amplio con buscador rápido temático bajo demanda al hacer clic.
 */
export function BerkhofBookCard() {
  const [open, setOpen] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [copiedTopic, setCopiedTopic] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    setLoaded(false);
    setSearchQuery('');
    setCopiedTopic(null);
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

  const filteredTopics = React.useMemo(() => {
    const q = normSearch(searchQuery.trim());
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return BERKHOF_INDICE.filter((item) => {
      const hay = normSearch(
        `${item.parte} ${item.titulo} ${item.keywords} ${item.resumen}`
      );
      return tokens.every((t) => hay.includes(t));
    });
  }, [searchQuery]);

  const handleCopyTerm = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTopic(text);
      window.setTimeout(() => setCopiedTopic(null), 2200);
    } catch {
      // Ignorar si no hay permiso de portapapeles
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4A366]">
          Teología Que Seguimos
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF7F1]">
          Teología Sistemática — Louis Berkhof
        </h3>
      </div>

      <article
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        aria-label="Abrir y leer Teología Sistemática de Louis Berkhof en PDF"
        className="group w-full max-w-4xl mx-auto rounded-2xl bg-[#1C140E]/90 border border-[#D4A366]/30 hover:border-[#D4A366]/70 p-6 sm:p-8 shadow-xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Tapa del libro con formato de volumen encuadernado */}
          <div className="sm:col-span-4 flex justify-center">
            <div className="relative w-40 sm:w-44 rounded-xl overflow-hidden border border-[#D4A366]/45 bg-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/images/teologia-sistematica-berkhof.jpg"
                alt="Tapa del libro Teología Sistemática de Louis Berkhof"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>

          {/* Reseña y acceso al visor PDF */}
          <div className="sm:col-span-8 space-y-4 text-center sm:text-left">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A366]">
                Obra de Referencia Doctrinal
              </div>
              <h4 className="font-brand-display text-3xl sm:text-4xl font-semibold text-[#FAF7F1] leading-tight">
                Teología Sistemática
              </h4>
              <p className="text-xs uppercase tracking-[0.18em] text-[#C7B59B]">
                Louis Berkhof · Dogma Reformada
              </p>
            </div>

            <p className="font-serif-editorial text-sm sm:text-base leading-relaxed text-[#E5DAC8]">
              Nuestra enseñanza bíblica y formación teológica se apoya en el
              marco doctrinal reformado expuesto por Louis Berkhof. Hacé clic en
              el libro para abrir la obra completa y leerla directamente desde
              esta pantalla.
            </p>

            <div className="pt-1 flex justify-center sm:justify-start">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase tracking-[0.14em] group-hover:bg-[#C07F34] transition-colors shadow-md">
                <BookOpen className="w-4 h-4" />
                <span>Leer libro completo</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>
      </article>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] h-[100dvh] w-[100dvw] overflow-hidden flex items-center justify-center p-2 sm:p-5 bg-black/92"
            role="dialog"
            aria-modal="true"
            aria-label="Lector PDF — Teología Sistemática de Louis Berkhof"
            onClick={() => setOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[calc(100dvh-1.5rem)] sm:h-[calc(100dvh-2.5rem)] rounded-2xl overflow-hidden bg-[#1C140E] border border-[#D4A366]/50 shadow-2xl flex flex-col"
            >
              {/* Barra superior del lector + Buscador rápido */}
              <div className="px-4 sm:px-5 py-3 bg-[#241A13] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-[#A46B29] text-white flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#FAF7F1] truncate">
                      Teología Sistemática — Louis Berkhof
                    </div>
                    <div className="text-[11px] text-[#D6CBB8] truncate">
                      Buscá un tema abajo o usá Ctrl+F dentro del PDF
                    </div>
                  </div>
                </div>

                {/* Buscador rápido */}
                <div className="flex items-center gap-2 w-full sm:w-auto sm:flex-1 sm:max-w-sm">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-[#D4A366] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar tema o palabra (ej. gracia, trinidad, fe)..."
                      aria-label="Buscar palabra o tema en Teología Sistemática"
                      className="w-full pl-8 pr-8 py-1.5 rounded-full bg-[#18110C] border border-[#D4A366]/35 text-xs text-[#FAF7F1] placeholder-[#A89680] focus:border-[#D4A366] focus:outline-none transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Limpiar búsqueda"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#B3A593] hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={BERKHOF_VIEW_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E9D5B5]/40 text-[#FAF7F1] text-xs font-semibold hover:bg-white/10 transition-colors"
                  >
                    <span>Abrir aparte</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="w-9 h-9 rounded-full bg-[#1C140E] border border-[#E9D5B5]/45 text-[#FAF7F1] flex items-center justify-center hover:bg-[#A46B29] hover:border-[#A46B29] transition-colors cursor-pointer"
                    aria-label="Cerrar lector de PDF"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Visor embebido desde Google Drive + Panel flotante de resultados rápidos */}
              <div className="relative flex-1 bg-[#140E0A] overflow-hidden">
                {searchQuery.trim().length > 0 && (
                  <div className="scrollbar-dark absolute top-3 left-3 right-3 sm:left-auto sm:right-4 sm:w-[420px] max-h-[65%] overflow-y-auto z-30 rounded-2xl bg-[#1F1610]/96 border border-[#D4A366]/55 shadow-2xl p-3.5 space-y-2.5 text-[#FAF7F1]">
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4A366]">
                        {filteredTopics.length > 0
                          ? `${filteredTopics.length} coincidencia${filteredTopics.length > 1 ? 's' : ''} en el índice`
                          : 'Búsqueda en el libro'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyTerm(searchQuery.trim())}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#A46B29] hover:bg-[#C07F34] text-white text-[10px] font-semibold transition-colors cursor-pointer"
                        title="Copia tu palabra para buscarla con Ctrl+F dentro del PDF"
                      >
                        {copiedTopic === searchQuery.trim() ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copiado (usá Ctrl+F)</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar «{searchQuery.trim()}»</span>
                          </>
                        )}
                      </button>
                    </div>

                    {filteredTopics.length === 0 ? (
                      <div className="text-xs text-[#D6CBB8] leading-relaxed py-1 space-y-1.5">
                        <p>
                          No aparece como capítulo principal, pero podés buscar{' '}
                          <strong className="text-white">
                            «{searchQuery.trim()}»
                          </strong>{' '}
                          en las 700+ páginas tocando el PDF y presionando{' '}
                          <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-[10px] font-mono">
                            Ctrl + F
                          </kbd>
                          .
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {filteredTopics.map((item) => (
                          <div
                            key={item.titulo}
                            className="rounded-xl bg-[#2A1E16] border border-white/10 hover:border-[#D4A366]/50 p-3 space-y-1 transition-colors"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="text-[10px] uppercase tracking-wider text-[#D4A366] font-semibold">
                                  {item.parte}
                                </div>
                                <div className="text-xs font-bold text-[#FAF7F1]">
                                  {item.titulo}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopyTerm(item.titulo)}
                                className="shrink-0 px-2 py-1 rounded-full bg-white/10 hover:bg-[#A46B29] text-[10px] text-[#FAF7F1] inline-flex items-center gap-1 transition-colors cursor-pointer"
                                title="Copiar título para buscar con Ctrl+F en el PDF"
                              >
                                {copiedTopic === item.titulo ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    <span>Copiado</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copiar</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="text-[11px] text-[#D6CBB8] leading-relaxed">
                              {item.resumen}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {!loaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-xs text-[#E9D5B5]">
                    <Loader2 className="w-6 h-6 animate-spin text-[#D4A366]" />
                    <span>Cargando Teología Sistemática...</span>
                  </div>
                )}
                <iframe
                  title="Teología Sistemática — Louis Berkhof (PDF)"
                  src={BERKHOF_PREVIEW_URL}
                  onLoad={() => setLoaded(true)}
                  allow="autoplay"
                  className="relative z-10 w-full h-full border-0"
                />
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
 * Presentación destacada del Pr. Marcelo Baik.
 * Muestra un anticipo elegante y al presionar abre un modal editorial centrado
 * (mismo patrón visual que la Confesión y el Credo) para leer cómodamente sin deformar el layout.
 */
export function MarceloBaikSpotlight() {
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
      <article
        onClick={() => setOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        aria-label="Abrir presentación completa del Pr. Marcelo Baik"
        className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#2E2118] via-[#261B13] to-[#1B130D] border border-[#D4A366]/30 hover:border-[#D4A366]/65 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
      >
        <div
          className="h-1 w-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #A46B29 25%, #E9D5B5 50%, #A46B29 75%, transparent 100%)',
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8 items-center">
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

          {/* Anticipo limpio */}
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

            <div className="pt-2 border-t border-white/10">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A46B29] text-white text-xs font-semibold uppercase tracking-[0.14em] group-hover:bg-[#C07F34] transition-colors shadow-md">
                <span>Leer presentación completa</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>
      </article>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] h-[100dvh] w-[100dvw] overflow-hidden flex items-center justify-center p-4 sm:p-8 bg-black/92"
            role="dialog"
            aria-modal="true"
            aria-label="Presentación completa — Pr. Marcelo Baik"
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="fixed top-4 right-4 z-[110] w-10 h-10 rounded-full bg-[#241A13] border border-[#E9D5B5]/50 text-[#FAF7F1] flex items-center justify-center hover:bg-[#A46B29] hover:border-[#A46B29] transition-colors cursor-pointer shadow-lg"
              aria-label="Cerrar presentación"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[calc(100dvh-2.5rem)] overflow-hidden flex flex-col rounded-2xl bg-[#1C140E] border border-[#D4A366]/45 shadow-2xl"
            >
              <div
                className="h-1 w-full shrink-0"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #A46B29 25%, #E9D5B5 50%, #A46B29 75%, transparent 100%)',
                }}
              />

              <div className="scrollbar-dark overflow-y-auto p-6 sm:p-10 space-y-6">
                {/* Cabecera editorial con retrato */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 pb-5 border-b border-white/10">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-[#D4A366]/55 shrink-0 shadow-lg">
                    <img
                      src="/images/profesor-marcelo-baik.jpg"
                      alt="Pr. Marcelo Baik"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4A366]">
                      Presentación
                    </div>
                    <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#FAF7F1] tracking-tight leading-tight">
                      Pr. Marcelo Baik
                    </h2>
                    <p className="text-xs text-[#C7B59B] uppercase tracking-[0.16em]">
                      Iglesia de Cristo · San Miguel de Tucumán
                    </p>
                  </div>
                </div>

                {/* Texto completo con ancho óptimo de lectura */}
                <div className="space-y-5 font-serif-editorial text-base sm:text-[1.12rem] leading-[1.85] text-[#F1E8D8]">
                  <p>{PARRAFOS_MARCELO[0]}</p>
                  <p>{PARRAFOS_MARCELO[1]}</p>
                  <blockquote className="rounded-xl bg-[#261B13] border-l-2 border-[#D4A366] px-5 py-4 text-[#F6E8CC] italic">
                    {PARRAFOS_MARCELO[2]}
                  </blockquote>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
