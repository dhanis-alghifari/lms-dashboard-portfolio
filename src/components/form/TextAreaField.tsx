import { useId } from 'react';
import { cn } from '@/utils/cn';
import { FormField } from './FormField';
import { FIELD_BOX_STYLES, FIELD_STATE_STYLES, getFieldMessageId } from './formField.utils';

interface TextAreaFieldProps extends React.ComponentProps<'textarea'> {
  label: string;
  error?: string;
}

export function TextAreaField({ label, error, className, ...textAreaProps }: TextAreaFieldProps) {
  const id = useId();

  return (
    <FormField id={id} label={label} error={error}>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? getFieldMessageId(id) : undefined}
        className={cn(
          FIELD_BOX_STYLES,
          FIELD_STATE_STYLES,
          'placeholder:text-muted-foreground/80 h-29.5 resize-none p-3',
          className
        )}
        {...textAreaProps}
      />
    </FormField>
  );
}
