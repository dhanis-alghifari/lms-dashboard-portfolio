import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { useLoginStore } from '@/store/useLoginStore';
import { auth } from './firebase';

export function watchFirebaseSession() {
  return onAuthStateChanged(auth, (user) => {
    useLoginStore.getState().setAuth(user);
  });
}

export async function signInWithFirebase(email: string, password: string) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

export function signOutFromFirebase() {
  return signOut(auth);
}
