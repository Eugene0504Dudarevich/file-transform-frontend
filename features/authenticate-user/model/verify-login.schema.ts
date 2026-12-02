import { z } from 'zod';

export const verifyLoginSchema = z.object({
  attemptId: z.string().min(1, 'Login attempt is required.'),
  otpCode: z
    .string()
    .regex(/^\d{6}$/, 'OTP code must contain exactly 6 digits.'),
});

export const resendLoginCodeSchema = z.object({
  attemptId: z.string().min(1, 'Login attempt is required.'),
});

export type VerifyLoginRequest = z.infer<typeof verifyLoginSchema>;

export type ResendLoginCodeRequest = z.infer<typeof resendLoginCodeSchema>;
