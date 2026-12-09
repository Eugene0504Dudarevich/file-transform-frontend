import { describe, expect, it } from '@jest/globals';
import axios, {
  type AxiosAdapter,
  AxiosError,
  AxiosHeaders,
  type AxiosResponse,
} from 'axios';
import {
  applyAuthCookies,
  clearAuthCookies,
  getAuthCookieHeader,
  updateAuthCookieHeader,
} from '../auth';
import { createApiClient } from './api-client';
import { createAuthenticatedApiClient } from './create-authenticated-api-client';

jest.mock('server-only', () => ({}));

jest.mock('../auth/lib/auth-cookies', () => ({
  applyAuthCookies: jest.fn(),
  clearAuthCookies: jest.fn(),
  getAuthCookieHeader: jest.fn(),
  updateAuthCookieHeader: jest.fn(),
}));

jest.mock('./api-client', () => ({
  createApiClient: jest.fn(),
}));

const INITIAL_COOKIE = 'access_token=expired; refresh_token=refresh-old';
const REFRESHED_COOKIE = 'access_token=fresh; refresh_token=refresh-new';

const mockAdapter = jest.fn<
  ReturnType<AxiosAdapter>,
  Parameters<AxiosAdapter>
>();

const createResponse = (
  config: Parameters<AxiosAdapter>[0],
  status: number,
  data: unknown = {},
  headers = new AxiosHeaders(),
): AxiosResponse => ({
  config,
  data,
  headers,
  status,
  statusText: status === 200 ? 'OK' : 'Unauthorized',
});

const createUnauthorizedError = (
  config: Parameters<AxiosAdapter>[0],
): AxiosError => {
  const response = createResponse(config, 401);

  return new AxiosError(
    'Unauthorized',
    'ERROR_BAD_REQUEST',
    config,
    undefined,
    response,
  );
};

describe('createAuthenticatedApiClient', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAdapter.mockReset();
    jest.mocked(getAuthCookieHeader).mockResolvedValue(INITIAL_COOKIE);
    jest.mocked(applyAuthCookies).mockResolvedValue();
    jest.mocked(updateAuthCookieHeader).mockReturnValue(REFRESHED_COOKIE);
    jest.mocked(clearAuthCookies).mockResolvedValue();

    jest
      .mocked(createApiClient)
      .mockImplementation(() => axios.create({ adapter: mockAdapter }));
  });

  it('should forward authentication cookie with requests', async () => {
    mockAdapter.mockImplementation(async (config) =>
      createResponse(config, 200),
    );

    const client = await createAuthenticatedApiClient();
    await client.get('/protected-resource');

    expect(mockAdapter).toHaveBeenCalledTimes(1);

    const requestConfig = mockAdapter.mock.calls[0][0];

    expect(requestConfig.headers.get('Cookie')).toBe(INITIAL_COOKIE);
  });

  it('should refresh tokens and retry a failed request', async () => {
    let protectedRequestCount = 0;
    mockAdapter.mockImplementation(async (config) => {
      if (config.url === '/auth/refresh') {
        return createResponse(
          config,
          200,
          { success: true },
          AxiosHeaders.from({
            'set-cookie': [
              'access_token=fresh; Path=/',
              'refresh_token=refresh-new; Path=/auth',
            ],
          }),
        );
      }

      protectedRequestCount += 1;

      if (protectedRequestCount === 1) {
        throw createUnauthorizedError(config);
      }

      return createResponse(config, 200, { success: true });
    });

    const client = await createAuthenticatedApiClient();
    const response = await client.get('/protected-resource');

    expect(response.status).toBe(200);
    expect(protectedRequestCount).toBe(2);
    expect(
      mockAdapter.mock.calls.filter(
        ([config]) => config.url === '/auth/refresh',
      ),
    ).toHaveLength(1);
    expect(applyAuthCookies).toHaveBeenCalledTimes(1);
    expect(updateAuthCookieHeader).toHaveBeenCalledWith(
      INITIAL_COOKIE,
      expect.anything(),
    );

    const retriedRequest = mockAdapter.mock.calls[2][0];

    expect(retriedRequest.headers.get('Cookie')).toBe(REFRESHED_COOKIE);
  });

  it('should not retry the same request more than once', async () => {
    mockAdapter.mockImplementation(async (config) => {
      if (config.url === '/auth/refresh') {
        return createResponse(
          config,
          200,
          {},
          AxiosHeaders.from({
            'set-cookie': ['access_token=fresh; Path=/'],
          }),
        );
      }

      throw createUnauthorizedError(config);
    });

    const client = await createAuthenticatedApiClient();

    await expect(client.get('/protected-resource')).rejects.toMatchObject({
      response: { status: 401 },
    });

    const refreshRequests = mockAdapter.mock.calls.filter(
      ([config]) => config.url === '/auth/refresh',
    );

    expect(refreshRequests).toHaveLength(1);
    expect(clearAuthCookies).not.toHaveBeenCalled();
  });

  it('should share one refresh request between concurrent failed requests', async () => {
    mockAdapter.mockImplementation(async (config) => {
      if (config.url === '/auth/refresh') {
        return createResponse(
          config,
          200,
          {},
          AxiosHeaders.from({
            'set-cookie': ['access_token=fresh; Path=/'],
          }),
        );
      }

      const cookie = config.headers.get('Cookie');

      if (cookie === INITIAL_COOKIE) {
        throw createUnauthorizedError(config);
      }

      return createResponse(config, 200);
    });

    const client = await createAuthenticatedApiClient();
    const [firstResponse, secondResponse] = await Promise.all([
      client.get('/resource/one'),
      client.get('/resource/two'),
    ]);

    expect(firstResponse.status).toBe(200);
    expect(secondResponse.status).toBe(200);

    const refreshRequests = mockAdapter.mock.calls.filter(
      ([config]) => config.url === '/auth/refresh',
    );

    expect(refreshRequests).toHaveLength(1);
  });

  it('should retry a delayed 401 response using already-refreshed cookies', async () => {
    let rejectDelayedRequest: (() => void) | undefined;
    let resolveDelayedRequestStarted: (() => void) | undefined;

    const delayedRequestStarted = new Promise<void>((resolve) => {
      resolveDelayedRequestStarted = resolve;
    });

    mockAdapter.mockImplementation(async (config) => {
      if (config.url === '/auth/refresh') {
        return createResponse(
          config,
          200,
          {},
          AxiosHeaders.from({
            'set-cookie': [
              'access_token=fresh; Path=/',
              'refresh_token=refresh-new; Path=/auth',
            ],
          }),
        );
      }

      if (config.url === '/delayed-resource') {
        if (config.headers.get('Cookie') === INITIAL_COOKIE) {
          resolveDelayedRequestStarted?.();

          return new Promise<AxiosResponse>((_, reject) => {
            rejectDelayedRequest = () =>
              reject(createUnauthorizedError(config));
          });
        }

        return createResponse(config, 200);
      }

      if (config.url === '/first-resource') {
        if (config.headers.get('Cookie') === INITIAL_COOKIE) {
          throw createUnauthorizedError(config);
        }

        return createResponse(config, 200);
      }

      throw new Error(`Unexpected request: ${config.url}`);
    });

    const client = await createAuthenticatedApiClient();
    const delayedRequest = client.get('/delayed-resource');

    await delayedRequestStarted;
    await client.get('/first-resource');

    rejectDelayedRequest?.();

    const delayedResponse = await delayedRequest;

    expect(delayedResponse.status).toBe(200);

    const refreshRequests = mockAdapter.mock.calls.filter(
      ([config]) => config.url === '/auth/refresh',
    );

    expect(refreshRequests).toHaveLength(1);

    const delayedRetries = mockAdapter.mock.calls.filter(
      ([config]) => config.url === '/delayed-resource',
    );

    expect(delayedRetries).toHaveLength(2);
    expect(delayedRetries[1][0].headers.get('Cookie')).toBe(REFRESHED_COOKIE);
  });

  it('should clear authentication cookie when refresh returns 401', async () => {
    mockAdapter.mockImplementation(async (config) => {
      if (config.url === '/auth/refresh') {
        throw createUnauthorizedError(config);
      }

      throw createUnauthorizedError(config);
    });

    const client = await createAuthenticatedApiClient();

    await expect(client.get('/protected-resource')).rejects.toMatchObject({
      response: { status: 401 },
    });
    expect(clearAuthCookies).toHaveBeenCalledTimes(1);
  });

  it('should not clear authentication cookies when refresh fails with a server error', async () => {
    mockAdapter.mockImplementation(async (config) => {
      if (config.url === '/auth/refresh') {
        const response = createResponse(config, 500);

        throw new AxiosError(
          'Internal Server Error',
          'ERROR_BAD_RESPONSE',
          config,
          undefined,
          response,
        );
      }

      throw createUnauthorizedError(config);
    });

    const client = await createAuthenticatedApiClient();

    await expect(client.get('/protected-resource')).rejects.toMatchObject({
      response: { status: 500 },
    });

    expect(clearAuthCookies).not.toHaveBeenCalled();
  });
});
