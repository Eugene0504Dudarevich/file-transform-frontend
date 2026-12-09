import Link from 'next/link';
import { AuthHeader } from '@/widgets/auth-header';
import {
  getVerificationErrorMessage,
  RegisterVerificationForm,
} from '@/features/register-user';
import { ResendCodeCountdown } from '@/shared/auth';

type RegisterVerificationViewProps = {
  email: string;
  error?: string;
  sentAt: string;
};

export const RegisterVerificationView = ({
  email,
  error,
  sentAt,
}: RegisterVerificationViewProps) => {
  const errorMessage = getVerificationErrorMessage(error);

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-app-background px-4 py-2 sm:px-6 sm:py-3">
      <div className="w-full max-w-140">
        <AuthHeader title="Your files, in one place." />
        <section className="mx-auto flex w-full max-w-140 justify-center px-6 py-6 sm:py-8">
          <div className="w-full max-w-127 rounded-2xl bg-white p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-2">
              <h1 className="text-3xl font-semibold tracking-tight text-brand-navy">
                Verify your email
              </h1>
              <p className="text-sm leading-6 text-muted">
                Enter the 6-digit code sent to your email to activate your
                account.
              </p>
            </div>
            <p className="text-sm font-medium text-brand-navy">{email}</p>
            {errorMessage && (
              <div
                role="alert"
                className="mb-6 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {errorMessage}
              </div>
            )}
            <RegisterVerificationForm email={email} sentAt={sentAt} />
            <div className="mt-5 flex flex-col gap-4">
              <ResendCodeCountdown sentAt={sentAt} />
              <p className="text-sm leading-6 text-muted">
                The code expires after 10 minutes.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/register"
                className="text-sm font-medium text-brand-primary transition-colors hover:text-brand-navy"
              >
                Back to registration
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
