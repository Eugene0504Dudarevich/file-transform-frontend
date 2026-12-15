import axios from 'axios';
import type { Session } from '../types';
import { apiClient } from '../../api';
import { getAuthCookieValues } from './auth-cookies';
import { getTokenSubject } from './get-token-subject';

export const getSession = async (): Promise<Session> => {
  const { accessToken } = await getAuthCookieValues();

  if (!accessToken) {
    return { status: 'unauthenticated' };
  }

  const userId = getTokenSubject(accessToken);

  if (!userId) {
    return { status: 'unauthenticated' };
  }

  try {
    await apiClient.get(`/users/${encodeURIComponent(userId)}`, {
      headers: {
        Cookie: `access_token=${encodeURIComponent(accessToken)}`,
      },
    });

    return { status: 'authenticated' };
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return { status: 'unauthenticated' };
    }

    return { status: 'unavailable' };
  }
};
