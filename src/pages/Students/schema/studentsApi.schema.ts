import * as z from 'zod';

export const apiOrganizationItemSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const apiOrganizationListResponseSchema = z.object({
  data: z.array(apiOrganizationItemSchema),
  meta: z.object({
    total: z.number().nonnegative(),
  }),
});

export const apiStudentItemSchema = z.object({
  id: z.string(),
  code: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  gender: z.string().optional(),
  progressStatus: z.enum(['ongoing', 'published', 'unpublished']).optional(),
  organization: apiOrganizationItemSchema.nullable().optional(),
});

export const apiStudentListResponseSchema = z.object({
  data: z.array(apiStudentItemSchema),
  meta: z.object({
    total: z.number().nonnegative(),
  }),
});

export const apiStudentInvitationItemSchema = z.object({
  id: z.string(),
  email: z.string(),
  organization: apiOrganizationItemSchema.nullable().optional(),
  createdAt: z.string(),
  expiresAt: z.string(),
  updatedAt: z.string().optional(),
  acceptedAt: z.string().nullable().optional(),
});

export const apiStudentInvitationListResponseSchema = z.object({
  data: z.array(apiStudentInvitationItemSchema),
  meta: z.object({
    total: z.number().nonnegative(),
  }),
});

export type ApiOrganizationListResponse = z.infer<typeof apiOrganizationListResponseSchema>;
export type ApiStudentListResponse = z.infer<typeof apiStudentListResponseSchema>;
export type ApiStudentInvitationListResponse = z.infer<
  typeof apiStudentInvitationListResponseSchema
>;
