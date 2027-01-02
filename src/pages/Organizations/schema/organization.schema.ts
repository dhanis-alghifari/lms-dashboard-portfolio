import * as z from 'zod';

export const organizationFormSchema = z.object({
  name: z.string().trim().min(1, 'Organization name is required'),
});

export type OrganizationFormData = z.infer<typeof organizationFormSchema>;
