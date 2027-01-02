import { Outlet } from 'react-router';
import { cn } from '@/utils/cn';
import { Icon } from '@/components/icons';
import { useSidebar } from './SidebarContext';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export function Dashboard() {
  const { isCollapsed, toggleSidebar } = useSidebar();

  return (
    <div
      className={cn(
        'bg-main text-foreground isolate grid h-dvh overflow-hidden',
        'transition-[grid-template-columns] duration-300 ease-out motion-reduce:transition-none',
        isCollapsed ? 'grid-cols-[4.5rem_minmax(0,1fr)]' : 'grid-cols-[17.5rem_minmax(0,1fr)]'
      )}
    >
      <div className="relative min-h-0 min-w-0">
        <Sidebar />

        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={cn(
            'border-line bg-main text-foreground shadow-soft',
            'absolute top-5.25 right-px z-20',
            'grid size-7 translate-x-1/2 cursor-pointer place-items-center',
            'rounded-md border',
            'hover:bg-surface'
          )}
        >
          <Icon.SidebarToggle
            className={cn(
              'size-4 opacity-60',
              'transition-transform duration-300 ease-out',
              'motion-reduce:transition-none',
              isCollapsed ? 'rotate-180' : 'rotate-0'
            )}
          />
        </button>
      </div>

      <div className="grid min-h-0 min-w-0 grid-rows-[4.375rem_minmax(0,1fr)]">
        <Topbar />

        <main id="main-content" className="min-h-0 min-w-0 overflow-y-auto px-6 pt-5 pb-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
