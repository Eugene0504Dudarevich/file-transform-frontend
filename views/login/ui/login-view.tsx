import { getLoginErrorMessage, LoginForm } from '@/features/authenticate-user';
import { AuthHeader } from '@/widgets/auth-header';

type LoginViewProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export const LoginView = async ({ searchParams }: LoginViewProps) => {
  const { error } = await searchParams;
  const authenticationError = getLoginErrorMessage(error);

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-app-background px-4 py-4 sm:px-6 sm:py-6">
      <div className="w-full max-w-140">
        <AuthHeader title="Your files, in one place." />
        <section className="mx-auto mt-6.5 w-full max-w-118 rounded-2xl bg-white px-6 py-8 shadow-xl sm:px-10 sm:py-9">
          <div className="mb-8 flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-brand-navy">
              Welcome back
            </h1>
            <p className="text-sm leading-6 text-muted">
              Sign in to continue to your workspace.
            </p>
          </div>
          {authenticationError && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {authenticationError}
            </div>
          )}
          <LoginForm />
          <div className="mt-8 border-t border-border pt-6">
            <p className="text-center text-sm text-muted">
              New to File Transform?{' '}
              <a
                href="/register"
                className="font-semibold text-brand-primary transition-colors hover:text-brand-navy"
              >
                Create an account
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};
