import * as z from 'zod';
import type { MentorFormData } from '@/pages/Mentors/schema/mentor.schema';
import type { Mentor } from '@/types/mentor.types';
import { createQueryParams } from '@/utils/queryParams';
import { api } from './api';
import { API_ENDPOINTS } from './apiEndpoints';
import { apiIdSchema } from './apiId';
import { isApiMode } from './dataSource';

const MENTOR_LIMIT = 100;

const imageUrlSchema = z
  .union([
    z.url({ protocol: /^https$/ }),
    z
      .string()
      .refine(
        (url) => !isApiMode && /^(\/\w|data:image\/(svg\+xml,|(png|jpeg|webp);base64,))/.test(url)
      ),
  ])
  .nullable()
  .catch(null);

const mentorSchema = z
  .object({
    id: apiIdSchema,
    firstName: z.string().trim(),
    lastName: z.string().trim().nullish(),
    title: z.string(),
    companyLogoUrl: imageUrlSchema,
    shortDescription: z.string(),
    longDescription: z.string(),
    avatarUrl: imageUrlSchema,
    expertises: z.array(z.string()).nullish(),
  })
  .transform((mentor) => ({
    ...mentor,
    lastName: mentor.lastName ?? '',
    fullName: [mentor.firstName, mentor.lastName].filter(Boolean).join(' '),
    expertises: mentor.expertises ?? [],
  }));

const mentorListSchema = z.object({ data: z.array(mentorSchema) });

const mentorDetailSchema = z.object({ data: mentorSchema });

export async function fetchMentor(mentorId: string) {
  const response = await api.get(`${API_ENDPOINTS.MENTORS}/${encodeURIComponent(mentorId)}`);
  return mentorDetailSchema.parse(response).data;
}

export function updateMentor(mentor: Mentor, values: MentorFormData) {
  const body = {
    ...values,
    lastName: values.lastName || null,
    avatarUrl: values.avatarUrl === mentor.avatarUrl ? undefined : values.avatarUrl,
    companyLogoUrl:
      values.companyLogoUrl === mentor.companyLogoUrl ? undefined : values.companyLogoUrl,
  };
  return api.patch(`${API_ENDPOINTS.MENTORS}/${mentor.id}`, JSON.stringify(body));
}

export function createMentor(values: MentorFormData) {
  const body = { ...values, lastName: values.lastName || null };
  return api.post(API_ENDPOINTS.MENTORS, JSON.stringify(body));
}

export function deleteMentor(mentorId: string) {
  return api.delete(`${API_ENDPOINTS.MENTORS}/${encodeURIComponent(mentorId)}`);
}

export async function fetchMentors() {
  const mentors: Mentor[] = [];
  while (true) {
    const params = createQueryParams({ offset: mentors.length, limit: MENTOR_LIMIT });
    const response = await api.get(`${API_ENDPOINTS.MENTORS}?${params}`);
    const { data } = mentorListSchema.parse(response);
    mentors.push(...data);
    if (data.length < MENTOR_LIMIT) return mentors;
  }
}
