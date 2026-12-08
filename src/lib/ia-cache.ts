'use client';

export interface CachedChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  outOfScope?: boolean;
  marcoBerkhof?: string;
}

export interface CachedConversation {
  contextKey: string;
  contextTitle: string;
  updatedAt: string;
  messages: CachedChatMessage[];
}

const STORAGE_PREFIX = 'teo_ia_chat_v1:';
const INDEX_KEY = 'teo_ia_chat_v1:__index';
const MAX_CACHED_CONVERSATIONS = 40;
const MAX_MESSAGES_PER_CONVERSATION = 60;

// Caché en memoria para lecturas instantáneas (0ms) en cambios de vista
const memoryStore = new Map<string, CachedConversation>();

function getStorageKey(contextKey: string): string {
  return `${STORAGE_PREFIX}${contextKey}`;
}

function readIndex(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(INDEX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

function writeIndex(keys: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(INDEX_KEY, JSON.stringify(keys));
  } catch {
    // Ignorar error de cuota
  }
}

export function loadCachedConversation(
  contextKey: string
): CachedConversation | null {
  const inMemory = memoryStore.get(contextKey);
  if (inMemory) return inMemory;

  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getStorageKey(contextKey));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedConversation;
    if (!parsed || !Array.isArray(parsed.messages)) return null;
    memoryStore.set(contextKey, parsed);
    return parsed;
  } catch {
    return null;
  }
}

export function saveCachedConversation(
  contextKey: string,
  contextTitle: string,
  messages: CachedChatMessage[]
): CachedConversation {
  const trimmed = messages.slice(-MAX_MESSAGES_PER_CONVERSATION);
  const entry: CachedConversation = {
    contextKey,
    contextTitle,
    updatedAt: new Date().toISOString(),
    messages: trimmed,
  };

  memoryStore.set(contextKey, entry);

  if (typeof window === 'undefined') return entry;

  const tryPersist = () => {
    window.localStorage.setItem(getStorageKey(contextKey), JSON.stringify(entry));
    const idx = readIndex().filter((k) => k !== contextKey);
    idx.push(contextKey);
    while (idx.length > MAX_CACHED_CONVERSATIONS) {
      const oldest = idx.shift();
      if (oldest) {
        memoryStore.delete(oldest);
        window.localStorage.removeItem(getStorageKey(oldest));
      }
    }
    writeIndex(idx);
  };

  try {
    tryPersist();
  } catch {
    // Si localStorage se llenó, depurar conversaciones más antiguas y reintentar
    try {
      const idx = readIndex().filter((k) => k !== contextKey);
      const toRemove = idx.splice(0, Math.max(5, Math.ceil(idx.length / 2)));
      for (const oldKey of toRemove) {
        memoryStore.delete(oldKey);
        window.localStorage.removeItem(getStorageKey(oldKey));
      }
      writeIndex(idx);
      tryPersist();
    } catch {
      // Queda en caché en memoria
    }
  }

  return entry;
}

export function clearCachedConversation(contextKey: string): void {
  memoryStore.delete(contextKey);
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(getStorageKey(contextKey));
    const idx = readIndex().filter((k) => k !== contextKey);
    writeIndex(idx);
  } catch {
    // Ignorar
  }
}
