import { loginAction } from '../lib';
import { CredentialsForm } from '@/shared/auth';

export const LoginForm = () => (
  <CredentialsForm
    action={loginAction}
    submitLabel="Sign in"
    passwordAutoComplete="current-password"
    passwordLabelAction={
      <a
        href="/forgot-password"
        className="text-sm font-medium text-brand-primary transition-colors hover:text-brand-navy"
      >
        Forgot password?
      </a>
    }
  />
);
