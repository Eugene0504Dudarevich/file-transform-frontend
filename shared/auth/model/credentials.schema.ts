import { z } from 'zod';

export const credentialsSchema = z.object({
  email: z
    .email('Please enter a valid email address')
    .min(1, 'Email address is required.'),
  password: z
    .string()
    .min(1, 'Password is required.')
    .min(8, 'Password must be at least 8 characters.'),
});

export type Credentials = z.infer<typeof credentialsSchema>;
