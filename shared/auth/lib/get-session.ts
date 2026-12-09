import axios from 'axios';
import type { Session } from '../types';
import { apiClient } from '../../api';
import { getAuthCookieHeader } from './auth-cookies';

export const getSession = async (): Promise<Session> => {
  const cookieHeader = await getAuthCookieHeader();

  if (!cookieHeader) {
    return { status: 'unauthenticated' };
  }

  try {
    await apiClient.get('/convert/formats', {
      headers: {
        Cookie: cookieHeader,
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
