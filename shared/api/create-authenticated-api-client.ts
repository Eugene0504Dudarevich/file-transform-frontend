import 'server-only';
import axios, { type AxiosError } from 'axios';
import { createApiClient } from './api-client';
import type { AuthenticatedRequestConfig } from './types';
import {
  applyAuthCookies,
  clearAuthCookies,
  getAuthCookieHeader,
  updateAuthCookieHeader,
} from '../auth';

export const createAuthenticatedApiClient = async () => {
  let cookieHeader = await getAuthCookieHeader();

  const client = createApiClient();
  const refreshClient = createApiClient();

  let refreshPromise: Promise<string> | null = null;

  const refreshSession = async (): Promise<string> => {
    const response = await refreshClient.post('/auth/refresh', undefined, {
      headers: {
        Cookie: cookieHeader,
      },
    });

    const setCookieHeader = response.headers['set-cookie'];

    await applyAuthCookies(setCookieHeader);

    return updateAuthCookieHeader(cookieHeader, setCookieHeader);
  };

  client.interceptors.request.use((config) => {
    if (cookieHeader) {
      config.headers.set('Cookie', cookieHeader);
    }

    (config as AuthenticatedRequestConfig)._authCookieHeader = cookieHeader;

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as
        AuthenticatedRequestConfig | undefined;

      if (
        error.response?.status !== 401 ||
        !originalRequest ||
        originalRequest._authRetry
      ) {
        return Promise.reject(error);
      }

      originalRequest._authRetry = true;

      try {
        if (originalRequest._authCookieHeader !== cookieHeader) {
          originalRequest.headers.set('Cookie', cookieHeader);
          originalRequest._authCookieHeader = cookieHeader;

          return client.request(originalRequest);
        }

        if (!refreshPromise) {
          refreshPromise = refreshSession().finally(() => {
            refreshPromise = null;
          });
        }

        cookieHeader = await refreshPromise;

        originalRequest.headers.set('Cookie', cookieHeader);
        originalRequest._authCookieHeader = cookieHeader;

        return client.request(originalRequest);
      } catch (refreshError: unknown) {
        if (
          axios.isAxiosError(refreshError) &&
          refreshError.response?.status === 401
        ) {
          await clearAuthCookies();

          return Promise.reject(error);
        }

        return Promise.reject(refreshError);
      }
    },
  );

  return client;
};
