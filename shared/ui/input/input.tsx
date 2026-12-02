import { type ComponentPropsWithRef, type ReactNode, useId } from 'react';

type InputProps = ComponentPropsWithRef<'input'> & {
  label: string;
  labelClassName?: string;
  error?: string;
  helperText?: string;
  labelAction?: ReactNode;
};

export const Input = ({
  className = '',
  error,
  helperText,
  id,
  label,
  labelAction,
  labelClassName = '',
  ref,
  'aria-describedby': ariaDescribedby,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  const describedBy = [
    ariaDescribedby,
    helperText ? hintId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor={inputId}
          className={`text-sm font-medium text-brand-navy ${labelClassName}`}
        >
          {label}
        </label>
        {labelAction}
      </div>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy || undefined}
        className={`
          block w-full rounded-lg border border-border
          bg-white px-4 py-3 text-sm text-foreground shadow-none
          outline-none
          transition-colors
          focus-visible:border-brand-primary
          focus-visible:ring-0
          disabled:cursor-not-allowed disabled:bg-gray-100
          ${error ? 'border-red-500 focus-visible:ring-red-500/20' : ''}
          ${className}
        `}
        {...props}
      />
      {helperText && (
        <p id={hintId} className="text-xs text-muted">
          {helperText}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};
