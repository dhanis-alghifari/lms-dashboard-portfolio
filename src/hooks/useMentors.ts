import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { MentorFormData } from '@/pages/Mentors/schema/mentor.schema';
import type { Mentor } from '@/types/mentor.types';
import { createMentor, fetchMentor, fetchMentors, updateMentor } from '@/services/mentors.http';

const MENTOR_KEY = ['mentors'];

export function useMentor(mentorId: string) {
  return useQuery({
    queryKey: [...MENTOR_KEY, 'detail', mentorId],
    queryFn: () => fetchMentor(mentorId),
  });
}

export function useSaveMentor(mentor: Mentor | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: MentorFormData) => {
      if (mentor) return updateMentor(mentor, values);
      return createMentor(values);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MENTOR_KEY }),
  });
}

export function useMentors() {
  return useQuery({ queryKey: [...MENTOR_KEY, 'list'], queryFn: fetchMentors });
}
