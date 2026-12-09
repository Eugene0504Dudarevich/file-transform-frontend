import Link from 'next/link';
import {
  getVerificationErrorMessage,
  LoginVerificationForm,
  resendLoginCodeAction,
} from '@/features/authenticate-user';
import { AuthHeader } from '@/widgets/auth-header';
import { ResendCodeCountdown } from '@/shared/auth';

type LoginVerificationViewProps = {
  attemptId: string;
  error?: string;
  notice?: string;
  resendAvailable?: boolean;
  sentAt?: string;
};

export const LoginVerificationView = ({
  attemptId,
  error,
  notice,
  resendAvailable,
  sentAt,
}: LoginVerificationViewProps) => (
  <main className="flex flex-1 flex-col items-center justify-center bg-app-background px-4 py-2 sm:px-6 sm:py-3">
    <div className="w-full max-w-140">
      <AuthHeader title="Secure sign-in" />
      <section className="mx-auto flex w-full max-w-140 justify-center px-6 py-6 sm:py-8">
        <div className="w-full max-w-127 rounded-2xl bg-white p-6 sm:p-8">
          <div className="mb-6 flex flex-col gap-2">
            <h2 className="text-3xl font-semibold tracking-tight text-brand-navy">
              Verify your login
            </h2>
            <p className="text-sm leading-6 text-muted">
              Enter the one-time code sent to your email to finish signing in.
            </p>
            {error && (
              <div
                role="alert"
                className="mb-6 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {getVerificationErrorMessage(error)}
              </div>
            )}
            {notice === 'code-resent' && (
              <div
                role="status"
                className="mb-6 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
              >
                A new verification code has been sent to your email.
              </div>
            )}
            <LoginVerificationForm attemptId={attemptId} sentAt={sentAt} />
            <div className="mt-4 flex flex-col gap-4">
              {resendAvailable ? (
                <form action={resendLoginCodeAction}>
                  <input type="hidden" name="attemptId" value={attemptId} />
                  <p className="text-sm text-muted">
                    Did not receive a code?{' '}
                    <button
                      type="submit"
                      className="cursor-pointer font-medium text-brand-primary hover:text-brand-navy"
                    >
                      Resend code
                    </button>
                  </p>
                </form>
              ) : (
                <ResendCodeCountdown
                  attemptId={attemptId}
                  sentAt={sentAt ?? ''}
                />
              )}
              <p className="text-sm leading-6 text-muted">
                Use the same email address as you login.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/"
                className="text-sm font-medium text-brand-primary transition-colors hover:text-brand-navy"
              >
                Back to login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
);
