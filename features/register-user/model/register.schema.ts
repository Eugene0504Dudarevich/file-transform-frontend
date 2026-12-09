import { z } from 'zod';
import { credentialsSchema } from '@/shared/auth/model';

export const registerSchema = credentialsSchema
  .extend({
    confirmPassword: z.string().min(8),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Password do not match.',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
