import * as z from 'zod';

const dateTimeInput = (label: string) =>
  z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, `${label} is required`);

export const liveSessionFormSchema = z
  .object({
    organizationId: z.string().min(1, 'Select an organization'),
    title: z.string().trim().min(1, 'Title is required'),
    startAt: dateTimeInput('Start time'),
    endAt: dateTimeInput('End time'),
    description: z.string().trim().min(1, 'Description is required'),
  })
  // Both values share one fixed format, so they can be compared as text.
  .refine(({ startAt, endAt }) => !startAt || !endAt || endAt > startAt, {
    path: ['endAt'],
    message: 'End time must be after the start time',
  });

export type LiveSessionFormData = z.infer<typeof liveSessionFormSchema>;
