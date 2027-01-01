import { NavLink } from 'react-router';
import { cn } from '@/utils/cn';
import logoKodingUpAdmin from '@/assets/logo-kodingup-admin.png';
import { Icon } from '@/components/icons';
import { useSidebar } from './SidebarContext';

export function SidebarLogo() {
  const { isCollapsed } = useSidebar();

  return (
    <div>
      <NavLink
        to="/students"
        className={cn(
          'flex h-7 cursor-pointer rounded-md',
          isCollapsed ? 'w-full justify-center' : 'w-fit justify-start'
        )}
      >
        {isCollapsed ? (
          <Icon.LogoKodingUp className="size-3.5 shrink-0 cursor-pointer" />
        ) : (
          <img src={logoKodingUpAdmin} alt="" className="h-7 w-auto cursor-pointer" />
        )}
      </NavLink>
    </div>
  );
}
