import type { FormHTMLAttributes } from 'react';
import { Button } from '../../ui/button';
import { OtpInputs } from './otp-inputs';

type VerificationFormProps = {
  action: NonNullable<FormHTMLAttributes<HTMLFormElement>['action']>;
  submitLabel: string;
  otpName: string;
  hiddenFields: Array<{
    name: string;
    value: string;
  }>;
};

export const VerificationForm = ({
  action,
  submitLabel,
  otpName,
  hiddenFields,
}: VerificationFormProps) => (
  <form action={action} className="flex flex-col gap-6">
    {hiddenFields.map(({ name, value }) => (
      <input key={name} type="hidden" name={name} value={value} />
    ))}
    <OtpInputs name={otpName} />
    <Button type="submit">{submitLabel}</Button>
  </form>
);
