import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export const Button = ({
  children,
  type = 'button',
  disabled = false,
  className = '',
  ...props
}: ButtonProps) => (
  <button
    type={type}
    disabled={disabled}
    className={`flex w-full items-center justify-center rounded-lg bg-brand-primary px-4 py-3 text-sm font-semibold text-white transition-colors cursor-pointer hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:opacity-50 ${className}`}
    {...props}
  >
    {children}
  </button>
);
