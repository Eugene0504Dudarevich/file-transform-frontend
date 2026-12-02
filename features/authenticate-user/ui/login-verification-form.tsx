import { Button } from '@/shared/ui/button';
import { OtpInputs } from './otp-inputs';
import { verifyLoginAction } from '../lib';

type LoginVerificationFormProps = {
  attemptId: string;
  sentAt?: string;
};

export const LoginVerificationForm = ({
  attemptId,
  sentAt,
}: LoginVerificationFormProps) => (
  <form action={verifyLoginAction} className="flex flex-col gap-6">
    <input type="hidden" name="attemptId" value={attemptId} />
    <input type="hidden" name="sentAt" value={sentAt ?? ''} />
    <OtpInputs />
    <Button type="submit">Verify login</Button>
  </form>
);
