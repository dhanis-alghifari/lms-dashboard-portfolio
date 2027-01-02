import * as z from 'zod';

const dateTimeInput = (label: string) =>
  z
    .string()
    .length(16, `${label} is required`)
    .pipe(z.iso.datetime({ local: true, precision: -1 }));

export const assignmentFormSchema = z
  .object({
    title: z.string().trim().min(1, 'Title is required'),
    shortDescription: z.string().trim().min(1, 'Short description is required'),
    organizationId: z.string().trim().min(1, 'Select an organization'),
    availableAt: dateTimeInput('Available date'),
    dueAt: dateTimeInput('Due date'),
    longDescription: z.string().trim().min(1, 'Long description is required'),
  })
  .refine(({ availableAt, dueAt }) => !availableAt || !dueAt || dueAt > availableAt, {
    path: ['dueAt'],
    message: 'Due date must be after the available date',
  });

export type AssignmentFormData = z.infer<typeof assignmentFormSchema>;
