import * as z from 'zod';
import { apiIdSchema } from '@/services/apiId';
import { apiOrganizationItemSchema } from '@/services/organizations.http';

const listMetaSchema = z.object({ total: z.number().nonnegative() });

const apiCourseSchema = z.object({
  id: apiIdSchema,
  title: z.string(),
  description: z.string(),
  thumbnailUrl: z.string(),
  mentorId: apiIdSchema.nullish(),
  // Omitted while the course is unpublished.
  publishedAt: z.string().nullish(),
  updatedAt: z.string(),
});

const apiCourseListItemSchema = apiCourseSchema.extend({
  organizationCourses: z
    .array(z.object({ organization: apiOrganizationItemSchema.nullish() }))
    .nullish(),
});

const apiSectionSchema = z.object({
  name: z.string(),
  position: z.number().int().positive(),
  updatedAt: z.string(),
});

const apiModuleSchema = z.object({
  type: z.literal('video'),
  title: z.string(),
  description: z.string(),
  position: z.number().int().positive(),
  source: z.enum(['youtube_url', 'live_session']),
  assetUrl: z.string().nullable(),
  duration: z.number().nonnegative().nullable(),
  isPreparing: z.boolean(),
});

export const apiCourseListResponseSchema = z.object({
  data: z.array(apiCourseListItemSchema),
  meta: listMetaSchema,
});

export const apiCourseResponseSchema = z.object({
  data: apiCourseSchema.extend({ organizationIds: z.array(apiIdSchema).nullish() }),
});

// Course totals and section totals share these two fields.
export const apiTotalsResponseSchema = z.object({
  data: z.object({
    totalModules: z.number().nonnegative(),
    totalDuration: z.number().nonnegative(),
  }),
});

export const apiSectionListResponseSchema = z.object({
  data: z.array(apiSectionSchema),
  meta: listMetaSchema,
});

export const apiSectionResponseSchema = z.object({ data: apiSectionSchema });

export const apiModuleListResponseSchema = z.object({
  data: z.array(apiModuleSchema),
  meta: listMetaSchema,
});

// This list has no meta.total in the API.
export const apiMentorListResponseSchema = z.object({
  data: z.array(
    z.object({ id: apiIdSchema, firstName: z.string(), lastName: z.string().nullish() })
  ),
});

export const apiModuleResponseSchema = z.object({ data: apiModuleSchema });

export type ApiCourse = z.infer<typeof apiCourseSchema>;
