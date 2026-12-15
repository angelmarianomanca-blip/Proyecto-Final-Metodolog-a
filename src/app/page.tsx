import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { getSessionUser } from '@/lib/auth/session';
import { PublicShell } from '@/components/public-shell';
import { ScrollGrowObserver } from '@/components/scroll-grow';
import { HomeDoctrinesSection } from '@/components/home-doctrines';
import {
  BerkhofBookCard,
  ConfesionPhotoCard,
  CredoApostolicoCard,
  MarceloBaikSpotlight,
} from '@/components/home-showcase';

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
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-[#FAF7F1] drop-shadow-md">
              Adoración
              <br />
              En Espíritu y Verdad
            </h1>

            <div className="pt-2 flex justify-center">
              <Link
                href="/login"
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

        {/* CONFESION + CREDO APOSTOLICO EN NOGAL PROFUNDO */}
        <section
          id="manifiesto"
          className="scroll-grow bg-[#241A13] text-[#FAF7F1] px-6 sm:px-12 py-16 sm:py-24 border-t border-white/10"
        >
          <div className="max-w-5xl mx-auto space-y-14">
            {/* Confesión + Fotografía expandible */}
            <div className="space-y-8">
              <div className="text-center space-y-2 max-w-3xl mx-auto">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4A366]">
                  Declaración Histórica de Fe
                </span>
                <h2 className="text-3xl sm:text-5xl leading-[1.12] tracking-tight font-bold">
                  Confesión de la Iglesia de Cristo de la provincia de Tucumán
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <ol className="list-decimal space-y-5 pl-6 text-base sm:text-lg text-[#E5DAC8] leading-relaxed marker:text-[#D4A366] marker:font-bold font-serif-editorial">
                    <li>
                      Creemos y adoramos al Todopoderoso Hacedor y Creador
                      Jehová (Apocalipsis 14:7). Un Dios: Padre, Hijo y Espíritu
                      Santo (Mateo 28:19).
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

                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <ConfesionPhotoCard />
                </div>
              </div>
            </div>

            {/* Credo Apostólico a continuación de la Confesión */}
            <div className="scroll-grow pt-10 border-t border-white/15">
              <CredoApostolicoCard />
            </div>

            {/* Teología que seguimos: Teología Sistemática de Louis Berkhof (PDF desde Drive) */}
            <div className="scroll-grow pt-10 border-t border-white/15">
              <BerkhofBookCard />
            </div>

            {/* Único botón inferior */}
            <div className="flex justify-center pt-2">
              <Link
                href="/institucional"
                className="px-6 py-2.5 rounded-full border border-[#E9D5B5]/60 text-xs font-semibold uppercase tracking-wider text-white inline-flex items-center gap-3 hover:bg-white hover:text-[#241A13] transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>CONOCER NUESTRAS DOCTRINAS</span>
              </Link>
            </div>
          </div>
        </section>

        {/* DOCTRINAS PERSONALES CON ANIMACION DE SCROLL */}
        <HomeDoctrinesSection />

        {/* CARPETA DE PROFESOR: PR. MARCELO BAIK */}
        <section
          id="landing-profesores"
          className="bg-[#A46B29] px-4 sm:px-10 py-14 sm:py-20"
        >
          <div className="max-w-5xl mx-auto scroll-grow">
            <div className="flex items-end">
              <div className="bg-[#241A13] text-white px-6 sm:px-8 pt-6 pb-4 rounded-t-2xl">
                <h2 className="text-2xl sm:text-3xl leading-tight tracking-tight">
                  ¿Quién te <strong className="font-bold">acompaña</strong>
                  <br />
                  en este camino?
                </h2>
              </div>
              <div
                className="w-8 h-8 bg-[#241A13] hidden sm:block"
                style={{ clipPath: 'polygon(0 0, 0% 100%, 100% 100%)' }}
              />
            </div>

            <div className="bg-[#241A13] text-white p-5 sm:p-8 rounded-b-2xl rounded-tr-2xl shadow-2xl">
              <MarceloBaikSpotlight />
            </div>
          </div>
        </section>
      </div>
    </PublicShell>
  );
}
