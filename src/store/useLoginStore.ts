import { create } from 'zustand';

type DemoUser = { email: string };
type LoginStore = {
  user: DemoUser | null;
  setAuth: (user: DemoUser) => void;
  setLogout: () => void;
};

// A tab-local flag keeps the demo open across reloads. Credentials are never stored.
export const useLoginStore = create<LoginStore>((set) => ({
  user: sessionStorage.getItem('demo-active') ? { email: 'reviewer@example.com' } : null,
  setAuth(user) {
    sessionStorage.setItem('demo-active', '1');
    set({ user });
  },
  setLogout() {
    sessionStorage.removeItem('demo-active');
    set({ user: null });
  },
}));

export function useAuth() {
  return useLoginStore((state) => Boolean(state.user));
}
