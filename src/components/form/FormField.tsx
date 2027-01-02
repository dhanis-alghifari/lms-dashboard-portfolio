import { Label } from 'radix-ui';
import { cn } from '@/utils/cn';
import { getFieldMessageId } from './formField.utils';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}

export function FormField({ id, label, error, hint, className, children }: FormFieldProps) {
  const message = error ?? hint;

  return (
    <div className={cn('flex min-w-0 flex-col gap-2.5', className)}>
      <Label.Root htmlFor={id} className="text-foreground text-sm leading-3.5 font-medium">
        {label}
      </Label.Root>
      {children}
      {message && (
        <p
          id={getFieldMessageId(id)}
          className={cn('text-xs', error ? 'text-error' : 'text-muted-foreground')}
        >
          {message}
        </p>
      )}
    </div>
  );
}
