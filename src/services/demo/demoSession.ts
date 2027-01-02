import type { LoginUser } from '@/store/useLoginStore';

const SESSION_KEY = 'lms-demo-session';
const DEMO_ADMIN: LoginUser = { email: 'demo.admin@example.com' };
const PASSWORD_DELAY_MS = 150;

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

export async function changeDemoPassword() {
  await new Promise((resolve) => setTimeout(resolve, PASSWORD_DELAY_MS));
}
