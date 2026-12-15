import Link from 'next/link';
import { AppIcon, type AppIconName } from '@/shared/ui/app-icon';

type DashboardNavigationLink = {
  label: string;
  href: string;
  icon: AppIconName;
  active?: boolean;
};

const workspaceLinks: DashboardNavigationLink[] = [
  {
    label: 'Overview',
    href: '/overview',
    icon: 'overview',
    active: true,
  },
  {
    label: 'Files',
    href: '/files',
    icon: 'files',
  },
  {
    label: 'My profile',
    href: '/profile',
    icon: 'profile',
  },
] as const;

const administrationLinks: DashboardNavigationLink[] = [
  {
    label: 'Users',
    href: '/users',
    icon: 'users',
  },
  {
    label: 'Roles & permissions',
    href: '/roles',
    icon: 'roles',
  },
  {
    label: 'Conversion settings',
    href: '/settings/conversion',
    icon: 'settings',
  },
] as const;

export const AppSidebar = () => (
  <aside className="flex w-full shrink-0 flex-col border-t-0 border-b border-border bg-white lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:border-r lg:border-b-0">
    <div className="flex h-16 shrink-0 items-center gap-3 px-6">
      <div className="flex size-8 items-center justify-center rounded-lg bg-brand-primary">
        <span className="size-3 rounded-sm bg-white" />
      </div>
      <span className="text-sm font-semibold tracking-tight text-brand-navy">
        File Transform
      </span>
    </div>
    <nav
      aria-label="Main navigation"
      className="flex min-w-0 flex-1 flex-row gap-2 overflow-x-auto px-3 pb-3 lg:flex-col lg:gap-7 lg:overflow-y-auto lg:py-5"
    >
      <div className="flex shrink-0 flex-row gap-1 lg:flex-col">
        <p className="hidden px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 lg:block">
          Workspace
        </p>
        {workspaceLinks.map(({ label, href, icon, active }) => (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
              active
                ? 'bg-[#edf2ff] text-brand-primary'
                : 'text-slate-600 hover:bg-slate-50 hover:text-brand-navy'
            }`}
          >
            <AppIcon name={icon} className="size-4 shrink-0" />
            <span className="whitespace-nowrap">{label}</span>
          </Link>
        ))}
      </div>
      <div className="hidden shrink-0 lg:block">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Administration
        </p>
        <div className="flex flex-col gap-1">
          {administrationLinks.map(({ label, href, icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-brand-navy"
            >
              <AppIcon name={icon} className="size-4 shrink-0" />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
    <div className="hidden shrink-0 border-t border-border p-4 lg:block">
      <Link
        href="/profile"
        className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-slate-50"
      >
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e8edff] text-xs font-semibold text-brand-primary">
          U
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-brand-navy">
            Your account
          </p>
          <p className="text-[10px] text-muted">Account settings</p>
        </div>
      </Link>
    </div>
  </aside>
);
