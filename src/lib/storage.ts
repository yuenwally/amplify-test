'use client';

type LocalSchema = {
  animation_duration: number;
  show_logs: boolean;
};

type LocalKey = keyof LocalSchema;

export function setLocalItem<K extends LocalKey>(key: K, value: LocalSchema[K]) {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.setItem(key, JSON.stringify(value));
}

export function getLocalItem<K extends LocalKey>(key: K): LocalSchema[K] | undefined {
  if (typeof window === 'undefined') {
    return;
  }

  const item = localStorage.getItem(key);

  return item
    ? JSON.parse(item) as LocalSchema[K]
    : undefined;
}

export function removeLocalItem<K extends LocalKey>(key: K) {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem(key);
}

type SessionSchema = {
  user_id: string;
};

export type SessionKey = keyof SessionSchema;

export function setSessionItem<K extends SessionKey>(key: K, value: SessionSchema[K]) {
  if (typeof window === 'undefined') {
    return;
  }

  sessionStorage.setItem(key, JSON.stringify(value));
}

export function getSessionItem<K extends SessionKey>(key: K): SessionSchema[K] | undefined {
  if (typeof window === 'undefined') {
    return;
  }

  const item = sessionStorage.getItem(key);

  return item
    ? JSON.parse(item) as SessionSchema[K]
    : undefined;
}

export function removeSessionItem<K extends SessionKey>(key: K) {
  if (typeof window === 'undefined') {
    return;
  }

  sessionStorage.removeItem(key);
}
