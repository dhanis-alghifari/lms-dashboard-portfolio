import type { LoginUser } from '@/store/useLoginStore';

const SESSION_KEY = 'lms-demo-session';
const DEMO_ADMIN: LoginUser = { email: 'demo.admin@example.com' };

export function getDemoUser() {
  return sessionStorage.getItem(SESSION_KEY) === 'open' ? DEMO_ADMIN : null;
}

export function openDemoSession() {
  sessionStorage.setItem(SESSION_KEY, 'open');
  return DEMO_ADMIN;
}

export function closeDemoSession() {
  sessionStorage.removeItem(SESSION_KEY);
}
