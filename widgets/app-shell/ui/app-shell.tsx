import type { ReactNode } from 'react';
import { AppHeader } from './app-header';
import { AppSidebar } from './app-sidebar';

type DashboardShellProps = {
  children: ReactNode;
};

export const AppShell = ({ children }: DashboardShellProps) => (
  <div className="flex min-h-screen flex-col bg-app-background lg:flex-row">
    <AppSidebar />
    <div className="flex min-w-0 flex-1 flex-col">
      <AppHeader />
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  </div>
);
