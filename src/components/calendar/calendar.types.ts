export type CalendarVariant = 'compact' | 'expanded' | 'picker';

export type CalendarMonth = Readonly<{ year: number; month: number }>;

export type CalendarDay = Readonly<{
  dateKey: string;
  day: number;
  isOutsideMonth: boolean;
}>;
