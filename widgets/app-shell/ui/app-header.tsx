import Link from 'next/link';
import { AppIcon } from '@/shared/ui/app-icon';

export const AppHeader = () => (
  <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-t-0 border-b border-border bg-white px-5 sm:px-8">
    <div className="flex min-w-0 flex-1 items-center">
      <div className="flex w-full max-w-md items-center gap-3 text-slate-400">
        <AppIcon name="search" className="size-4 shrink-0" />
        <span className="truncate text-xs">Search anything...</span>
      </div>
    </div>
    <div className="ml-4 flex shrink-0 items-center gap-5">
      <Link
        href="/help"
        className="hidden text-xs text-muted transition-colors hover:text-brand-primary sm:inline"
      >
        Help
      </Link>
      <Link
        href="/profile"
        aria-label="Open account settings"
        className="flex size-8 items-center justify-center rounded-full bg-[#e8edff] text-[10px] font-semibold text-brand-primary transition-colors hover:bg-[#dce5ff]"
      >
        U
      </Link>
    </div>
  </header>
);
