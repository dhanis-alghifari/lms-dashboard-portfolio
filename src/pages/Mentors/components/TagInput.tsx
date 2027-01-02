import { useId, type KeyboardEvent } from 'react';
import { FormField } from '@/components/form/FormField';
import { getFieldMessageId } from '@/components/form/formField.utils';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';

interface TagInputProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export function TagInput({ label, value, onChange, placeholder, error, disabled }: TagInputProps) {
  const id = useId();

  const handleAdd = (input: HTMLInputElement) => {
    const tag = input.value.trim();
    input.value = '';
    if (!tag || value.some((item) => item.toLowerCase() === tag.toLowerCase())) return;
    onChange([...value, tag]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    const input = event.currentTarget;
    if (event.key === 'Backspace' && !input.value && value.length) {
      onChange(value.slice(0, -1));
      return;
    }
    if (event.key === ',' || (event.key === 'Enter' && input.value)) {
      event.preventDefault();
      handleAdd(input);
    }
  };

  return (
    <FormField id={id} label={label} error={error}>
      <div
        className={cn(
          'border-line bg-main focus-within:border-primary rounded-md border px-3 py-1',
          'flex min-h-8.5 flex-wrap items-center gap-1',
          error && 'border-error'
        )}
      >
        {value.map((tag) => (
          <span
            key={tag}
            className={cn(
              'border-line flex min-h-6 max-w-full items-center gap-1.5 rounded-md border px-1.75',
              'text-xs font-medium wrap-anywhere'
            )}
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              disabled={disabled}
              onClick={() => onChange(value.filter((item) => item !== tag))}
              className="-mr-0.5 shrink-0 cursor-pointer opacity-60 hover:opacity-100"
            >
              <Icon.Close className="size-3.5" />
            </button>
          </span>
        ))}
        <input
          id={id}
          disabled={disabled}
          placeholder={value.length ? undefined : placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? getFieldMessageId(id) : undefined}
          onKeyDown={handleKeyDown}
          onBlur={(event) => handleAdd(event.currentTarget)}
          className="placeholder:text-muted-foreground/80 h-6 min-w-8 flex-1 text-[13px] outline-none"
        />
      </div>
    </FormField>
  );
}
