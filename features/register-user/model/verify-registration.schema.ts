import { z } from 'zod';

export const verifyRegistrationSchema = z.object({
  email: z.email('Please enter a valid email address'),
  code: z.string().regex(/^\d{6}$/, 'OTP code must contain exactly 6 digits.'),
});

export type VerifyRegistrationRequest = z.infer<
  typeof verifyRegistrationSchema
>;
