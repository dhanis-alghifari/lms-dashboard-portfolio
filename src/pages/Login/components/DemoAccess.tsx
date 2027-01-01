import { Navigate } from 'react-router';
import { openDemoSession } from '@/services/demo/demoSession';
import { useLoginStore } from '@/store/useLoginStore';
import { LOGIN_REDIRECT_PATH } from '../constants/login.constants';

export function DemoAccess() {
  const status = useLoginStore((state) => state.status);

  if (status === 'authenticated') {
    return <Navigate replace to={LOGIN_REDIRECT_PATH} />;
  }

  return (
    <section className="text-foreground grid place-items-center">
      <div className="border-line flex w-full max-w-100 flex-col gap-5 rounded-xl border p-6">
        <h1 className="text-center text-2xl/8 font-semibold tracking-[-0.6px]">LMS Admin demo</h1>
        <p className="text-muted-foreground text-center text-sm/5">
          Explore the dashboard with sample data. No account is needed. Your changes stay in this
          tab and reset when you refresh.
        </p>
        <button
          type="button"
          onClick={openDemoSession}
          className="bg-primary text-primary-foreground hover:bg-primary-hover shadow-soft h-8.5 w-full cursor-pointer rounded-md text-[13px] font-medium transition-colors"
        >
          Open demo
        </button>
      </div>
    </section>
  );
}
