import { useId } from 'react';
import { cn } from '@/utils/cn';
import { FormField } from './FormField';
import { FIELD_BOX_STYLES, FIELD_STATE_STYLES, getFieldMessageId } from './formField.utils';

interface TextFieldProps extends React.ComponentProps<'input'> {
  label: string;
  error?: string;
  hint?: string;
}

export function TextField({ label, error, hint, className, ...inputProps }: TextFieldProps) {
  const id = useId();

  return (
    <FormField id={id} label={label} error={error} hint={hint} className={className}>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? getFieldMessageId(id) : undefined}
        className={cn(
          FIELD_BOX_STYLES,
          FIELD_STATE_STYLES,
          'placeholder:text-muted-foreground/80 h-8.5 px-3 scheme-dark'
        )}
        {...inputProps}
      />
    </FormField>
  );
}
