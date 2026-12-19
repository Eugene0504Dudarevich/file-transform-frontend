import { type ReactNode } from 'react';

export type AppIconName =
  | 'chevron-down'
  | 'file-code'
  | 'files'
  | 'history'
  | 'image'
  | 'overview'
  | 'profile'
  | 'roles'
  | 'search'
  | 'settings'
  | 'shield'
  | 'upload'
  | 'users';

type DashboardIconsProps = {
  name: AppIconName;
  className?: string;
};

export const AppIcon = ({
  name,
  className = 'size-4',
}: DashboardIconsProps) => {
  const paths: Record<AppIconName, ReactNode> = {
    'chevron-down': <path d="m6 9 6 6 6-6" />,
    'file-code': (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="m10 13-2 2 2 2m4-4 2 2-2 2" />
      </>
    ),
    files: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5m4-1v5l3 2" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ),
    overview: (
      <>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
        <path d="M9 21v-7h6v7" />
      </>
    ),
    profile: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
      </>
    ),
    roles: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    settings: (
      <>
        <path d="M12.22 2h-.44a2 2 0 0 0-2 1.72l-.15 1.1a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2-.06l-.93-.54a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.93.54a2 2 0 0 1 1 1.73v.5a2 2 0 0 1-1 1.73l-.93.54a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.93-.54a2 2 0 0 1 2-.06l.43.25a2 2 0 0 1 1 1.73l.15 1.1a2 2 0 0 0 2 1.72h.44a2 2 0 0 0 2-1.72l.15-1.1a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 .06l.93.54a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.93-.54a2 2 0 0 1-1-1.73v-.5a2 2 0 0 1 1-1.73l.93-.54a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.93.54a2 2 0 0 1-2 .06l-.43-.25a2 2 0 0 1-1-1.73l-.15-1.1A2 2 0 0 0 12.22 2z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4m-5 5 5-5 5 5" />
        <path d="M4 16v4h16v-4" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
};
