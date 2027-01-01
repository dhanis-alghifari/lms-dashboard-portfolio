import { Dashboard } from './Dashboard';
import { SidebarProvider } from './SidebarProvider';

export function DashboardLayout() {
  return (
    <SidebarProvider>
      <Dashboard />
    </SidebarProvider>
  );
}
