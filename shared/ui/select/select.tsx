import { type ComponentPropsWithRef, useId } from 'react';
import { AppIcon } from '../app-icon';

export type SelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

type SelectProps = Omit<ComponentPropsWithRef<'select'>, 'children'> & {
  label: string;
  options: readonly SelectOption[];
  labelClassName?: string;
  error?: string;
  helpText?: string;
};

export const Select = ({
  className = '',
  error,
  helpText,
  id,
  label,
  labelClassName,
  options,
  ref,
  'aria-describedby': ariaDescribedby,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) => {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const hintId = `${selectId}-hint`;
  const errorId = `${selectId}-error`;

  const describedBy = [
    ariaDescribedby,
    helpText ? hintId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={selectId}
        className={`text-sm font-medium text-brand-navy ${labelClassName}`}
      >
        {label}
      </label>
      <div className="relative">
        <select
          {...props}
          ref={ref}
          id={selectId}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={describedBy || undefined}
          className={`
          block h-9 w-full appearance-none rounded-md
          border border-border bg-white
          py-0 pl-2 pr-8
          text-xs text-foreground
          outline-none transition-colors
          focus-visible:border-brand-primary
          focus-visible:ring-0
          disabled:cursor-not-allowed disabled:bg-gray-100
          ${error ? 'border-red-500' : ''}
          ${className}
        `}
        >
          {options.map(({ label: optionLabel, value, disabled }) => (
            <option key={value} value={value} disabled={disabled}>
              {optionLabel}
            </option>
          ))}
        </select>
        <AppIcon
          name="chevron-down"
          className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted"
        />
      </div>
      {helpText && (
        <p id={hintId} className="text-xs text-muted">
          {helpText}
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
