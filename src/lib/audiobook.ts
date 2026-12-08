/**
 * Utilidades para el lector de voz estilo audiolibro:
 * - Segmentación inteligente en renglones/oraciones respetando citas bíblicas y abreviaturas
 * - Ranking de las mejores voces naturales/neurales en español disponibles en el dispositivo
 */

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/^>\s*/gm, '')
    .replace(/[«»]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

const ABBREV_PLACEHOLDER = '___DOT___';
const COMMON_ABBREV_RE =
  /\b(Pr|Dr|Dra|Lic|Sr|Sra|Srta|Mt|Mc|Lc|Jn|Hch|Rom|Cor|Gál|Gal|Ef|Flp|Col|Tes|Tim|Tit|Heb|Stg|Ped|Ap|Gén|Gen|Éx|Ex|Lev|Núm|Num|Dt|Sal|Prov|Is|Jer|Ez|Dan|Cap|Vers|ej|p\.ej|etc)\./gi;

/**
 * Divide un bloque o párrafo en renglones/oraciones naturales para ir iluminando
 * renglón por renglón mientras se lee en voz alta.
 */
export function splitIntoReadableLines(raw: string): string[] {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  // Proteger abreviaturas comunes para no cortar en medio de "Pr. Marcos" o "2 Tim. 3:16"
  const protectedText = normalized.replace(
    COMMON_ABBREV_RE,
    (match) => match.slice(0, -1) + ABBREV_PLACEHOLDER
  );

  // Cortar por saltos de línea o fin de oración (. ! ? …) seguido de espacio
  const rawParts = protectedText
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((s) => s.replace(new RegExp(ABBREV_PLACEHOLDER, 'g'), '.').trim())
    .filter(Boolean);

  // Si alguna oración quedó muy larga (> 180 chars), subdividir suavemente por ; o : o ,
  const result: string[] = [];
  for (const part of rawParts) {
    if (part.length <= 185) {
      result.push(part);
      continue;
    }
    const subParts = part.split(/(?<=[;:])\s+/);
    for (const sub of subParts) {
      if (sub.length <= 185) {
        result.push(sub);
      } else {
        // Cortar cerca de la mitad en una coma si existe
        const mid = Math.floor(sub.length / 2);
        const commaAfter = sub.indexOf(', ', mid - 30);
        if (commaAfter > 40 && commaAfter < sub.length - 30) {
          result.push(sub.slice(0, commaAfter + 1).trim());
          result.push(sub.slice(commaAfter + 1).trim());
        } else {
          result.push(sub);
        }
      }
    }
  }

  return result;
}

/**
 * Puntúa una voz según calidad natural/neural para español.
 * Prioriza voces Microsoft Natural/Online (Edge), Google Español y Apple Enhanced/Premium.
 */
function scoreSpanishVoice(v: SpeechSynthesisVoice): number {
  const lang = (v.lang || '').toLowerCase();
  if (!lang.startsWith('es')) return -1;

  const name = (v.name || '').toLowerCase();
  let score = 10;

  // Voces neurales de máxima calidad (Edge / Windows / macOS / Chrome)
  if (name.includes('natural')) score += 120;
  if (name.includes('neural')) score += 110;
  if (name.includes('online')) score += 60;
  if (name.includes('premium') || name.includes('enhanced')) score += 95;
  if (name.includes('siri')) score += 85;
  if (name.includes('google')) score += 75;

  // Voces específicas muy cálidas y claras para audiolibros en español
  if (
    /\b(elena|tomas|tomás|alvaro|álvaro|dalia|jorge|elvira|paulina|monica|mónica|salome|salomé|gonzalo|camila|paloma|andrea|emilio)\b/.test(
      name
    )
  ) {
    score += 35;
  }

  // Preferencia regional (Argentina / Latinoamérica / Neutro / España)
  if (lang === 'es-ar') score += 28;
  else if (lang === 'es-419' || lang === 'es-uy' || lang === 'es-mx' || lang === 'es-co' || lang === 'es-us') score += 22;
  else if (lang === 'es-es') score += 18;

  // Penalizar voces robóticas antiguas
  if (name.includes('espeak') || name.includes('compact')) score -= 40;

  return score;
}

export function rankSpanishVoices(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice[] {
  const spanish = voices
    .map((v) => ({ v, score: scoreSpanishVoice(v) }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.v);

  return spanish;
}

export function formatVoiceLabel(v: SpeechSynthesisVoice): string {
  const cleanName = v.name
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s+Online\s*\(Natural\)/i, ' · Natural')
    .replace(/\s*\(Natural\)/i, ' · Natural')
    .replace(/\s*-\s*Spanish\s*\([^)]+\)/i, '')
    .replace(/^Google\s+/i, 'Google ')
    .trim();

  const region = v.lang.split('-')[1]?.toUpperCase();
  return region ? `${cleanName} (${region})` : cleanName;
}
