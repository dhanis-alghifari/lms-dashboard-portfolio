import { useMutation } from '@tanstack/react-query';
import { useLoginStore } from '@/store/useLoginStore';
import type { LoginSchemaType } from '../schema/login.schema';

export const demoLogin = { email: 'reviewer@example.com', password: 'demo-only' };

export function useLogin() {
  const setAuth = useLoginStore((state) => state.setAuth);
  return useMutation({
    mutationFn: async ({ email, password }: LoginSchemaType) => {
      if (email !== demoLogin.email || password !== demoLogin.password) {
        throw new Error('Use the sample credentials shown above.');
      }
      return { email };
    },
    onSuccess: setAuth,
  });
}
