'use client';

import * as React from 'react';
import {
  BookMarked,
  Database,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  clearCachedConversation,
  loadCachedConversation,
  saveCachedConversation,
  type CachedChatMessage,
} from '@/lib/ia-cache';

interface ContextualAiChatProps {
  tipo: 'predica' | 'curso' | 'leccion';
  contextKey: string;
  tituloContexto: string;
  subtituloContexto?: string;
  predicaId?: number;
  cursoId?: number;
  leccionId?: number;
  className?: string;
}

const SUGERENCIAS: Record<'predica' | 'curso' | 'leccion', string[]> = {
  predica: [
    'Resumime las ideas principales de esta prédica',
    '¿Qué enseña el pasaje bíblico citado?',
    '¿Cómo puedo aplicar este mensaje hoy?',
  ],
  leccion: [
    'Resumime los puntos clave de esta lección',
    '¿Qué enseña doctrinalmente este tema según Berkhof?',
    '¿Cómo aplico esta lección en mi vida diaria?',
  ],
  curso: [
    '¿Qué temas principales aborda este curso?',
    '¿Cuál es el fundamento bíblico del temario?',
    '¿Qué voy a aprender al finalizar los módulos?',
  ],
};

export function ContextualAiChat({
  tipo,
  contextKey,
  tituloContexto,
  subtituloContexto,
  predicaId,
  cursoId,
  leccionId,
  className = '',
}: ContextualAiChatProps) {
  const [messages, setMessages] = React.useState<CachedChatMessage[]>([]);
  const [hydrated, setHydrated] = React.useState(false);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);

  // Cargar conversación guardada en caché para este lugar exacto
  React.useEffect(() => {
    const cached = loadCachedConversation(contextKey);
    setMessages(cached?.messages ?? []);
    setHydrated(true);
  }, [contextKey]);

  // Auto-scroll suave al último mensaje
  React.useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  const enviar = React.useCallback(
    async (rawText: string) => {
      const clean = rawText.trim();
      if (clean.length < 2 || loading) return;

      const userMsg: CachedChatMessage = {
        id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'user',
        content: clean,
        timestamp: new Date().toISOString(),
      };

      const historialParaEnviar = messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const nextWithUser = [...messages, userMsg];
      setMessages(nextWithUser);
      saveCachedConversation(contextKey, tituloContexto, nextWithUser);
      setInput('');
      setLoading(true);

      try {
        const res = await fetch('/api/ia/contexto', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mensaje: clean,
            tipo,
            predicaId: predicaId ?? null,
            cursoId: cursoId ?? null,
            leccionId: leccionId ?? null,
            historial: historialParaEnviar,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          toast.error(
            data.error?.message ?? 'No pudimos obtener respuesta del asistente.'
          );
          return;
        }

        const aiMsg: CachedChatMessage = {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          content: data.respuestaIa,
          timestamp: data.fechaHora ?? new Date().toISOString(),
          outOfScope: Boolean(data.outOfScope),
          marcoBerkhof: data.marcoBerkhof,
        };

        const finalMessages = [...nextWithUser, aiMsg];
        setMessages(finalMessages);
        saveCachedConversation(contextKey, tituloContexto, finalMessages);
      } catch {
        toast.error('Error de conexión con el asistente. Intentá nuevamente.');
      } finally {
        setLoading(false);
      }
    },
    [
      contextKey,
      cursoId,
      leccionId,
      loading,
      messages,
      predicaId,
      tipo,
      tituloContexto,
    ]
  );

  const handleClear = () => {
    clearCachedConversation(contextKey);
    setMessages([]);
    toast.success('Conversación de este material borrada de la caché.');
  };

  const etiquetaAlcance =
    tipo === 'predica'
      ? 'Acotado a esta prédica'
      : tipo === 'leccion'
        ? 'Acotado a esta lección'
        : 'Acotado a este curso';

  return (
    <aside
      aria-label="Asistente de estudio IA"
      className={`bg-white border border-[#E3DACB] rounded-2xl shadow-sm flex flex-col overflow-hidden ${className}`}
    >
      {/* Encabezado */}
      <div className="bg-[#241A13] text-white px-4 py-3.5 shrink-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-full bg-[#A46B29] flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold leading-tight truncate">
                Asistente de Estudio IA
              </h2>
              <p className="text-[11px] text-[#E9D5B5] truncate">
                Preguntá mientras leés o escuchás
              </p>
            </div>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              title="Limpiar conversación guardada en caché"
              className="p-1.5 rounded-full text-[#D6CBB8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Limpiar conversación"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[#F3DFC1] font-medium">
            <BookMarked className="w-3 h-3 text-[#D4A366]" />
            <span>Marco: L. Berkhof</span>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#A46B29]/30 text-[#FAF7F1] font-medium">
            <ShieldCheck className="w-3 h-3 text-[#E9D5B5]" />
            <span>{etiquetaAlcance}</span>
          </span>
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 font-medium"
            title="Tu conversación queda guardada automáticamente en la caché de este navegador para este material"
          >
            <Database className="w-3 h-3" />
            <span>Caché activa</span>
          </span>
        </div>
      </div>

      {/* Referencia del material activo */}
      <div className="px-4 py-2 bg-[#FAF7F1] border-b border-[#E3DACB] text-[11px] text-[#66584B] shrink-0">
        <div className="font-semibold text-[#241A13] truncate">
          {tituloContexto}
        </div>
        {subtituloContexto && (
          <div className="truncate text-[10px] text-[#7A6A5B]">
            {subtituloContexto}
          </div>
        )}
      </div>

      {/* Área de mensajes */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FCFBF8] min-h-[260px] max-h-[500px] lg:max-h-[calc(100vh-21rem)]"
      >
        {!hydrated ? (
          <div className="py-10 flex items-center justify-center text-xs text-[#66584B] gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#A46B29]" />
            <span>Cargando conversación...</span>
          </div>
        ) : messages.length === 0 ? (
          <div className="space-y-3 py-2">
            <div className="rounded-xl bg-[#FAF7F1] border border-[#E6D9C3] p-3 text-xs text-[#4A3B2E] leading-relaxed">
              Estoy listo para acompañarte con{' '}
              <strong className="text-[#241A13]">«{tituloContexto}»</strong>.
              Mis respuestas siguen el marco teológico de{' '}
              <strong>Louis Berkhof</strong> y se limitan exclusivamente a este
              material. Tu charla queda guardada aquí en caché.
            </div>
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-[#66584B] px-0.5">
                Preguntas sugeridas:
              </div>
              <div className="flex flex-col gap-1.5">
                {SUGERENCIAS[tipo].map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    disabled={loading}
                    onClick={() => enviar(sug)}
                    className="text-left px-3 py-2 rounded-xl bg-white border border-[#E3DACB] text-xs text-[#241A13] hover:border-[#A46B29] hover:bg-[#FAF7F1] transition-colors cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${
                m.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {m.role === 'user' ? (
                <div className="max-w-[88%] bg-[#241A13] text-white rounded-2xl rounded-tr-sm px-3.5 py-2 text-xs leading-relaxed">
                  {m.content}
                </div>
              ) : (
                <div
                  className={`max-w-[94%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line border ${
                    m.outOfScope
                      ? 'bg-[#FDF4EC] border-[#E6C5A3] text-[#6B3E16]'
                      : 'bg-white border-[#E3DACB] text-[#241A13] shadow-2xs'
                  }`}
                >
                  {m.content}
                </div>
              )}
            </div>
          ))
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-[#E3DACB] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs text-[#66584B] inline-flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#A46B29]" />
              <span>Consultando material y marco de Berkhof...</span>
            </div>
          </div>
        )}
      </div>

      {/* Formulario de entrada */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void enviar(input);
        }}
        className="p-3 bg-white border-t border-[#E3DACB] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          placeholder="Hacé una pregunta sobre este tema..."
          className="flex-1 min-w-0 px-3.5 py-2 rounded-full border border-[#D6CBB8] text-xs focus:border-[#A46B29] focus:outline-none bg-[#FAF7F1]/50 focus:bg-white transition-colors"
        />
        <button
          type="submit"
          disabled={loading || input.trim().length < 2}
          aria-label="Enviar pregunta"
          className="w-9 h-9 rounded-full bg-[#A46B29] text-white flex items-center justify-center hover:bg-[#88561D] disabled:opacity-45 disabled:pointer-events-none transition-transform active:scale-95 cursor-pointer shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </aside>
  );
}
