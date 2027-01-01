import { useLoginStore } from '@/store/useLoginStore';
import { queryClient } from '../queryClient';

const SESSION_KEY = 'lms-demo-session';
const DEMO_ADMIN = { id: '1', email: 'demo.admin@example.com' };

export function restoreDemoSession() {
  const isOpen = sessionStorage.getItem(SESSION_KEY) === 'open';
  useLoginStore.setState(
    isOpen ? { status: 'authenticated', user: DEMO_ADMIN } : { status: 'guest', user: null }
  );
}

export function openDemoSession() {
  sessionStorage.setItem(SESSION_KEY, 'open');
  useLoginStore.setState({ status: 'authenticated', user: DEMO_ADMIN, message: '' });
}

export function clearDemoSession() {
  sessionStorage.removeItem(SESSION_KEY);
  useLoginStore.setState({ status: 'guest', user: null, message: '' });
  queryClient.clear();
}
