import { useId, useState } from 'react';
import { Popover } from 'radix-ui';
import { Button } from '@/components/Button';
import { Calendar } from '@/components/calendar';
import { parseMonthKey } from '@/components/calendar/calendar.utils';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { formatWibInput, getWibToday } from '@/utils/wibDate';
import { FormField } from './FormField';
import { FIELD_BOX_STYLES, FIELD_STATE_STYLES, getFieldMessageId } from './formField.utils';

interface DateTimeFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  defaultTime: string;
  hasTime?: boolean;
  isClearable?: boolean;
  error?: string;
  disabled?: boolean;
}

export function DateTimeField({
  label,
  value,
  onChange,
  defaultTime,
  hasTime = true,
  isClearable = false,
  error,
  disabled = false,
}: DateTimeFieldProps) {
  const id = useId();
  const [today] = useState(getWibToday);
  const [date, time] = value ? value.split('T') : ['', ''];
  const [month, setMonth] = useState(() => parseMonthKey((date || today).slice(0, 7))!);

  const [isOpen, setIsOpen] = useState(false);
  const placeholder = hasTime ? 'Pick a date and time' : 'Pick a date';
  const displayValue = value && formatWibInput(value, hasTime);
  const canClear = isClearable && Boolean(value);

  const handleSelectDate = (dateKey: string) => {
    const selectedTime = hasTime && time ? time : defaultTime;
    onChange(`${dateKey}T${selectedTime}`);
    if (!hasTime) setIsOpen(false);
  };

  return (
    <FormField id={id} label={label} error={error}>
      <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
        <div className="relative">
          <Popover.Trigger
            id={id}
            disabled={disabled}
            aria-label={value ? `${label}: ${displayValue}` : label}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? getFieldMessageId(id) : undefined}
            className={cn(
              FIELD_BOX_STYLES,
              FIELD_STATE_STYLES,
              'flex h-8.5 cursor-pointer items-center gap-1.5 px-3',
              canClear && 'pr-8.5',
              !value && 'text-muted-foreground'
            )}
          >
            <Icon.DatePicker className={cn('opacity-60', !canClear && 'text-muted-foreground')} />
            <span className="truncate">{displayValue || placeholder}</span>
          </Popover.Trigger>
          {canClear && (
            <button
              type="button"
              disabled={disabled}
              aria-label={`Clear ${label}`}
              onClick={() => onChange('')}
              className="text-muted-foreground absolute top-0.75 right-0 flex h-7 w-8.5 cursor-pointer items-center justify-center"
            >
              <Icon.Close className="size-3.5" />
            </button>
          )}
        </div>

        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            collisionPadding={16}
            aria-label={label}
            className="border-line bg-main text-foreground shadow-overlay z-50 w-72 rounded-md border p-3 outline-none"
          >
            <Calendar
              variant="picker"
              month={month}
              onMonthChange={setMonth}
              today={today}
              selectedDate={date}
              onSelectDate={handleSelectDate}
            />
            {hasTime && (
              <div className="border-line mt-3 flex items-center gap-2.5 border-t pt-3">
                <input
                  type="time"
                  aria-label={`${label}, hour and minute`}
                  value={time}
                  disabled={!date}
                  onChange={(event) =>
                    event.target.value && onChange(`${date}T${event.target.value}`)
                  }
                  className={cn(FIELD_BOX_STYLES, FIELD_STATE_STYLES, 'h-8.5 px-3 scheme-dark')}
                />
                <abbr title="Jakarta time" className="text-muted-foreground text-xs no-underline">
                  WIB
                </abbr>
                <Popover.Close asChild>
                  <Button disabled={!date}>
                    <Button.Label>Done</Button.Label>
                  </Button>
                </Popover.Close>
              </div>
            )}
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </FormField>
  );
}
