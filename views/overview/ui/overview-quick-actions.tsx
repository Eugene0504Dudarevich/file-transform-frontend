import Link from 'next/link';
import { AppIcon } from '@/shared/ui/app-icon';

const quickActions = [
  {
    label: 'Upload a file',
    href: '/files',
    icon: 'upload',
  },
  {
    label: 'View conversions',
    href: '/files',
    icon: 'history',
  },
  {
    label: 'Manage profile',
    href: '/profile',
    icon: 'profile',
  },
] as const;

export const OverviewQuickActions = () => (
  <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
    <div className="mb-4">
      <h2 className="text-sm font-semibold text-brand-navy">Quick actions</h2>
      <p className="mt-1 text-[10px] text-muted">
        Common tasks, one click away
      </p>
    </div>
    <div className="flex flex-col gap-2">
      {quickActions.map(({ label, href, icon }) => (
        <Link
          key={label}
          href={href}
          className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-[#f3f6ff] hover:text-brand-navy"
        >
          <span className="flex size-7 items-center justify-center rounded-md bg-[#edf2ff] text-brand-primary">
            <AppIcon name={icon} className="size-3.5" />
          </span>
          {label}
        </Link>
      ))}
    </div>
  </section>
);
