import { revalidateTag, unstable_cache } from 'next/cache';

/**
 * Envuelve `unstable_cache` de forma segura (en entornos fuera de Next.js como scripts CLI, ejecuta directamente).
 */
export function cachedQuery<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult>,
  keyParts: string[],
  options: { revalidate?: number; tags?: string[] }
): (...args: TArgs) => Promise<TResult> {
  const cached = unstable_cache(fn, keyParts, options);
  return async (...args: TArgs): Promise<TResult> => {
    try {
      return await cached(...args);
    } catch {
      return fn(...args);
    }
  };
}

/**
 * Invalida un tag de caché de Next.js de forma segura (no falla en scripts o tests).
 */
export function safeRevalidateTag(tag: string): void {
  try {
    revalidateTag(tag);
  } catch {
    // Ignorar fuera del contexto de request de Next.js
  }
}
