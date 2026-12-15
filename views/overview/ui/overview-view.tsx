import Link from 'next/link';
import { OverviewMetricCard } from './overview-metric-card';
import { OverviewQuickActions } from './overview-quick-actions';
import { AppIcon } from '@/shared/ui/app-icon';

const metrics = [
  'Files processed',
  'Successful conversions',
  'Recent activity',
];

export const OverviewView = () => (
  <main className="mx-auto w-full max-w-7xl px-5 py-7 sm:px-8 sm:py-8">
    <div className="mb-6">
      <h1 className="text-2xl font-semibold tracking-tight text-brand-navy sm:text-3xl">
        Welcome back
      </h1>
      <p className="mt-1 text-xs leading-5 text-muted">
        Here is an overview of your workspace.
      </p>
    </div>
    <section
      aria-label="Workspace metrics"
      className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {metrics.map((metric) => (
        <OverviewMetricCard key={metric} title={metric} />
      ))}
    </section>
    <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
      <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-sm font-semibold text-brand-navy">
            Recent activity
          </h2>
          <p className="mt-1 text-[10px] text-muted">
            Latest actions across your workspace
          </p>
        </div>
        <div className="flex min-h-44 flex-col items-center justify-center rounded-lg  border border-dashed border-slate-200 px-5 py-8 text-center">
          <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#f1f4fb] text-slate-400">
            <AppIcon name="history" className="size-5" />
          </span>
          <p className="text-xs font-medium text-brand-navy">
            No activity to display
          </p>
          <p className="mt-1 max-w-sm text-[10px] leading-5 text-muted">
            Conversion history is not available yet. Your recent conversations
            will appear here when history support is added.
          </p>
        </div>
      </section>
      <div className="flex flex-col gap-5">
        <OverviewQuickActions />
        <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
              <AppIcon name="shield" className="size-4" />
            </span>
            <h2 className="text-sm font-semibold text-brand-navy">
              Account security
            </h2>
          </div>
          <p className="mt-3 text-[10px] leding-5 text-muted">
            Your session is protected by HttpOnly authentication cookies.
          </p>
          <Link
            href="/profile"
            className="mt-3 inline-flex gap-1 text-[10px] font-medium text-brand-primary hover:underline"
          >
            Manage profile settings
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </div>
  </main>
);
