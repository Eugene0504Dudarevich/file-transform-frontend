'use server';

import { redirect } from 'next/navigation';
import { isAxiosError } from 'axios';
import { login } from '../api';
import { applyAuthCookies } from './apply-auth-cookies';
import { type LoginFormValues, loginSchema } from '../model/login.schema';

export const loginAction = async (formData: FormData): Promise<void> => {
  const credentials = validateLoginForm(formData);

  const response = await login(credentials).catch((error: unknown) => {
    redirect(`/?error=${getLoginErrorCode(error)}`);
  });

  const sentAt = Date.now();

  if (response.data.requiresConfirmation && response.data.attemptId) {
    redirect(
      `/login/verify?attemptId=${encodeURIComponent(response.data.attemptId)}&sentAt=${sentAt}`,
    );
  }

  await applyAuthCookies(response.headers['set-cookie']).catch(() => {
    redirect(`/?error=login-failed`);
  });

  redirect(`/dashboard`);
};

const validateLoginForm = (formData: FormData): LoginFormValues => {
  const result = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (result.success) {
    return result.data;
  }

  redirect('/?error=invalid-input');
};

const getLoginErrorCode = (error: unknown): string => {
  if (!isAxiosError(error)) return 'login-failed';

  if (error.response?.status === 401) {
    return 'auth-failed';
  }

  return error.response ? 'login-failed' : 'service-unavailable';
};
