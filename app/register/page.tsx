import { RegisterView } from '@/views/register';

type RegisterPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

const RegisterPage = async ({ searchParams }: RegisterPageProps) => {
  const { error } = await searchParams;
  return <RegisterView error={error} />;
};

export default RegisterPage;
