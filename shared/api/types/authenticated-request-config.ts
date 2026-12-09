import type { InternalAxiosRequestConfig } from 'axios';

export type AuthenticatedRequestConfig = InternalAxiosRequestConfig & {
  _authRetry?: boolean;
  _authCookieHeader?: string;
};
