export type CalendarVariant = 'compact' | 'expanded' | 'picker';

/** Months count from 1 (January) to 12 (December). */
export type CalendarMonth = Readonly<{ year: number; month: number }>;

export type CalendarDay = Readonly<{
  /** The date as YYYY-MM-DD. */
  dateKey: string;
  day: number;
  isOutsideMonth: boolean;
}>;
