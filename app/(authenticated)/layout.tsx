import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/shared/auth';
import { AppShell } from '@/widgets/app-shell';

type AuthenticatedLayoutProps = {
  children: ReactNode;
};

const AuthenticatedLayout = async ({ children }: AuthenticatedLayoutProps) => {
  const session = await getSession();

  if (session.status === 'unauthenticated') {
    redirect('/');
  }

  if (session.status === 'unavailable') {
    throw new Error('Unable to verify the authentication session.');
  }

  return <AppShell>{children}</AppShell>;
};

export default AuthenticatedLayout;
