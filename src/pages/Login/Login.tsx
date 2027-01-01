import { DemoAccess } from '@/pages/Login/components/DemoAccess';
import { LoginForm } from '@/pages/Login/components/LoginForm';
import { LoginBanner } from '@/pages/Login/components/LoginBanner';
import { isApiMode } from '@/services/dataSource';

export function Login() {
  return (
    <main className="bg-main grid min-h-screen w-full grid-cols-2">
      {isApiMode ? <LoginForm /> : <DemoAccess />}
      <LoginBanner />
    </main>
  );
}
