'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Check,
  Download,
  FileText,
  MessageSquare,
  Play,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { formatSegundos, toVideoEmbedUrl } from '@/lib/format';
import { splitIntoReadableLines } from '@/lib/audiobook';
import { Button } from '@/components/ui/button';
import { ContextualAiChat } from '@/components/contextual-ai-chat';
import {
  AudiobookBar,
  AudiobookLine,
  useAudiobookReader,
} from '@/components/audiobook-controls';

export function AulaLeccionClient({
  curso,
  leccionActual,
  inscripcion,
}: {
  curso: {
    id: number;
    titulo: string;
    profesor?: string;
    modulos: Array<{
      id: number;
      titulo: string;
      lecciones: Array<{
        id: number;
        titulo: string;
        contenidoTexto: string;
        enlaceVideo: string | null;
        archivoPdf: string | null;
      }>;
    }>;
  };
  leccionActual: {
    id: number;
    titulo: string;
    contenidoTexto: string;
    enlaceVideo: string | null;
    archivoPdf: string | null;
  };
  inscripcion: {
    id: number;
    estado: string;
    porcentajeAvance: number;
    codigoCertificado: string | null;
    progreso: Array<{
      leccionId: number;
      completada: boolean;
      segundoActual: number;
    }>;
  };
}) {
  const currentProg = inscripcion.progreso.find(
    (p) => p.leccionId === leccionActual.id
  );
  const [completada, setCompletada] = React.useState(
    currentProg?.completada ?? false
  );
  const [segundoActual, setSegundoActual] = React.useState(
    currentProg?.segundoActual ?? 0
  );
  const [porcentaje, setPorcentaje] = React.useState(
    inscripcion.porcentajeAvance
  );
  const [estadoIns, setEstadoIns] = React.useState(inscripcion.estado);
  const [saving, setSaving] = React.useState(false);
  const [rightTab, setRightTab] = React.useState<'ia' | 'temario'>('ia');

  // Sincronizar cuando el usuario navega a otra lección
  React.useEffect(() => {
    const p = inscripcion.progreso.find(
      (item) => item.leccionId === leccionActual.id
    );
    setCompletada(p?.completada ?? false);
    setSegundoActual(p?.segundoActual ?? 0);
    setPorcentaje(inscripcion.porcentajeAvance);
    setEstadoIns(inscripcion.estado);
  }, [leccionActual.id, inscripcion]);

  const progMap = React.useMemo(
    () => new Map(inscripcion.progreso.map((p) => [p.leccionId, p])),
    [inscripcion.progreso]
  );
  const embedUrl = React.useMemo(
    () => toVideoEmbedUrl(leccionActual.enlaceVideo),
    [leccionActual.enlaceVideo]
  );

  // Dividir contenido de la lección en párrafos y renglones para el modo audiolibro
  const lessonParagraphs = React.useMemo(() => {
    const rawParas = leccionActual.contenidoTexto
      .replace(/\r\n/g, '\n')
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    let cursor = 0;
    const paragraphs = rawParas.map((p) => {
      const lines = splitIntoReadableLines(p).map((text) => ({
        index: cursor++,
        text,
      }));
      return lines;
    });
    const flatSegments = paragraphs.flatMap((p) => p.map((l) => l.text));
    return { paragraphs, flatSegments };
  }, [leccionActual.contenidoTexto]);

  const audiobook = useAudiobookReader(lessonParagraphs.flatSegments);

  const saveProgress = async (payload: {
    completada?: boolean;
    segundoActual?: number;
  }) => {
    const prevCompletada = completada;
    const prevSegundo = segundoActual;

    // Actualización optimista inmediata para respuesta instantánea al clic
    if (payload.completada !== undefined) setCompletada(payload.completada);
    if (payload.segundoActual !== undefined)
      setSegundoActual(payload.segundoActual);

    setSaving(true);
    try {
      const res = await fetch(
        `/api/inscripciones/${inscripcion.id}/progreso/${leccionActual.id}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setCompletada(prevCompletada);
        setSegundoActual(prevSegundo);
        toast.error(data.error?.message ?? 'Error al guardar progreso.');
        return;
      }
      setCompletada(data.completada);
      setSegundoActual(data.segundoActual);
      setPorcentaje(data.porcentajeAvance);
      setEstadoIns(data.estadoInscripcion);
      if (data.porcentajeAvance === 100) {
        toast.success(
          `¡100% completado! Certificado ${data.codigoCertificado} listo para descargar.`
        );
      } else {
        toast.success(`Avance guardado (${data.porcentajeAvance}%).`);
      }
    } catch {
      setCompletada(prevCompletada);
      setSegundoActual(prevSegundo);
      toast.error('No se pudo guardar tu progreso.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#241A13] text-white rounded-2xl px-5 py-3.5">
        <div>
          <Link
            href={`/aula/${curso.id}`}
            className="text-xs text-[#E9D5B5] hover:underline"
          >
            {curso.titulo}
          </Link>
          <div className="text-sm font-bold">
            Progreso general: {porcentaje}%
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-32 h-2 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full bg-[#D4A366] transition-all duration-300"
              style={{ width: `${porcentaje}%` }}
            />
          </div>
          {estadoIns === 'finalizado' && (
            <a
              href={`/api/inscripciones/${inscripcion.id}/certificado`}
              className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1 hover:bg-emerald-700"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Certificado PDF</span>
            </a>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5 min-w-0">
          {embedUrl ? (
            <div className="bg-[#1C140E] rounded-2xl overflow-hidden border border-[#E3DACB] space-y-0">
              <div className="aspect-video w-full">
                <iframe
                  src={`${embedUrl}?start=${segundoActual}`}
                  title={leccionActual.titulo}
                  className="w-full h-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-4 py-2.5 bg-[#241A13] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#E9D5B5]">
                  Punto guardado: {formatSegundos(segundoActual)}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      saveProgress({ segundoActual: segundoActual + 120 })
                    }
                    className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                  >
                    Guardar avance (+2 min)
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      saveProgress({
                        completada: true,
                        segundoActual: Math.max(segundoActual, 1100),
                      })
                    }
                    className="px-3 py-1 rounded-full bg-[#A46B29] hover:bg-[#88561D] cursor-pointer"
                  >
                    Completar (&gt;90%)
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          <div className="bg-white border border-[#E3DACB] rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E3DACB]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A46B29]">
                  Lección activa
                </span>
                <h1 className="text-2xl font-bold mt-0.5">
                  {leccionActual.titulo}
                </h1>
              </div>
              <Button
                disabled={saving}
                variant={completada ? 'outline' : 'default'}
                onClick={() => saveProgress({ completada: !completada })}
                className={
                  completada
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    : ''
                }
              >
                <Check className="w-4 h-4" />
                <span>
                  {completada
                    ? 'Lección completada ✓'
                    : 'Marcar como completada'}
                </span>
              </Button>
            </div>

            <AudiobookBar reader={audiobook} label="Audiolibro de la Lección" />

            <div className="font-serif-editorial text-base leading-loose text-[#2D221A] space-y-4">
              {lessonParagraphs.paragraphs.map((lines, pIdx) => (
                <p key={pIdx}>
                  {lines.map((line, lIdx) => (
                    <React.Fragment key={line.index}>
                      {lIdx > 0 ? ' ' : null}
                      <AudiobookLine
                        index={line.index}
                        activeIndex={audiobook.activeIndex}
                        focusBlur={audiobook.focusBlur}
                        interactive={audiobook.enabled}
                        onSelect={audiobook.jumpTo}
                      >
                        {line.text}
                      </AudiobookLine>
                    </React.Fragment>
                  ))}
                </p>
              ))}
            </div>

            {leccionActual.archivoPdf && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF7F1] border border-[#E3DACB]">
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-full bg-white border border-[#E3DACB] text-[#A46B29]">
                    <FileText className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold">
                      Guía de Estudio Descargable (PDF)
                    </div>
                    <div className="text-xs text-[#66584B]">
                      {leccionActual.archivoPdf}
                    </div>
                  </div>
                </div>
                <a
                  href={leccionActual.archivoPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-full border border-[#241A13] bg-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-[#241A13] hover:text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Abrir PDF</span>
                </a>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E3DACB]">
              <button
                type="button"
                onClick={() => setRightTab('ia')}
                className="lg:hidden px-4 py-2 rounded-full bg-[#F8EFE2] border border-[#E4CCA8] text-[#7C4F1D] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#F1E2CA] cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Abrir chat IA de esta lección</span>
              </button>
              <Link
                href={`/foros?cursoId=${curso.id}`}
                className="px-4 py-2 rounded-full border border-[#D6CBB8] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#FAF7F1]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ir al foro de este curso</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Panel lateral derecho fijo: Asistente IA integrado + Temario */}
        <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-3 min-w-0">
          <div className="bg-white border border-[#E3DACB] rounded-full p-1 grid grid-cols-2 gap-1 shadow-2xs">
            <button
              type="button"
              onClick={() => setRightTab('ia')}
              className={`py-2 px-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                rightTab === 'ia'
                  ? 'bg-[#241A13] text-white'
                  : 'text-[#66584B] hover:text-[#241A13]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Asistente IA</span>
            </button>
            <button
              type="button"
              onClick={() => setRightTab('temario')}
              className={`py-2 px-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                rightTab === 'temario'
                  ? 'bg-[#241A13] text-white'
                  : 'text-[#66584B] hover:text-[#241A13]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Temario</span>
            </button>
          </div>

          {rightTab === 'ia' ? (
            <ContextualAiChat
              tipo="leccion"
              contextKey={`curso:${curso.id}:leccion:${leccionActual.id}`}
              tituloContexto={leccionActual.titulo}
              subtituloContexto={curso.titulo}
              cursoId={curso.id}
              leccionId={leccionActual.id}
            />
          ) : (
            <div className="bg-white border border-[#E3DACB] rounded-2xl p-4 space-y-3 max-h-[calc(100vh-11rem)] overflow-y-auto">
              <h2 className="font-bold text-sm">Contenido del curso</h2>
              {curso.modulos.map((m) => (
                <div key={m.id} className="space-y-1">
                  <div className="text-xs font-semibold text-[#66584B] pt-1">
                    {m.titulo}
                  </div>
                  {m.lecciones.map((l) => {
                    const active = l.id === leccionActual.id;
                    const done = active
                      ? completada
                      : (progMap.get(l.id)?.completada ?? false);
                    return (
                      <Link
                        key={l.id}
                        href={`/aula/${curso.id}/lecciones/${l.id}`}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors ${
                          active
                            ? 'bg-[#241A13] text-white'
                            : 'hover:bg-[#FAF7F1] text-[#241A13]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className={
                              done
                                ? active
                                  ? 'text-emerald-400'
                                  : 'text-emerald-700'
                                : 'opacity-60'
                            }
                          >
                            {done ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5" />
                            )}
                          </span>
                          <span className="truncate">{l.titulo}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
