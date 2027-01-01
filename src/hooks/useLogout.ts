import { useMutation } from '@tanstack/react-query';
import { clearUserSession } from '@/services/api';

export function useLogout() {
  return useMutation({
    mutationFn: () => clearUserSession(),
  });
}
