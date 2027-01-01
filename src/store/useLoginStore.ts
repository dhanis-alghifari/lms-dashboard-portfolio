import { create } from 'zustand';

type LoginStore = {
  status: 'checking' | 'guest' | 'authenticated' | 'denied' | 'failed';
  user: { id: string; email: string } | null;
  message: string;
};

export const useLoginStore = create<LoginStore>(() => ({
  status: 'checking',
  user: null,
  message: '',
}));
