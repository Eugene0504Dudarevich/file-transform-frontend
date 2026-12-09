import { redirect } from 'next/navigation';
import { RegisterVerificationView } from '@/views/register-verification';

type RegisterVerificationPageProps = {
  searchParams: Promise<{
    email?: string;
    error?: string;
    sentAt?: string;
  }>;
};

const RegisterVerificationPage = async ({
  searchParams,
}: RegisterVerificationPageProps) => {
  const { email, error, sentAt } = await searchParams;

  if (!email || !sentAt) {
    redirect('/register');
  }

  return (
    <RegisterVerificationView email={email} error={error} sentAt={sentAt} />
  );
};

export default RegisterVerificationPage;
