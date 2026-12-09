import { describe, expect, it } from '@jest/globals';
import { redirect } from 'next/navigation';
import { register, verifyRegistration } from '../api';
import { registerAction, verifyRegistrationAction } from './register-actions';

jest.mock('next/navigation', () => ({
  redirect: jest.fn((url: string): never => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  }),
}));

jest.mock('../api', () => ({
  register: jest.fn(),
  verifyRegistration: jest.fn(),
}));

const mockedRegister = jest.mocked(register);
const mockedVerifyRegistration = jest.mocked(verifyRegistration);
const mockedRedirect = jest.mocked(redirect);

const createFormData = (values: Record<string, string>): FormData => {
  const formData = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    formData.append(key, value);
  });

  return formData;
};

const createVerificationFormData = (
  code: string,
  email = 'user@example.com',
): FormData => {
  const formData = new FormData();

  formData.append('email', email);
  formData.append('sentAt', '1234567890');

  for (const digit of code) {
    formData.append('otpCode', digit);
  }

  return formData;
};

const expectRedirect = async (
  action: (formData: FormData) => Promise<void>,
  formData: FormData,
  expectedUrl: string,
): Promise<void> => {
  await expect(action(formData)).rejects.toThrow(
    `NEXT_REDIRECT:${expectedUrl}`,
  );

  expect(mockedRedirect).toHaveBeenCalledWith(expectedUrl);
};

const createAxiosError = (status?: number): Error =>
  Object.assign(new Error('Request failed'), {
    isAxiosError: true,
    response: status ? { status } : undefined,
  });

describe('registerAction', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('redirect to email verification when confirmation is required', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(1234567890);

    mockedRegister.mockResolvedValue({
      data: { success: true, requiresConfirmation: true },
    } as never);

    await expectRedirect(
      registerAction,
      createFormData({
        email: 'user@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }),
      '/register/verify?email=user%40example.com&sentAt=1234567890',
    );

    expect(mockedRegister).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'password123',
    });
  });

  it('redirects to login when confirmation is disabled', async () => {
    mockedRegister.mockResolvedValue({
      data: { success: true, requiresConfirmation: false },
    } as never);

    await expectRedirect(
      registerAction,
      createFormData({
        email: 'user@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }),
      '/?notice=registration-complete',
    );
  });

  it('does not call API when credentials are invalid', async () => {
    await expectRedirect(
      registerAction,
      createFormData({
        email: 'invalid-email',
        password: 'password123',
        confirmPassword: 'password123',
      }),
      '/register?error=invalid-input',
    );

    expect(mockedRegister).not.toHaveBeenCalled();
  });

  it('redirects when the email is already registered', async () => {
    mockedRegister.mockRejectedValue(createAxiosError(409));

    await expectRedirect(
      registerAction,
      createFormData({
        email: 'user@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }),
      '/register?error=email-already-registered',
    );
  });

  it('redirect when the registration service is unavailable', async () => {
    mockedRegister.mockRejectedValue(createAxiosError());

    await expectRedirect(
      registerAction,
      createFormData({
        email: 'user@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }),
      '/register?error=service-unavailable',
    );
  });

  it('redirects with registration-failed when an unexpected error occurs', async () => {
    mockedRegister.mockRejectedValue(new Error('Unexpected error'));

    await expectRedirect(
      registerAction,
      createFormData({
        email: 'user@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }),
      '/register?error=registration-failed',
    );
  });

  it('redirects with registration-failed when registration returns an unexpected HTTP status', async () => {
    mockedRegister.mockRejectedValue(createAxiosError(500));

    await expectRedirect(
      registerAction,
      createFormData({
        email: 'user@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }),
      '/register?error=registration-failed',
    );
  });
});

describe('verifyRegistrationAction', () => {
  const email = 'user@example.com';
  const sentAt = '1234567890';

  const verificationUrl = (error: string, targetEmail = email) =>
    `/register/verify?email=${encodeURIComponent(targetEmail)}&sentAt=${sentAt}&error=${error}`;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('redirects to login after successful verification', async () => {
    mockedVerifyRegistration.mockResolvedValue({
      data: { success: true },
    } as never);

    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456'),
      '/?notice=registration-verified',
    );

    expect(mockedVerifyRegistration).toHaveBeenCalledWith({
      email,
      code: '123456',
    });
  });

  it('does not call the API when the verification code is invalid', async () => {
    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123'),
      verificationUrl('invalid-input'),
    );

    expect(mockedVerifyRegistration).not.toHaveBeenCalled();
  });

  it('redirects with invalid-input when the email is missing', async () => {
    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456', ''),
      verificationUrl('invalid-input', ''),
    );

    expect(mockedVerifyRegistration).not.toHaveBeenCalled();
  });

  it('preserves the email when the verification code is invalid', async () => {
    mockedVerifyRegistration.mockRejectedValue(createAxiosError(400));

    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456'),
      verificationUrl('invalid-code'),
    );
  });

  it('handles registration that cannot be found', async () => {
    mockedVerifyRegistration.mockRejectedValue(createAxiosError(404));

    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456'),
      verificationUrl('user-not-found'),
    );
  });

  it('handles an already verified account', async () => {
    mockedVerifyRegistration.mockRejectedValue(createAxiosError(409));

    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456'),
      verificationUrl('already-verified'),
    );
  });

  it('handles unavailable verification service', async () => {
    mockedVerifyRegistration.mockRejectedValue(createAxiosError());

    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456'),
      verificationUrl('service-unavailable'),
    );
  });

  it('redirects with verification-failed when an unexpected error occurs', async () => {
    mockedVerifyRegistration.mockRejectedValue(new Error('Unexpected error'));

    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456'),
      verificationUrl('verification-failed'),
    );
  });

  it('redirects with verification-failed when verification returns an unexpected HTTP status', async () => {
    mockedVerifyRegistration.mockRejectedValue(createAxiosError(500));

    await expectRedirect(
      verifyRegistrationAction,
      createVerificationFormData('123456'),
      verificationUrl('verification-failed'),
    );
  });
});
