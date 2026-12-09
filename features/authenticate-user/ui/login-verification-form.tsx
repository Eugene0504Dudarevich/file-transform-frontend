import { verifyLoginAction } from '../lib';
import { VerificationForm } from '@/shared/auth';

type LoginVerificationFormProps = {
  attemptId: string;
  sentAt?: string;
};

export const LoginVerificationForm = ({
  attemptId,
  sentAt,
}: LoginVerificationFormProps) => (
  <VerificationForm
    action={verifyLoginAction}
    submitLabel="Verify login"
    otpName="otpCode"
    hiddenFields={[
      { name: 'attemptId', value: attemptId },
      { name: 'sentAt', value: sentAt ?? '' },
    ]}
  />
);
