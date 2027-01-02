import { isApiMode } from '@/services/dataSource';
import { isApiConfigured } from '@/services/http/apiConfig';
import { signIn } from '@/services/session';
import { useLoginStore } from '@/store/useLoginStore';
import type { LoginSchemaType } from '../schema/login.schema';

export function useLogin() {
  const session = useLoginStore();

  function login({ email, password }: LoginSchemaType) {
    return signIn(email, password);
  }

  return { ...session, login, configured: !isApiMode || isApiConfigured };
}
