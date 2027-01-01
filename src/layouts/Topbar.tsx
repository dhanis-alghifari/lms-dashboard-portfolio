import { useLoginStore } from '@/store/useLoginStore';
import { useLogout } from '@/hooks/useLogout';
import { isApiMode } from '@/services/dataSource';
import logoTopBar from '@/assets/logo-topbar-kodingup.svg';
import { DashboardBreadcrumbs } from './DashboardBreadcrumbs';

export function Topbar() {
  const user = useLoginStore((state) => state.user);
  const logout = useLogout();
  return (
    <header className="flex h-full items-center justify-between px-6">
      <DashboardBreadcrumbs />

      <div className="flex items-center gap-4 text-sm">
        {!isApiMode && (
          <span className="border-line text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs">
            Demo data
          </span>
        )}
        <span className="text-muted-foreground">{user?.email}</span>
        <button
          disabled={logout.isPending}
          className="cursor-pointer underline"
          onClick={() => logout.mutate()}
        >
          Sign out
        </button>
        <img src={logoTopBar} alt="KodingUp" className="size-9" />
      </div>
    </header>
  );
}
