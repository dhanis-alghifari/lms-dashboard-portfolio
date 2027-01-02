import { DashboardBreadcrumbs } from './DashboardBreadcrumbs';
import { UserMenu } from './UserMenu';

export function Topbar() {
  return (
    <header className="flex h-full items-center justify-between px-6">
      <DashboardBreadcrumbs />
      <UserMenu />
    </header>
  );
}
