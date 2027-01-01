import { type ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { NavLink } from 'react-router';
import { useSidebar } from './SidebarContext';
import { SidebarMenuButton } from './SidebarMenuButton';

interface SidebarNavItemProps {
  label: string;
  to: string;
  icon: ReactNode;
}

export function SidebarNavItem({ label, to, icon }: SidebarNavItemProps) {
  const { isCollapsed } = useSidebar();

  return (
    <SidebarMenuButton asChild tooltip={label}>
      <NavLink to={to}>
        {icon}
        <span
          className={cn(
            'overflow-hidden whitespace-nowrap',
            'transition-all duration-300 ease-out',
            'motion-reduce:transition-none',
            isCollapsed ? 'max-w-0 opacity-0' : 'max-w-40 opacity-100'
          )}
        >
          {label}
        </span>
      </NavLink>
    </SidebarMenuButton>
  );
}
