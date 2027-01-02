import { useId, useState } from 'react';
import { FIELD_STATE_STYLES, getFieldMessageId } from '@/components/form/formField.utils';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';

interface PasswordFieldProps extends Omit<React.ComponentProps<'input'>, 'type'> {
  label: string;
  error?: string;
  autoComplete: 'current-password' | 'new-password';
}

export function PasswordField({ label, error, id, className, ...inputProps }: PasswordFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="flex flex-col gap-2.5 lg:flex-row">
      <label htmlFor={inputId} className="text-sm leading-3.5 font-medium lg:w-56 lg:shrink-0 lg:pt-2.5">
        {label}
      </label>
      <div className="min-w-0 flex-1">
        <div className="relative">
          <input
            id={inputId}
            type={isVisible ? 'text' : 'password'}
            placeholder={label}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? getFieldMessageId(inputId) : undefined}
            className={cn(
              'border-input bg-main h-8.5 w-full rounded-md border pr-10 pl-3',
              'placeholder:text-muted-foreground/80 text-[13px] leading-4',
              FIELD_STATE_STYLES,
              className
            )}
            {...inputProps}
          />
          <button
            type="button"
            aria-label={isVisible ? 'Hide password' : 'Show password'}
            className="text-muted-foreground absolute top-0.75 right-1.5 grid size-7 cursor-pointer place-items-center"
            onClick={() => setIsVisible(!isVisible)}
          >
            {isVisible ? <Icon.EyeClose /> : <Icon.EyeOpen />}
          </button>
        </div>
        {error && (
          <p id={getFieldMessageId(inputId)} className="text-error mt-2.5 text-xs">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
