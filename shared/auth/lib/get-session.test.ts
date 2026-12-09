import { describe, expect, it } from '@jest/globals';
import axios, { AxiosError } from 'axios';
import { apiClient } from '../../api/api-client';
import { getAuthCookieHeader } from './auth-cookies';
import { getSession } from './get-session';

jest.mock('server-only', () => ({}));

jest.mock('../../api/api-client', () => ({
  apiClient: {
    get: jest.fn(),
  },
}));

jest.mock('./auth-cookies', () => ({
  getAuthCookieHeader: jest.fn(),
}));

const COOKIE_HEADER = 'access_token=valid; refresh_token=valid';

describe('getSession', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    jest.mocked(getAuthCookieHeader).mockResolvedValue(COOKIE_HEADER);
    jest.mocked(apiClient.get).mockResolvedValue({ status: 200 });
  });

  it('should return unauthenticated when no authentication cookies exist', async () => {
    jest.mocked(getAuthCookieHeader).mockResolvedValue('');

    const session = await getSession();

    expect(session).toEqual({ status: 'unauthenticated' });
    expect(apiClient.get).not.toHaveBeenCalled();
  });

  it('should return authenticated when the backend accepts the access token', async () => {
    const session = await getSession();

    expect(session).toEqual({ status: 'authenticated' });
    expect(apiClient.get).toHaveBeenCalledWith('/convert/formats', {
      headers: {
        Cookie: COOKIE_HEADER,
      },
    });
  });

  it('should return unauthenticated when the backend responds with 401', async () => {
    const unauthorizedError = Object.assign(new AxiosError('Unauthorized'), {
      response: {
        status: 401,
      },
    });

    jest.mocked(apiClient.get).mockRejectedValue(unauthorizedError);

    const session = await getSession();

    expect(axios.isAxiosError(unauthorizedError)).toBe(true);
    expect(session).toEqual({ status: 'unauthenticated' });
  });

  it('should return unavailable when the backend responds with a server error', async () => {
    const serverError = Object.assign(new AxiosError('Internal Server Error'), {
      response: { status: 500 },
    });

    jest.mocked(apiClient.get).mockRejectedValue(serverError);

    const session = await getSession();

    expect(session).toEqual({ status: 'unavailable' });
  });

  it('should return unavailable when the backend cannot be reached', async () => {
    jest
      .mocked(apiClient.get)
      .mockRejectedValue(new AxiosError('Network Error'));

    const session = await getSession();

    expect(session).toEqual({ status: 'unavailable' });
  });
});
