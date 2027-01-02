import { dashboardNavigation } from '@/router/navigation';
import { cn } from '@/utils/cn';
import { Tooltip } from 'radix-ui';
import { SidebarLogo } from '@/layouts/SidebarLogo';
import { SidebarNavItem } from '@/layouts/SidebarNavItem';
import { useSidebar } from './SidebarContext';

export function Sidebar() {
  const { isCollapsed } = useSidebar();

  return (
    <aside className="border-line h-full shrink-0 overflow-hidden border-r">
      <div
        className={cn(
          'h-full overflow-x-hidden overflow-y-auto pt-4.5 pb-5',
          'transition-[padding] duration-300 ease-out',
          'motion-reduce:transition-none',
          isCollapsed ? 'px-4' : 'pr-4.75 pl-6'
        )}
      >
        <SidebarLogo />
        <nav>
          <div
            className={cn(
              'overflow-hidden pl-2',
              'transition-[height,padding,opacity] duration-300 ease-out',
              'motion-reduce:transition-none',
              isCollapsed ? 'h-2 pt-2 pb-0 opacity-0' : 'h-19 pt-11.75 pb-3.25 opacity-100'
            )}
          >
            <p className="text-muted-foreground/70 text-xs/4 font-medium">MAIN MENU</p>
          </div>
          <Tooltip.Provider delayDuration={500} skipDelayDuration={100}>
            <ul className="flex flex-col gap-3">
              {dashboardNavigation.map((item) => {
                const MenuIcon = item.icon;

                return (
                  <li key={item.key}>
                    <SidebarNavItem
                      label={item.label}
                      to={item.to}
                      icon={<MenuIcon className="size-4 shrink-0 opacity-60" />}
                    />
                  </li>
                );
              })}
            </ul>
          </Tooltip.Provider>
        </nav>
      </div>
    </aside>
  );
}
