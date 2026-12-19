'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AppIcon, type AppIconName } from '@/shared/ui/app-icon';
import { usePathname } from 'next/navigation';

type NavigationLink = {
  label: string;
  href: string;
  icon: AppIconName;
};

type NavigationGroup = {
  label: string;
  icon: AppIconName;
  submenuItems: NavigationLink[];
};

type WorkspaceNavigationItem = NavigationLink | NavigationGroup;

const workspaceLinks: WorkspaceNavigationItem[] = [
  {
    label: 'Overview',
    href: '/overview',
    icon: 'overview',
  },
  {
    label: 'Files',
    icon: 'files',
    submenuItems: [
      {
        label: 'Structured data',
        href: '/files/structured-data',
        icon: 'file-code',
      },
      {
        label: 'Image conversion',
        href: '/files/images',
        icon: 'image',
      },
    ],
  },
  {
    label: 'My profile',
    href: '/profile',
    icon: 'profile',
  },
] as const;

const administrationLinks: NavigationLink[] = [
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

const isRouteActive = (pathName: string, href: string) =>
  pathName === href || pathName.startsWith(`${href}/`);

const isNavigationGroup = (
  item: WorkspaceNavigationItem,
): item is NavigationGroup => 'submenuItems' in item;

type NavigationItemProps = {
  active: boolean;
  item: NavigationLink;
};

const NavigationItem = ({ active, item }: NavigationItemProps) => (
  <Link
    href={item.href}
    aria-current={active ? 'page' : undefined}
    className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
      active
        ? 'bg-[#edf2ff] text-brand-primary'
        : 'text-slate-600 hover:bg-slate-50 hover:text-brand-navy'
    }`}
  >
    <AppIcon name={item.icon} className="size-4 shrink-0" />
    <span className="whitespace-nowrap">{item.label}</span>
  </Link>
);

export const AppSidebar = () => {
  const pathName = usePathname();

  const [isFilesExpanded, setIsFilesExpanded] = useState(false);

  return (
    <aside className="flex w-full shrink-0 flex-col border-t-0 border-b border-border bg-white lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:border-r lg:border-b-0">
      <div className="flex h-16 shrink-0 items-center gap-3 px-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-brand-primary" />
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
          {workspaceLinks.map((item) => {
            if (isNavigationGroup(item)) {
              const isGroupActive = item.submenuItems.some((submenuItem) =>
                isRouteActive(pathName, submenuItem.href),
              );

              return (
                <div
                  key={item.label}
                  className="flex shrink-0 flex-row items-center gap-1 lg:flex-col lg:items-stretch"
                >
                  <button
                    type="button"
                    aria-expanded={isFilesExpanded}
                    aria-controls="files-navigation"
                    onClick={() => setIsFilesExpanded((expanded) => !expanded)}
                    className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      isGroupActive
                        ? 'bg-[#edf2ff] text-brand-primary'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-brand-navy'
                    }`}
                  >
                    <AppIcon name={item.icon} className="size-4 shrink-0" />
                    <span className="whitespace-nowrap">{item.label}</span>
                    <AppIcon
                      name="chevron-down"
                      className={`size-3.5 shrink-0 transition-transform ${isFilesExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isFilesExpanded && (
                    <div
                      id="files-navigation"
                      className="flex flex-row gap-1 lg:ml-3 lg:flex-col lg:border-l lg:border-slate-200 lg:pl-3"
                    >
                      {item.submenuItems.map((submenuItem) => (
                        <NavigationItem
                          key={submenuItem.href}
                          item={submenuItem}
                          active={isRouteActive(pathName, submenuItem.href)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavigationItem
                key={item.href}
                item={item}
                active={isRouteActive(pathName, item.href)}
              />
            );
          })}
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
};
