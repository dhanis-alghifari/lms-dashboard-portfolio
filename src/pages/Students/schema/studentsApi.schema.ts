import * as z from 'zod';
export const apiIdSchema = z.string().regex(/^[1-9][0-9]{0,18}$/);

export const apiOrganizationItemSchema = z.object({
  id: apiIdSchema,
  name: z.string(),
});

export const apiOrganizationListResponseSchema = z.object({
  data: z.array(apiOrganizationItemSchema),
  meta: z.object({
    total: z.number().nonnegative(),
  }),
});

export const apiStudentItemSchema = z.object({
  id: apiIdSchema,
  code: z.string().nullish(),
  firstName: z.string(),
  lastName: z.string().nullish(),
  email: z.string(),
  gender: z.string().nullish(),
  organization: apiOrganizationItemSchema.pick({ name: true }).nullish(),
});

export const apiStudentListResponseSchema = z.object({
  data: z.array(apiStudentItemSchema),
  meta: z.object({
    total: z.number().nonnegative(),
  }),
});

export const apiStudentInvitationItemSchema = z.object({
  id: apiIdSchema,
  email: z.string(),
  organization: apiOrganizationItemSchema.pick({ name: true }).nullish(),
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
