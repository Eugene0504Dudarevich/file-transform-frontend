import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/shared/auth';

type DashboardLayoutProps = {
  children: ReactNode;
};

const DashboardLayout = async ({ children }: DashboardLayoutProps) => {
  const session = await getSession();

  if (session.status === 'unauthenticated') {
    redirect('/');
  }

  if (session.status === 'unavailable') {
    throw new Error('Unable to verify the authentication session.');
  }

  return children;
};

export default DashboardLayout;
