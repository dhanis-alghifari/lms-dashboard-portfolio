import { useMutation } from '@tanstack/react-query';
import { signIn } from '@/services/session';
import { useLoginStore } from '@/store/useLoginStore';
import type { LoginSchemaType } from '@/pages/Login/schema/login.schema';

export function useLogin() {
  const setAuth = useLoginStore((state) => state.setAuth);

  return useMutation({
    mutationFn: (data: LoginSchemaType) => signIn(data.email, data.password),
    onSuccess: (user) => {
      setAuth(user);
    },
  });
}
