import type { ReactNode } from 'react';

export const metadata = {
  title: {
    default: 'File Transform',
    template: '%s | File Transform',
  },
  description: 'Transform and manage your files in one place.',
};

type GuestLayoutProps = {
  children: ReactNode;
};

const GuestLayout = ({ children }: GuestLayoutProps) => children;

export default GuestLayout;
