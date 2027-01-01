import * as z from 'zod';
import { getYouTubeId } from '@/utils/youtube';

export const sectionFormSchema = z.object({
  name: z.string().trim().min(1, 'Section name is required'),
});

// Field names match the API payload, so its validation errors land on the right inputs.
export const moduleFormSchema = z
  .object({
    source: z.enum(['youtube_url', 'live_session']),
    title: z.string().trim().min(1, 'Title is required'),
    description: z.string().trim().min(1, 'Description is required'),
    assetUrl: z.string(),
  })
  .refine(({ source, assetUrl }) => source !== 'youtube_url' || getYouTubeId(assetUrl) !== null, {
    path: ['assetUrl'],
    message: 'Enter a link to one YouTube video',
  });

export type SectionFormData = z.infer<typeof sectionFormSchema>;
export type ModuleFormData = z.infer<typeof moduleFormSchema>;
