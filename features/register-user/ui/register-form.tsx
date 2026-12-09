import { CredentialsForm } from '@/shared/auth';
import { registerAction } from '../lib/register-actions';

export const RegisterForm = () => (
  <CredentialsForm
    showConfirmPassword
    action={registerAction}
    submitLabel="Create account"
    passwordAutoComplete="new-password"
  />
);
