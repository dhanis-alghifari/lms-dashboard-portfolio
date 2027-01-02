import { useQuery } from '@tanstack/react-query';
import { fetchMentors } from '@/services/mentors.http';

const MENTOR_LIST_KEY = ['mentors', 'list'];

export function useMentors() {
  return useQuery({ queryKey: MENTOR_LIST_KEY, queryFn: fetchMentors });
}
