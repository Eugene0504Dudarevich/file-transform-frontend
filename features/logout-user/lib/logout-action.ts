import { redirect } from 'next/navigation';
import { logout } from '../api';
import { clearAuthCookies } from '@/shared/auth';

export const logoutAction = async (): Promise<void> => {
  try {
    await logout();
  } catch {}

  await clearAuthCookies();

  redirect('/');
};
