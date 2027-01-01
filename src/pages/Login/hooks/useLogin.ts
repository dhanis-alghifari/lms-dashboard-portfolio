import { FirebaseError } from 'firebase/app';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/services/firebase';
import { useLoginStore } from '@/store/useLoginStore';
import type { LoginSchemaType } from '../schema/login.schema';

export function useLogin() {
  const session = useLoginStore();
  async function login({ email, password }: LoginSchemaType) {
    if (!auth || useLoginStore.getState().status !== 'guest') return;
    useLoginStore.setState({ status: 'checking', message: '' });
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      const code = error instanceof FirebaseError ? error.code : '';
      let message = 'Sign-in failed. Check your Firebase configuration or contact support.';
      if (
        [
          'auth/invalid-credential',
          'auth/wrong-password',
          'auth/user-not-found',
          'auth/user-disabled',
          'auth/invalid-email',
        ].includes(code)
      )
        message = 'Incorrect email or password.';
      if (code === 'auth/too-many-requests') message = 'Too many attempts. Please try again later.';
      if (code === 'auth/network-request-failed') message = 'Check your connection and try again.';
      useLoginStore.setState({ status: 'guest', message });
    }
  }
  return { ...session, login, configured: Boolean(auth) };
}
