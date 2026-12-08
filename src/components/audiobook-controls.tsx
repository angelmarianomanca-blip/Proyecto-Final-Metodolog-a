'use client';

import * as React from 'react';
import {
  Eye,
  EyeOff,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  cleanTextForSpeech,
  formatVoiceLabel,
  rankSpanishVoices,
} from '@/lib/audiobook';

export interface AudiobookController {
  supported: boolean;
  enabled: boolean;
  setEnabled: (val: boolean) => void;
  focusBlur: boolean;
  setFocusBlur: (val: boolean) => void;
  isPlaying: boolean;
  isPaused: boolean;
  activeIndex: number | null;
  totalSegments: number;
  rate: number;
  setRate: (r: number) => void;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  setSelectedVoiceURI: (uri: string) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  prev: () => void;
  next: () => void;
  jumpTo: (index: number) => void;
}

const RATES = [0.85, 1, 1.15, 1.3];

export function useAudiobookReader(segments: string[]): AudiobookController {
  const [supported, setSupported] = React.useState(false);
  const [enabled, setEnabledState] = React.useState(true);
  const [focusBlur, setFocusBlur] = React.useState(true);
  const [voices, setVoices] = React.useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = React.useState('');
  const [rate, setRateState] = React.useState(1);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const segmentsRef = React.useRef(segments);
  const rateRef = React.useRef(rate);
  const voiceUriRef = React.useRef(selectedVoiceURI);
  const voicesRef = React.useRef(voices);
  const activeIndexRef = React.useRef<number | null>(null);
  const runIdRef = React.useRef(0);

  segmentsRef.current = segments;
  rateRef.current = rate;
  voiceUriRef.current = selectedVoiceURI;
  voicesRef.current = voices;
  activeIndexRef.current = activeIndex;

  // Detectar soporte y cargar las mejores voces en español
  React.useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.speechSynthesis === 'undefined'
    ) {
      setSupported(false);
      return;
    }
    setSupported(true);

    const loadVoices = () => {
      const raw = window.speechSynthesis.getVoices();
      const ranked = rankSpanishVoices(raw);
      setVoices(ranked);
      if (ranked.length > 0) {
        setSelectedVoiceURI((prev) =>
          prev && ranked.some((v) => v.voiceURI === prev)
            ? prev
            : ranked[0].voiceURI
        );
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const stop = React.useCallback(() => {
    runIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setActiveIndex(null);
  }, []);

  // Detener al cambiar de contenido o desmontar
  React.useEffect(() => {
    return () => {
      runIdRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [segments]);

  const speakFrom = React.useCallback((index: number) => {
    if (
      typeof window === 'undefined' ||
      typeof window.speechSynthesis === 'undefined'
    ) {
      return;
    }
    const list = segmentsRef.current;
    if (index < 0 || index >= list.length) {
      setIsPlaying(false);
      setIsPaused(false);
      setActiveIndex(null);
      return;
    }

    const myRunId = ++runIdRef.current;
    window.speechSynthesis.cancel();

    const clean = cleanTextForSpeech(list[index]);
    if (!clean) {
      // Saltar renglones vacíos automáticamente
      if (index + 1 < list.length) {
        speakFrom(index + 1);
      } else {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveIndex(null);
      }
      return;
    }

    const utterance = new SpeechSynthesisUtterance(clean);
    const chosenVoice = voicesRef.current.find(
      (v) => v.voiceURI === voiceUriRef.current
    );
    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = 'es-AR';
    }
    utterance.rate = rateRef.current;
    utterance.pitch = 1;

    utterance.onstart = () => {
      if (runIdRef.current !== myRunId) return;
      setActiveIndex(index);
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      if (runIdRef.current !== myRunId) return;
      if (index + 1 < segmentsRef.current.length) {
        speakFrom(index + 1);
      } else {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveIndex(null);
      }
    };

    utterance.onerror = (ev) => {
      if (runIdRef.current !== myRunId) return;
      // Ignorar errores de cancelación/interrupción voluntaria
      if (ev.error === 'canceled' || ev.error === 'interrupted') return;
      setIsPlaying(false);
      setIsPaused(false);
    };

    setActiveIndex(index);
    setIsPlaying(true);
    setIsPaused(false);
    window.speechSynthesis.speak(utterance);
  }, []);

  const play = React.useCallback(() => {
    if (!enabled) setEnabledState(true);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (isPaused && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    const startIdx = activeIndexRef.current ?? 0;
    speakFrom(startIdx);
  }, [enabled, isPaused, speakFrom]);

  const pause = React.useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  }, []);

  const jumpTo = React.useCallback(
    (index: number) => {
      if (!enabled) return;
      speakFrom(index);
    },
    [enabled, speakFrom]
  );

  const prev = React.useCallback(() => {
    const curr = activeIndexRef.current ?? 0;
    speakFrom(Math.max(0, curr - 1));
  }, [speakFrom]);

  const next = React.useCallback(() => {
    const curr = activeIndexRef.current ?? -1;
    speakFrom(Math.min(segmentsRef.current.length - 1, curr + 1));
  }, [speakFrom]);

  const setEnabled = React.useCallback(
    (val: boolean) => {
      setEnabledState(val);
      if (!val) {
        stop();
      }
    },
    [stop]
  );

  const setRate = React.useCallback(
    (r: number) => {
      setRateState(r);
      rateRef.current = r;
      if (isPlaying && activeIndexRef.current !== null) {
        speakFrom(activeIndexRef.current);
      }
    },
    [isPlaying, speakFrom]
  );

  const handleSetVoice = React.useCallback(
    (uri: string) => {
      setSelectedVoiceURI(uri);
      voiceUriRef.current = uri;
      if (isPlaying && activeIndexRef.current !== null) {
        speakFrom(activeIndexRef.current);
      }
    },
    [isPlaying, speakFrom]
  );

  return {
    supported,
    enabled,
    setEnabled,
    focusBlur,
    setFocusBlur,
    isPlaying,
    isPaused,
    activeIndex,
    totalSegments: segments.length,
    rate,
    setRate,
    voices,
    selectedVoiceURI,
    setSelectedVoiceURI: handleSetVoice,
    play,
    pause,
    stop,
    prev,
    next,
    jumpTo,
  };
}

export function AudiobookBar({
  reader,
  label = 'Lector Audiolibro',
}: {
  reader: AudiobookController;
  label?: string;
}) {
  if (!reader.supported || reader.totalSegments === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-[#E4D6BF] bg-[#FAF6EE] px-4 py-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              reader.enabled
                ? 'bg-[#A46B29] text-white'
                : 'bg-[#E3DACB] text-[#66584B]'
            }`}
          >
            {reader.enabled ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </span>
          <div>
            <div className="text-xs font-bold text-[#241A13] flex items-center gap-1.5">
              <span>{label}</span>
              {reader.isPlaying && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  Leyendo
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#66584B]">
              {reader.enabled
                ? reader.activeIndex !== null
                  ? `Renglón ${reader.activeIndex + 1} de ${reader.totalSegments} · Tocá cualquier renglón para saltar ahí`
                  : 'Escuchá la lectura con iluminación renglón por renglón'
                : 'Lector de voz desactivado'}
            </p>
          </div>
        </div>

        {/* Interruptor para activar / desactivar completamente */}
        <button
          type="button"
          onClick={() => reader.setEnabled(!reader.enabled)}
          className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
            reader.enabled
              ? 'bg-[#241A13] text-white border-[#241A13] hover:bg-[#3A2A1F]'
              : 'bg-white text-[#66584B] border-[#D6CBB8] hover:border-[#A46B29] hover:text-[#241A13]'
          }`}
        >
          <Headphones className="w-3 h-3" />
          <span>{reader.enabled ? 'Desactivar lector' : 'Activar lector'}</span>
        </button>
      </div>

      {reader.enabled && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#E6D9C3]">
          {/* Controles de reproducción */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={reader.isPlaying ? reader.pause : reader.play}
              className="px-3.5 py-1.5 rounded-full bg-[#A46B29] text-white text-xs font-semibold hover:bg-[#88561D] inline-flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
            >
              {reader.isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{reader.isPaused ? 'Reanudar' : 'Escuchar'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={reader.prev}
              disabled={reader.activeIndex === null || reader.activeIndex <= 0}
              title="Renglón anterior"
              className="p-1.5 rounded-full border border-[#D6CBB8] bg-white text-[#241A13] hover:border-[#A46B29] disabled:opacity-40 cursor-pointer"
              aria-label="Renglón anterior"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={reader.next}
              disabled={
                reader.activeIndex === null ||
                reader.activeIndex >= reader.totalSegments - 1
              }
              title="Renglón siguiente"
              className="p-1.5 rounded-full border border-[#D6CBB8] bg-white text-[#241A13] hover:border-[#A46B29] disabled:opacity-40 cursor-pointer"
              aria-label="Renglón siguiente"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            {reader.activeIndex !== null && (
              <>
                <button
                  type="button"
                  onClick={() => reader.jumpTo(0)}
                  title="Reiniciar desde el principio"
                  className="p-1.5 rounded-full border border-[#D6CBB8] bg-white text-[#241A13] hover:border-[#A46B29] cursor-pointer"
                  aria-label="Reiniciar lectura"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={reader.stop}
                  title="Detener lectura"
                  className="p-1.5 rounded-full border border-[#D6CBB8] bg-white text-[#241A13] hover:border-red-400 hover:text-red-700 cursor-pointer"
                  aria-label="Detener lectura"
                >
                  <Square className="w-3 h-3" />
                </button>
              </>
            )}
          </div>

          {/* Velocidad, Voz y Enfoque visual (difuminado) */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-full border border-[#D6CBB8] bg-white p-0.5 text-[11px]">
              {RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => reader.setRate(r)}
                  className={`px-2 py-0.5 rounded-full font-semibold transition-colors cursor-pointer ${
                    reader.rate === r
                      ? 'bg-[#241A13] text-white'
                      : 'text-[#66584B] hover:text-[#241A13]'
                  }`}
                >
                  {r}×
                </button>
              ))}
            </div>

            {reader.voices.length > 0 && (
              <select
                value={reader.selectedVoiceURI}
                onChange={(e) => reader.setSelectedVoiceURI(e.target.value)}
                aria-label="Seleccionar voz del audiolibro"
                className="px-2.5 py-1 rounded-full border border-[#D6CBB8] bg-white text-[11px] text-[#241A13] max-w-[190px] focus:border-[#A46B29] focus:outline-none cursor-pointer"
              >
                {reader.voices.slice(0, 12).map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {formatVoiceLabel(v)}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => reader.setFocusBlur(!reader.focusBlur)}
              title="Iluminar solo el renglón activo y difuminar el resto"
              className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                reader.focusBlur
                  ? 'bg-[#F3E4C9] border-[#D4A366] text-[#6B4315]'
                  : 'bg-white border-[#D6CBB8] text-[#66584B]'
              }`}
            >
              {reader.focusBlur ? (
                <Eye className="w-3 h-3" />
              ) : (
                <EyeOff className="w-3 h-3" />
              )}
              <span>Enfoque</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Renglón interactivo para el modo audiolibro:
 * - Se ilumina con calidez y se centra automáticamente al leerse
 * - Difumina suavemente el resto del texto cuando `focusBlur` está activo
 * - Permite hacer clic en cualquier renglón para saltar directamente ahí
 */
export function AudiobookLine({
  index,
  activeIndex,
  focusBlur,
  interactive,
  onSelect,
  tone = 'light',
  children,
}: {
  index: number;
  activeIndex: number | null;
  focusBlur: boolean;
  interactive: boolean;
  onSelect?: (index: number) => void;
  tone?: 'light' | 'dark';
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const isReading = activeIndex !== null;
  const isActive = isReading && activeIndex === index;
  const isDimmed = isReading && focusBlur && !isActive;

  React.useEffect(() => {
    if (isActive && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isActive]);

  const activeClasses =
    tone === 'dark'
      ? 'bg-[#A46B29]/55 text-white px-1.5 py-0.5 rounded-md shadow-[0_0_0_2px_rgba(233,213,181,0.55)]'
      : 'bg-[#F9EBD0] text-[#1C140E] px-1.5 py-0.5 rounded-md shadow-[0_0_0_2px_rgba(212,163,102,0.5)]';

  return (
    <span
      ref={ref}
      onClick={interactive && onSelect ? () => onSelect(index) : undefined}
      title={interactive ? 'Clic para escuchar desde este renglón' : undefined}
      className={`inline transition-[opacity,filter,background-color,color,box-shadow] duration-300 ${
        isActive
          ? activeClasses
          : isDimmed
            ? 'opacity-30 blur-[1.4px] hover:opacity-80 hover:blur-none'
            : ''
      } ${interactive ? 'cursor-pointer hover:underline decoration-[#D4A366]/60 underline-offset-4' : ''}`}
    >
      {children}
    </span>
  );
}
