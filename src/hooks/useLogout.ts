import { useMutation } from '@tanstack/react-query';
import { clearUserSession } from '@/services/session';

export function useLogout() {
  return useMutation({
    mutationFn: () => clearUserSession(),
  });
}
