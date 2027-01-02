import { create } from 'zustand';

export type AuthStatus = 'initializing' | 'authenticated' | 'unauthenticated';

export interface LoginUser {
  email: string | null;
}

type LoginStore = {
  status: AuthStatus;
  user: LoginUser | null;
  setAuth: (user: LoginUser | null) => void;
  setLogout: () => void;
};

export const useLoginStore = create<LoginStore>((set) => ({
  status: 'initializing',
  user: null,
  setAuth: (user) =>
    set({
      user,
      status: user ? 'authenticated' : 'unauthenticated',
    }),
  setLogout: () =>
    set({
      user: null,
      status: 'unauthenticated',
    }),
}));

export function useAuthStatus() {
  return useLoginStore((state) => state.status);
}
