'use server';

import { redirect } from 'next/navigation';
import { isAxiosError } from 'axios';
import { registerSchema } from '../model/register.schema';
import { verifyRegistrationSchema } from '../model';
import { register, verifyRegistration } from '../api';

export const registerAction = async (formData: FormData): Promise<void> => {
  const result = registerSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  });

  if (!result.success) {
    redirect('/register?error=invalid-input');
  }

  const response = await register({
    email: result.data.email,
    password: result.data.password,
  }).catch((error: unknown) => {
    redirect(`/register?error=${getRegistrationErrorCode(error)}`);
  });

  if (response.data.requiresConfirmation) {
    const sentAt = Date.now();

    redirect(
      `/register/verify?email=${encodeURIComponent(result.data.email)}&sentAt=${sentAt}`,
    );
  }

  redirect('/?notice=registration-complete');
};

const getRegistrationErrorCode = (error: unknown): string => {
  if (!isAxiosError(error)) return 'registration-failed';

  if (!error.response) return 'service-unavailable';

  if (error.response.status === 409) return 'email-already-registered';

  return 'registration-failed';
};

export const verifyRegistrationAction = async (
  formData: FormData,
): Promise<void> => {
  const email = String(formData.get('email') ?? '');
  const sentAt = String(formData.get('sentAt') ?? '');
  const result = verifyRegistrationSchema.safeParse({
    email,
    code: formData.getAll('otpCode').join(''),
  });

  if (!result.success) {
    redirect(getRegistrationVerificationUrl(email, sentAt, 'invalid-input'));
  }

  await verifyRegistration(result.data).catch((error: unknown) => {
    redirect(
      getRegistrationVerificationUrl(
        result.data.email,
        sentAt,
        getRegistrationVerificationErrorCode(error),
      ),
    );
  });

  redirect('/?notice=registration-verified');
};

const getRegistrationVerificationUrl = (
  email: string,
  sentAt: string,
  error: string,
): string => {
  const params = new URLSearchParams({ email, sentAt, error });

  return `/register/verify?${params.toString()}`;
};

const getRegistrationVerificationErrorCode = (error: unknown): string => {
  if (!isAxiosError(error)) return 'verification-failed';

  if (!error.response) return 'service-unavailable';

  switch (error.response.status) {
    case 400:
      return 'invalid-code';
    case 404:
      return 'user-not-found';
    case 409:
      return 'already-verified';
    default:
      return 'verification-failed';
  }
};
