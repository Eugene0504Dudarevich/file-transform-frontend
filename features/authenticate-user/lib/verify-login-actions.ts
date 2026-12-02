'use server';

import { redirect } from 'next/navigation';
import { isAxiosError } from 'axios';
import { resendLoginCodeSchema, verifyLoginSchema } from '../model';
import { resendLoginCode, verifyLogin } from '../api';
import { applyAuthCookies } from './apply-auth-cookies';

export const verifyLoginAction = async (formData: FormData): Promise<void> => {
  const attemptId = formData.get('attemptId');
  const sentAt = formData.get('sentAt');

  if (typeof attemptId !== 'string' || !attemptId) {
    redirect('/?error=login-failed');
  }

  const validSentAt =
    typeof sentAt === 'string' &&
    Number.isSafeInteger(Number(sentAt)) &&
    Number(sentAt) > 0
      ? sentAt
      : undefined;

  const result = verifyLoginSchema.safeParse({
    attemptId,
    otpCode: formData.getAll('otpCode').join(''),
  });

  if (!result.success) {
    redirect(getVerificationUrl(attemptId, 'invalid-input', validSentAt));
  }

  const response = await verifyLogin(result.data).catch((error: unknown) => {
    redirect(
      getVerificationUrl(
        result.data.attemptId,
        getVerificationErrorCode(error),
        validSentAt,
      ),
    );
  });

  await applyAuthCookies(response.headers['set-cookie']).catch(() => {
    redirect(
      getVerificationUrl(
        result.data.attemptId,
        'verification-failed',
        validSentAt,
      ),
    );
  });

  redirect('/dashboard');
};

export const resendLoginCodeAction = async (
  formData: FormData,
): Promise<void> => {
  const result = resendLoginCodeSchema.safeParse({
    attemptId: formData.get('attemptId'),
  });

  if (!result.success) {
    redirect('/?error=login-failed');
  }

  const response = await resendLoginCode(result.data).catch(
    (error: unknown) => {
      redirect(
        getVerificationUrl(result.data.attemptId, getResendErrorCode(error)),
      );
    },
  );

  if (response.data.attemptId) {
    const sentAt = Date.now();

    redirect(
      `${getVerificationUrl(response.data.attemptId)}&sentAt=${sentAt}&notice=code-resent`,
    );
  }
};

const getVerificationUrl = (
  attemptId: string,
  error?: string,
  sentAt?: string,
): string => {
  const params = new URLSearchParams({ attemptId });

  if (error) {
    params.set('error', error);
  }

  if (sentAt) {
    params.set('sentAt', sentAt);
  }

  return `/login/verify?${params.toString()}`;
};

const getVerificationErrorCode = (error: unknown): string => {
  if (!isAxiosError(error)) return 'verification-failed';

  if (!error.response) return 'service-unavailable';

  switch (error.response.status) {
    case 400:
      return 'invalid-code';
    case 401:
      return 'auth-failed';
    case 404:
      return 'attempt-not-found';
    default:
      return 'verification-failed';
  }
};

const getResendErrorCode = (error: unknown): string => {
  if (!isAxiosError(error)) return 'resend-failed';

  if (!error.response) return 'service-unavailable';

  if (error.response.status === 401) return 'auth-failed';

  return 'resend-failed';
};
