import { useMutation } from '@tanstack/react-query';
import { changePassword } from '@/services/session';
import type { PasswordFormData } from '../schema/password.schema';

export function useChangePassword(getValues: () => PasswordFormData) {
  return useMutation({
    mutationFn: () => {
      const { currentPassword, newPassword } = getValues();
      return changePassword(currentPassword, newPassword);
    },
  });
}
