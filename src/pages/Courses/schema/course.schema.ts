import * as z from 'zod';

export const courseFormSchema = z.object({
  thumbnailUrl: z.string(),
  mentorId: z.string().min(1, 'Select a mentor'),
  title: z.string().trim().min(1, 'Title is required').max(120, 'Use up to 120 characters'),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(500, 'Use up to 500 characters'),
  organizationIds: z.array(z.string()).min(1, 'Select at least one organization'),
});

export type CourseFormData = z.infer<typeof courseFormSchema>;
