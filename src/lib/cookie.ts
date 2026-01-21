'use server';

import { cookies } from 'next/headers';
import type { Locale } from '@/i18n/routing';
import type { NextResponse } from 'next/server';

type CookieSchema = {
  NEXT_LOCALE: Locale;
};

export type CookieKey = keyof CookieSchema;

export type CookieOptions = {
  expires?: Date;
  maxAge?: number;
  path?: string;
  domain?: string;
  secure?: boolean;
  httpOnly?: boolean;
  sameSite?: 'strict' | 'lax' | 'none';
};

type SetServerCookieItem<K extends CookieKey> = {
  key: K;
  options?: CookieOptions;
  value: CookieSchema[K];
  response?: NextResponse;
};

export async function setServerCookieItem<K extends CookieKey>({
  key,
  options,
  value,
  response,
}: SetServerCookieItem<K>) {
  try {
    const cookieStore = response?.cookies ?? await cookies();

    const cookieOptions: CookieOptions = {
      path: options?.path || '/',
      sameSite: options?.sameSite || 'lax',
    };

    if (options?.expires) {
      cookieOptions.expires = options.expires;
    }

    if (options?.maxAge !== undefined) {
      cookieOptions.maxAge = options.maxAge;
    }

    if (options?.domain) {
      cookieOptions.domain = options.domain;
    }

    if (options?.secure) {
      cookieOptions.secure = options.secure;
    }

    if (options?.httpOnly) {
      cookieOptions.httpOnly = options.httpOnly;
    }

    cookieStore.set(key, JSON.stringify(value), cookieOptions);
  } catch (error) {
    console.error(`Failed to set cookie "${key}":`, error);
  }
}

type GetServerCookieItem<K extends CookieKey> = CookieSchema[K] | undefined;

export async function getServerCookieItem<K extends CookieKey>(
  key: K,
): Promise<GetServerCookieItem<K>> {
  try {
    const cookieStore = await cookies();
    const cookieValue = cookieStore.get(key)?.value;

    if (!cookieValue) {
      return undefined;
    }

    return JSON.parse(decodeURIComponent(cookieValue)) as CookieSchema[K];
  } catch {
    return undefined;
  }
}

export async function removeServerCookieItem<K extends CookieKey>(key: K) {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(key);
  } catch (error) {
    console.error(`Failed to remove cookie "${key}":`, error);
  }
}
