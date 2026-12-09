import { describe, expect, it } from '@jest/globals';
import { redirect } from 'next/navigation';
import { clearAuthCookies } from '@/shared/auth';
import { logout } from '../api';
import { logoutAction } from './logout-action';

jest.mock('next/navigation', () => ({
  redirect: jest.fn(),
}));

jest.mock('@/shared/auth', () => ({
  clearAuthCookies: jest.fn(),
}));

jest.mock('../api', () => ({
  logout: jest.fn(),
}));

describe('logoutAction', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    jest.mocked(logout).mockResolvedValue({
      data: { success: true },
    } as Awaited<ReturnType<typeof logout>>);

    jest.mocked(clearAuthCookies).mockResolvedValue();
  });

  it('should call backend logout, clear authentication cookie and redirect', async () => {
    await logoutAction();

    expect(logout).toHaveBeenCalledTimes(1);
    expect(clearAuthCookies).toHaveBeenCalledTimes(1);
    expect(redirect).toHaveBeenCalledWith('/');
  });

  it('should clear authentication cookies and redirect when backend logout fails', async () => {
    jest.mocked(logout).mockRejectedValue(new Error('Backend unavailable'));

    await logoutAction();

    expect(clearAuthCookies).toHaveBeenCalledTimes(1);
    expect(redirect).toHaveBeenCalledWith('/');
  });

  it('should propagate cookie clearing errors', async () => {
    jest
      .mocked(clearAuthCookies)
      .mockRejectedValue(new Error('Unable to clear cookies'));

    await expect(logoutAction()).rejects.toThrow('Unable to clear cookies');
    expect(redirect).not.toHaveBeenCalled();
  });
});
