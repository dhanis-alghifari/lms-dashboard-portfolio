import * as z from 'zod';

export const mentorFormSchema = z.object({
  avatarUrl: z.string().trim().min(1, 'Avatar is required'),
  firstName: z.string().trim().min(1, 'First Name is required'),
  lastName: z.string().trim(),
  companyLogoUrl: z.string().trim().min(1, 'Company Thumbnail is required'),
  title: z.string().trim().min(1, 'Title is required'),
  expertises: z.array(z.string().trim().min(1, 'Expertise cannot be blank')),
  shortDescription: z.string().trim().min(1, 'Description is required'),
  longDescription: z.string().trim().min(1, 'Content is required'),
});

export type MentorFormData = z.infer<typeof mentorFormSchema>;
