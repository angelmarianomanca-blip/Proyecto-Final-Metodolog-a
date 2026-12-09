import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { getSessionUser } from '@/lib/auth/session';
import { PublicShell } from '@/components/public-shell';
import { ScrollGrowObserver } from '@/components/scroll-grow';
import { HomeDoctrinesSection } from '@/components/home-doctrines';
import { TeacherPortrait } from '@/components/teacher-portrait';

const PROFESORES = [
  {
    nombre: 'Pr. Marcos Herrera',
    especialidad: 'Doctrina Sistemática y Pastoral',
    descripcion:
      'Pastor principal en Sede Central Tucumán y docente con 15 años de trayectoria acompañando a creyentes en teología bíblica y homilética.',
  },
  {
    nombre: 'Dra. Laura Benítez',
    especialidad: 'Hermenéutica y Nuevo Testamento',
    descripcion:
      'Especialista en exégesis bíblica y géneros literarios del Nuevo Testamento. Directora de contenidos académicos y guías de estudio.',
  },
  {
    nombre: 'Pr. Daniel Sosa',
    especialidad: 'Eclesiología y Epístolas Paulinas',
    descripcion:
      'Docente y predicador enfocado en la vida de la iglesia local y estudios expositivos en Efesios, Romanos y Gálatas.',
  },
  {
    nombre: 'Lic. Tomás Aguirre',
    especialidad: 'Historia de la Iglesia y Credos',
    descripcion:
      'Investigador en patrística, confesiones históricas de fe y el legado de las primeras comunidades cristianas.',
  },
  {
    nombre: 'Lic. Carolina Méndez',
    especialidad: 'Antiguo Testamento y Sabiduría',
    descripcion:
      'Profesora de teología del Antiguo Testamento, Salmos y libros proféticos aplicada al devocional y la familia.',
  },
  {
    nombre: 'Pr. Samuel Pereyra',
    especialidad: 'Discipulado y Vida Práctica',
    descripcion:
      'Acompaña foros estudiantiles y seminarios prácticos sobre formación espiritual, carácter cristiano y servicio.',
  },
];

export default async function HomePage() {
  const user = await getSessionUser();

  return (
    <PublicShell user={user} isLanding>
      <ScrollGrowObserver />
      <div className="w-full overflow-x-hidden">
        {/* HERO A PANTALLA COMPLETA */}
        <section className="relative bg-[#1E1510] text-white min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-24 pb-16 overflow-hidden">
          <img
            src="/images/hero-biblia.jpg"
            alt="Biblia abierta en el santuario"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,15,10,0.72) 0%, rgba(22,15,10,0.44) 48%, rgba(22,15,10,0.88) 100%)',
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto space-y-6 hero-enter">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#A46B29]/95 text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-sm">
              Crisostomo Alvarez 22, San Miguel de Tucumán
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-[#FAF7F1] drop-shadow-md">
              Adoracion
              <br />
              En Espiritu y Verdad
            </h1>

            <div className="pt-2 flex justify-center">
              <Link
                href="/cursos"
                className="group relative inline-flex items-center gap-3 px-6 sm:px-7 py-3 rounded-full border border-[#F7E3BA]/45 shadow-[0_14px_30px_-8px_rgba(164,107,41,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background:
                    'linear-gradient(135deg, #2D1E13 0%, #7C4F1D 52%, #A46B29 100%)',
                }}
              >
                <span className="w-6 h-6 rounded-full bg-[#FAF7F1]/15 border border-[#F7E3BA]/35 flex items-center justify-center text-[#F7E3BA] transition-transform duration-200 group-hover:scale-110">
                  <BookOpen className="w-3.5 h-3.5" />
                </span>
                <span className="text-[#FAF7F1] font-bold tracking-[0.16em] text-xs sm:text-sm uppercase">
                  ESTUDIA LA PALABRA
                </span>
                <span className="w-6 h-6 rounded-full bg-[#FAF7F1] text-[#241A13] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>

            <p className="font-serif-editorial italic text-sm sm:text-base text-[#E9D5B5] max-w-xl mx-auto">
              «Lámpara es a mis pies tu palabra, y lumbrera a mi camino.» —
              Salmo 119:105
            </p>
          </div>

          <a
            href="#manifiesto"
            aria-label="Deslizar hacia abajo para explorar"
            className="scroll-cue-float absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-[#E9D5B5] hover:text-white transition-colors"
          >
            <span>Explorar</span>
            <ChevronDown className="w-4 h-4" />
          </a>
        </section>

        {/* MANIFIESTO EN NOGAL PROFUNDO */}
        <section
          id="manifiesto"
          className="scroll-grow bg-[#241A13] text-[#FAF7F1] px-6 sm:px-12 py-16 sm:py-24 border-t border-white/10"
        >
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-5xl leading-[1.12] tracking-tight font-bold">
                Confesión de la Iglesia de Cristo
              </h2>
              <ol className="list-decimal space-y-4 pl-6 text-sm sm:text-base text-[#D6CBB8] leading-relaxed marker:text-[#D4A366]">
                <li>
                  Creemos y adoramos al Todopoderoso Hacedor y Creador Jehová
                  (Apocalipsis 14:7). Un Dios: Padre, Hijo y Espíritu Santo
                  (Mateo 28:19).
                </li>
                <li>
                  Confesamos que Jesucristo es nuestro Señor y Salvador
                  (Romanos 10:9-10).
                </li>
                <li>
                  Reconocemos la Santa Biblia como escritura inspirada y
                  revelada (2.ª Timoteo 3:16).
                </li>
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
              <div className="flex flex-col gap-2.5 w-full sm:w-auto">
                <Link
                  href="/cursos"
                  className="px-5 py-2 rounded-full border border-[#E9D5B5]/60 text-xs font-semibold uppercase tracking-wider text-white flex items-center justify-between gap-4 hover:bg-[#A46B29] hover:border-[#A46B29] transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>EXPLORAR CURSOS ONLINE</span>
                </Link>
                <Link
                  href="/institucional"
                  className="px-5 py-2 rounded-full border border-[#E9D5B5]/60 text-xs font-semibold uppercase tracking-wider text-white flex items-center justify-between gap-4 hover:bg-white hover:text-[#241A13] transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>CONOCER NUESTRAS DOCTRINAS</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* DOCTRINAS PERSONALES CON ANIMACION DE SCROLL */}
        <HomeDoctrinesSection />

        {/* CARPETA DE PROFESORES SOBRE FONDO AMBAR DORADO */}
        <section
          id="landing-profesores"
          className="bg-[#A46B29] px-4 sm:px-10 py-14 sm:py-20"
        >
          <div className="max-w-5xl mx-auto scroll-grow">
            <div className="flex items-end">
              <div className="bg-[#241A13] text-white px-6 sm:px-8 pt-6 pb-4 rounded-t-2xl">
                <h2 className="text-2xl sm:text-3xl leading-tight tracking-tight">
                  ¿Qué <strong className="font-bold">profesores</strong> te
                  <br />
                  acompañan en este camino?
                </h2>
              </div>
              <div
                className="w-8 h-8 bg-[#241A13] hidden sm:block"
                style={{ clipPath: 'polygon(0 0, 0% 100%, 100% 100%)' }}
              />
            </div>

            <div className="bg-[#241A13] text-white p-5 sm:p-8 rounded-b-2xl rounded-tr-2xl shadow-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {PROFESORES.map((prof, idx) => (
                  <article
                    key={prof.nombre}
                    style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                    className="scroll-grow bg-[#2E2219] border border-white/10 rounded-xl overflow-hidden flex flex-col hover:border-[#D4A366] transition-colors"
                  >
                    <div className="relative aspect-[4/3] bg-[#3B2B20] overflow-hidden">
                      <TeacherPortrait idx={idx} />
                      <div className="absolute bottom-3 left-3.5 right-3.5">
                        <div className="font-semibold text-base text-white drop-shadow">
                          {prof.nombre}
                        </div>
                        <div className="text-xs text-[#E9D5B5] font-medium">
                          {prof.especialidad}
                        </div>
                      </div>
                    </div>
                    <div className="p-4 flex-1">
                      <p className="text-xs text-[#DFD5C5] leading-relaxed">
                        {prof.descripcion}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CREDO APOSTOLICO */}
        <section className="bg-[#FAF7F1] text-[#241A13] px-5 sm:px-12 py-14">
          <div className="max-w-4xl mx-auto space-y-8 scroll-grow">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#E3DACB] pb-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                CREDO APOSTÓLICO
              </h2>
              <div className="flex gap-2">
                <Link
                  href="/cursos"
                  className="px-4 py-1.5 rounded-full bg-[#241A13] text-white text-xs font-semibold hover:bg-[#A46B29]"
                >
                  Ver cursos
                </Link>
                <Link
                  href="/predicas"
                  className="px-4 py-1.5 rounded-full border border-[#241A13] text-xs font-semibold hover:bg-[#241A13] hover:text-white"
                >
                  Ver prédicas
                </Link>
              </div>
            </div>
            <div className="bg-white border border-[#E3DACB] rounded-2xl p-6 sm:p-10 shadow-sm space-y-5 text-center">
              <p className="text-base sm:text-lg leading-relaxed text-[#3D3127]">
                Creo en Dios Todopoderoso, Creador del cielo y de la tierra.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#3D3127]">
                En Jesucristo su único Hijo, nuestro Señor, que fue concebido
                por obra y gracia del Espíritu Santo. Y nació de Santa María
                virgen. Padeció bajo el poder de Poncio Pilato. Fue crucificado,
                muerto y sepultado. Descendió a los infiernos. Al tercer día
                resucitó. Subió a los cielos. Y está sentado a la diestra de
                Dios Padre Todopoderoso. Desde allí ha de venir a juzgar a los
                vivos y a los muertos.
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#3D3127]">
                Creo en el Espíritu Santo. En la Santa Iglesia Universal. En la
                comunión de los Santos. En el perdón de los pecados. En la
                resurrección de la carne. En la vida perdurable. Amén.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
