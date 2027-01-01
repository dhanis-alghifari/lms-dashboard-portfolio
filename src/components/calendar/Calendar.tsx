import { useId } from 'react';
import { VisuallyHidden } from 'radix-ui';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import type { CalendarDay, CalendarMonth, CalendarVariant } from './calendar.types';
import { formatMonth, getCalendarWeeks, isSupportedMonth, shiftMonth } from './calendar.utils';

export interface CalendarProps {
  /** compact fits in a dialog and starts on Sunday, expanded fills a page and starts on Monday. */
  variant: CalendarVariant;
  month: CalendarMonth;
  onMonthChange: (month: CalendarMonth) => void;
  /** Today as YYYY-MM-DD, in the timezone the caller works with. */
  today?: string;
  /** Adds content under a date. Empty positions of the compact variant don't call it. */
  renderDay?: (day: CalendarDay) => React.ReactNode;
  className?: string;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const VARIANTS = {
  compact: {
    weekStartsOn: 0,
    titleFormat: 'long',
    toolbar: 'pb-4',
    title: 'mr-auto text-xl',
    previous: 'order-1',
    next: 'order-2 ml-1',
    headRow: 'h-7 text-sm',
    headCell: 'font-normal',
    cell: 'h-14 p-0',
    day: 'mx-auto flex h-14 max-w-14 flex-col items-center justify-center gap-1 rounded-lg',
    number: 'text-xl',
    today: '',
  },
  expanded: {
    weekStartsOn: 1,
    titleFormat: 'short',
    toolbar: 'border-line justify-between border-b p-5',
    title: 'text-base font-semibold',
    previous: 'bg-line -order-1',
    next: 'bg-line',
    headRow: 'bg-surface/40 h-10 text-[13px]',
    headCell: 'border-line border-r border-b font-normal last:border-r-0',
    cell: 'border-line h-24 border-r border-b p-0 last:border-r-0',
    day: 'relative flex h-24 flex-col gap-2 p-4',
    number: 'text-sm leading-5 font-semibold',
    today: 'bg-surface/40',
  },
} as const;

export function Calendar({
  variant,
  month,
  onMonthChange,
  today,
  renderDay,
  className,
}: CalendarProps) {
  const titleId = useId();
  const styles = VARIANTS[variant];
  const { weekStartsOn } = styles;
  const weekdays = [...WEEKDAYS.slice(weekStartsOn), ...WEEKDAYS.slice(0, weekStartsOn)];
  const weeks = getCalendarWeeks(month, weekStartsOn);

  const renderMonthButton = (label: string, step: 1 | -1) => {
    const target = shiftMonth(month, step);
    const ArrowIcon = step === 1 ? Icon.ChevronRight : Icon.ChevronLeft;
    return (
      <button
        type="button"
        disabled={!isSupportedMonth(target)}
        onClick={() => onMonthChange(target)}
        className={cn(
          'hover:bg-line/70 flex size-8.5 cursor-pointer items-center justify-center rounded-md transition-colors disabled:pointer-events-none disabled:opacity-40',
          step === 1 ? styles.next : styles.previous
        )}
      >
        <ArrowIcon className="size-4" />
        <VisuallyHidden.Root>{label}</VisuallyHidden.Root>
      </button>
    );
  };

  const renderDate = (date: CalendarDay) => {
    if (variant === 'compact' && date.isOutsideMonth) return null;
    const isToday = date.dateKey === today;
    return (
      <div className={cn(styles.day, isToday && styles.today)}>
        <time
          dateTime={date.dateKey}
          aria-current={isToday ? 'date' : undefined}
          className={cn(
            'text-muted-foreground',
            styles.number,
            date.isOutsideMonth && 'opacity-50',
            isToday && 'text-foreground'
          )}
        >
          {date.day}
        </time>
        {renderDay?.(date)}
      </div>
    );
  };

  return (
    <div className={className}>
      <div className={cn('flex items-center', styles.toolbar)}>
        <h2 id={titleId} aria-live="polite" className={styles.title}>
          {formatMonth(month, styles.titleFormat)}
        </h2>
        {renderMonthButton('Previous month', -1)}
        {renderMonthButton('Next month', 1)}
      </div>

      <table
        aria-labelledby={titleId}
        className="w-full table-fixed border-separate border-spacing-0"
      >
        <thead>
          <tr className={styles.headRow}>
            {weekdays.map((weekday) => (
              <th key={weekday} scope="col" className={styles.headCell}>
                {weekday}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0].dateKey}>
              {week.map((date) => (
                <td key={date.dateKey} className={styles.cell}>
                  {renderDate(date)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
