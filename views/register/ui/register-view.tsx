import Link from 'next/link';
import { AuthHeader } from '@/widgets/auth-header';
import {
  getRegistrationErrorMessage,
  RegisterForm,
} from '@/features/register-user';

type RegisterViewProps = {
  error?: string;
};

export const RegisterView = ({ error }: RegisterViewProps) => {
  const errorMessage = getRegistrationErrorMessage(error);

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-app-background px-4 py-4 sm:px-6 sm:py-6">
      <div className="w-full max-w-140">
        <AuthHeader title="Create your workspace." />
        <section className="mx-auto mt-6.5 w-full max-w-118 rounded-2xl bg-white px-6 py-8 shadow-xl sm:px-10 sm:py-9">
          <div className="mb-8 flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-brand-navy">
              Create your account
            </h1>
            <p className="text-sm leading-6 text-muted">
              Get started with your secure file workspace.
            </p>
          </div>
          {errorMessage && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {errorMessage}
            </div>
          )}
          <RegisterForm />
          <div className="mt-8 border-t border-border pt-6">
            <p className="text-center text-sm text-muted">
              Already have an account?{' '}
              <Link
                href="/"
                className="font-semibold text-brand-primary transition-colors hover:text-brand-navy"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};
