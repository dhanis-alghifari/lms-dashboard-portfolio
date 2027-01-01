import * as z from 'zod';

export const inviteStudentSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'Email is required' })
    .pipe(
      z.email({
        message: 'Please enter a valid email address.',
      })
    ),
  organization: z.string().min(1, { message: 'Please select an organization' }),
});

export type InviteStudentFormData = z.infer<typeof inviteStudentSchema>;
