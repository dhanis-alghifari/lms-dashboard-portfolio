import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Mentor } from '@/types/mentor.types';
import { createMentor, fetchMentors } from '@/services/mentors.http';

const MENTOR_KEY = ['mentors'];

export function useSaveMentor(mentor: Mentor | null) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [...MENTOR_KEY, 'save', mentor?.id],
    mutationFn: createMentor,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MENTOR_KEY }),
  });
}

export function useMentors() {
  return useQuery({ queryKey: [...MENTOR_KEY, 'list'], queryFn: fetchMentors });
}
