import { useId } from 'react';
import { Checkbox, Popover } from 'radix-ui';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { FormField } from './FormField';
import { FIELD_BOX_STYLES, getFieldMessageId } from './formField.utils';
import type { FieldOption } from './SelectField';

interface MultiSelectFieldProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  options: FieldOption[];
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export function MultiSelectField({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select...',
  error,
  disabled = false,
}: MultiSelectFieldProps) {
  const id = useId();
  const selectedOptions = options.filter((option) => value.includes(option.value));

  function toggleOption(optionValue: string) {
    const isSelected = value.includes(optionValue);
    onChange(isSelected ? value.filter((item) => item !== optionValue) : [...value, optionValue]);
  }

  return (
    <FormField id={id} label={label} error={error}>
      <Popover.Root>
        {/* Remove buttons sit beside the trigger because a button cannot contain another button. */}
        <Popover.Anchor asChild>
          <div
            className={cn(
              FIELD_BOX_STYLES,
              'focus-within:border-primary flex min-h-8.5 flex-wrap items-center gap-1.5 px-1.5 py-1',
              error && 'border-error'
            )}
          >
            {selectedOptions.map((option) => (
              <span
                key={option.value}
                className="border-line flex h-6 items-center gap-1.5 rounded-md border px-[7.2px] text-xs font-medium"
              >
                {option.label}
                <button
                  type="button"
                  aria-label={`Remove ${option.label}`}
                  disabled={disabled}
                  onClick={() => toggleOption(option.value)}
                  className="-mr-0.5 cursor-pointer opacity-60 hover:opacity-100"
                >
                  <Icon.Close className="size-3.5" />
                </button>
              </span>
            ))}

            <Popover.Trigger asChild>
              <button
                id={id}
                type="button"
                disabled={disabled}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? getFieldMessageId(id) : undefined}
                className={cn(
                  'flex h-6 min-w-8 flex-1 cursor-pointer items-center justify-between gap-2 pr-0.5 pl-2.5 outline-none',
                  selectedOptions.length === 0 && 'text-muted-foreground'
                )}
              >
                <span>{selectedOptions.length === 0 && placeholder}</span>
                <Icon.ChevronDown className="opacity-60" />
              </button>
            </Popover.Trigger>
          </div>
        </Popover.Anchor>

        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            aria-label={label}
            className="border-line bg-main text-foreground z-50 max-h-60 w-(--radix-popover-trigger-width) overflow-y-auto rounded-md border p-1 shadow-md outline-none"
          >
            {options.map((option) => (
              <label
                key={option.value}
                className="hover:bg-line flex cursor-pointer items-center gap-2.5 rounded px-3 py-2 text-sm"
              >
                <Checkbox.Root
                  checked={value.includes(option.value)}
                  onCheckedChange={() => toggleOption(option.value)}
                  className="border-muted-foreground data-[state=checked]:border-primary data-[state=checked]:bg-primary focus-visible:outline-primary grid size-4 cursor-pointer place-items-center rounded border focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Checkbox.Indicator>
                    <Icon.Check className="text-primary-foreground size-3" />
                  </Checkbox.Indicator>
                </Checkbox.Root>
                {option.label}
              </label>
            ))}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </FormField>
  );
}
