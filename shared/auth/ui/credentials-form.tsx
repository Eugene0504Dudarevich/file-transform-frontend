import type { FormHTMLAttributes, ReactNode } from 'react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';

type CredentialsFormProps = {
  action: NonNullable<FormHTMLAttributes<HTMLFormElement>['action']>;
  submitLabel: string;
  passwordAutoComplete?: string;
  passwordLabelAction?: ReactNode;
  showConfirmPassword?: boolean;
};

export const CredentialsForm = ({
  action,
  submitLabel,
  passwordAutoComplete = 'new-password',
  passwordLabelAction,
  showConfirmPassword = false,
}: CredentialsFormProps) => (
  <form action={action} className="flex flex-col gap-5">
    <Input
      required
      label="Email address"
      name="email"
      type="email"
      placeholder="you@example.com"
      autoComplete="email"
    />
    <Input
      required
      id="login-password"
      label="Password"
      labelAction={passwordLabelAction}
      name="password"
      type="password"
      minLength={8}
      placeholder="Enter your password"
      autoComplete={passwordAutoComplete}
    />
    {showConfirmPassword && (
      <Input
        required
        label="Confirm password"
        name="confirmPassword"
        type="password"
        minLength={8}
        placeholder="Repeat your password"
      />
    )}
    <Button type="submit">{submitLabel}</Button>
  </form>
);
