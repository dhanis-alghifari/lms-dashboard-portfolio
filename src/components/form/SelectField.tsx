import { useId } from 'react';
import { Select } from 'radix-ui';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { FormField } from './FormField';
import { FIELD_BOX_STYLES, FIELD_STATE_STYLES, getFieldMessageId } from './formField.utils';

export interface FieldOption {
  value: string;
  label: string;
  content?: React.ReactNode;
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: FieldOption[];
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = 'Select...',
  error,
  disabled = false,
}: SelectFieldProps) {
  const id = useId();
  const isAvailable = options.some((option) => option.value === value);

  return (
    <FormField id={id} label={label} error={error}>
      <Select.Root value={isAvailable ? value : ''} onValueChange={onChange} disabled={disabled}>
        <Select.Trigger
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? getFieldMessageId(id) : undefined}
          className={cn(
            FIELD_BOX_STYLES,
            FIELD_STATE_STYLES,
            'data-placeholder:text-muted-foreground flex h-8.5 cursor-pointer items-center justify-between gap-2 px-3'
          )}
        >
          <span className="truncate">
            <Select.Value placeholder={placeholder} />
          </span>
          <Select.Icon className="-mr-0.5 opacity-60">
            <Icon.ChevronDown />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={4}
            className="border-line bg-main text-foreground z-50 max-h-60 w-(--radix-select-trigger-width) overflow-hidden rounded-md border p-1 shadow-md"
          >
            <Select.Viewport>
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  textValue={option.label}
                  className="data-highlighted:bg-line data-[state=checked]:text-primary flex cursor-pointer items-center rounded px-3 py-2 text-sm outline-none"
                >
                  <Select.ItemText>{option.content ?? option.label}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </FormField>
  );
}
