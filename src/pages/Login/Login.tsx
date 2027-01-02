import { LoginForm } from '@/pages/Login/components/LoginForm';
import { LoginBanner } from '@/pages/Login/components/LoginBanner';

export function Login() {
  return (
    <main className="bg-main grid min-h-screen w-full grid-cols-2">
      <LoginForm />
      <LoginBanner />
    </main>
  );
}
