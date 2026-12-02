import { redirect } from 'next/navigation';
import { LoginVerificationView } from '@/views/login-verification';

type LoginVerificationPageProps = {
  searchParams: Promise<{
    attemptId?: string;
    error?: string;
    notice?: string;
    resendAvailable?: string;
    sentAt?: string;
  }>;
};

const LoginVerificationPage = async ({
  searchParams,
}: LoginVerificationPageProps) => {
  const { attemptId, error, notice, resendAvailable, sentAt } =
    await searchParams;

  if (!attemptId) {
    redirect('/');
  }

  return (
    <LoginVerificationView
      attemptId={attemptId}
      error={error}
      notice={notice}
      resendAvailable={resendAvailable === '1'}
      sentAt={sentAt}
    />
  );
};

export default LoginVerificationPage;
