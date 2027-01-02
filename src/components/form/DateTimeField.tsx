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
  /** Jakarta date and time as YYYY-MM-DDTHH:mm, or an empty string. */
  value: string;
  onChange: (value: string) => void;
  /** The time a date starts with, as HH:mm. */
  defaultTime: string;
  error?: string;
  disabled?: boolean;
}

export function DateTimeField({
  label,
  value,
  onChange,
  defaultTime,
  error,
  disabled = false,
}: DateTimeFieldProps) {
  const id = useId();
  const [today] = useState(getWibToday);
  const [date, time] = value ? value.split('T') : ['', ''];
  const [month, setMonth] = useState(() => parseMonthKey((date || today).slice(0, 7))!);

  return (
    <FormField id={id} label={label} error={error}>
      <Popover.Root>
        <Popover.Trigger
          id={id}
          disabled={disabled}
          // The visible label alone would hide the chosen date from screen readers.
          aria-label={value ? `${label}: ${formatWibInput(value)}` : label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? getFieldMessageId(id) : undefined}
          className={cn(
            FIELD_BOX_STYLES,
            FIELD_STATE_STYLES,
            'flex h-8.5 cursor-pointer items-center gap-1.5 px-3',
            !value && 'text-muted-foreground'
          )}
        >
          <Icon.DatePicker className="text-muted-foreground opacity-60" />
          <span className="truncate">{value ? formatWibInput(value) : 'Pick a date and time'}</span>
        </Popover.Trigger>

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
              onSelectDate={(dateKey) => onChange(`${dateKey}T${time || defaultTime}`)}
            />
            <div className="border-line mt-3 flex items-center gap-2.5 border-t pt-3">
              <input
                type="time"
                aria-label={`${label}, hour and minute`}
                value={time}
                disabled={!date}
                // Clearing the time keeps the last one, because a session always needs a time.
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
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </FormField>
  );
}
