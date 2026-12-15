import { cookies } from 'next/headers';
import { parse } from 'set-cookie-parser';

const AUTH_COOKIES_NAMES = ['access_token', 'refresh_token'] as const;

type SameSite = 'strict' | 'lax' | 'none';

type AuthCookieName = (typeof AUTH_COOKIES_NAMES)[number];

export const applyAuthCookies = async (
  setCookieHeaders: string | string[] | undefined,
): Promise<void> => {
  if (!setCookieHeaders?.length) {
    throw new Error('Authentication cookies were not returned by the API.');
  }

  const parsedCookies = parse(setCookieHeaders);
  const authCookies = parsedCookies.filter(({ name }) =>
    isAuthCookieName(name),
  );
  const receivedCookieNames = new Set(authCookies.map(({ name }) => name));

  if (!AUTH_COOKIES_NAMES.every((name) => receivedCookieNames.has(name))) {
    throw new Error(
      'The API did not return all required authentication cookies.',
    );
  }

  const cookieStore = await cookies();

  for (const cookie of authCookies) {
    cookieStore.set(cookie.name, cookie.value, {
      httpOnly: true,
      secure: cookie.secure,
      sameSite: normalizeSameSite(cookie.sameSite),
      path: '/',
      maxAge: cookie.maxAge,
      expires: cookie.expires,
    });
  }
};

const normalizeSameSite = (value?: string): SameSite => {
  const normalizedValue = value?.toLowerCase();

  if (
    normalizedValue === 'strict' ||
    normalizedValue === 'lax' ||
    normalizedValue === 'none'
  ) {
    return normalizedValue;
  }

  return 'lax';
};

export const updateAuthCookieHeader = (
  currentCookieHeader: string,
  setCookieHeaders: string | string[] | undefined,
): string => {
  if (!setCookieHeaders?.length) {
    throw new Error('Authentication cookies were not returned by the API.');
  }

  const cookieValues = new Map<string, string>();

  for (const part of currentCookieHeader.split(';')) {
    const separatorIndex = part.indexOf('=');

    if (separatorIndex === -1) continue;

    const name = part.slice(0, separatorIndex).trim();
    const value = part.slice(separatorIndex + 1).trim();

    if (isAuthCookieName(name)) {
      cookieValues.set(name, value);
    }
  }

  for (const cookie of parse(setCookieHeaders)) {
    if (isAuthCookieName(cookie.name)) {
      cookieValues.set(cookie.name, cookie.value);
    }
  }

  return Array.from(cookieValues.entries())
    .map(([name, value]) => `${name}=${value}`)
    .join('; ');
};

const isAuthCookieName = (name: string): name is AuthCookieName =>
  AUTH_COOKIES_NAMES.some((cookieName) => cookieName === name);

export const getAuthCookieHeader = async (): Promise<string> => {
  const cookieStore = await cookies();

  return cookieStore
    .getAll()
    .filter(({ name }) =>
      AUTH_COOKIES_NAMES.includes(name as (typeof AUTH_COOKIES_NAMES)[number]),
    )
    .map(({ name, value }) => `${name}=${value}`)
    .join('; ');
};

export const getAuthCookieValues = async () => {
  const cookieStore = await cookies();

  return {
    accessToken: cookieStore.get('access_token')?.value,
    refreshToken: cookieStore.get('refresh_token')?.value,
  };
};

export const clearAuthCookies = async (): Promise<void> => {
  const cookieStore = await cookies();

  for (const name of AUTH_COOKIES_NAMES) {
    for (const path of ['/', '/auth']) {
      cookieStore.set(name, '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path,
        maxAge: 0,
        expires: new Date(0),
      });
    }
  }
};
