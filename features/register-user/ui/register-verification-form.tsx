import { VerificationForm } from '@/shared/auth';
import { verifyRegistrationAction } from '../lib';

type RegisterVerificationViewProps = {
  email: string;
  sentAt: string;
};

export const RegisterVerificationForm = ({
  email,
  sentAt,
}: RegisterVerificationViewProps) => (
  <VerificationForm
    action={verifyRegistrationAction}
    submitLabel="Verify registration"
    otpName="otpCode"
    hiddenFields={[
      { name: 'email', value: email },
      { name: 'sentAt', value: sentAt },
    ]}
  />
);
