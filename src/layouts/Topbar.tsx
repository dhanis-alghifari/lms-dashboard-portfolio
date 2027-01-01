import { useLogout } from '@/hooks/useLogout';
import logoTopBar from '@/assets/logo-topbar-kodingup.svg';
import { DashboardBreadcrumbs } from './DashboardBreadcrumbs';

export function Topbar() {
  const logout = useLogout();
  return (
    <header className="flex h-full items-center justify-between px-6">
      <DashboardBreadcrumbs />

      <div className="flex items-center gap-4 text-sm">
        <span className="text-muted-foreground">Demo · Invitations stay in this tab</span>
        <button className="cursor-pointer underline" onClick={() => logout.mutate()}>Sign out</button>
        <img src={logoTopBar} alt="KodingUp" className="size-9" />
      </div>
    </header>
  );
}
