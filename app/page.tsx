import { LoginView } from '@/views/login';

const Home = ({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    emailError?: string;
    passwordError?: string;
  }>;
}) => <LoginView searchParams={searchParams} />;

export default Home;
