import * as z from 'zod';
import { apiIdSchema } from '@/services/apiId';
import { apiOrganizationItemSchema } from '@/services/organizations.http';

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

export type ApiStudentListResponse = z.infer<typeof apiStudentListResponseSchema>;
export type ApiStudentInvitationListResponse = z.infer<
  typeof apiStudentInvitationListResponseSchema
>;
