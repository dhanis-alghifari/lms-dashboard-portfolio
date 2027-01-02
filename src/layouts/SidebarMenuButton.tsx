import { Slot, Tooltip } from 'radix-ui';
import { cn } from '@/utils/cn';
import { useSidebar } from './SidebarContext';

interface SidebarMenuButtonProps extends React.ComponentPropsWithoutRef<'button'> {
  asChild?: boolean;
  tooltip?: string;
}

export function SidebarMenuButton({
  asChild = false,
  children,
  type,
  tooltip,
  className,
  ...buttonProps
}: SidebarMenuButtonProps) {
  const { isCollapsed } = useSidebar();
  const MenuElement = asChild ? Slot.Root : 'button';
  const buttonType = asChild ? undefined : (type ?? 'button');
  const menuButton = (
    <MenuElement
      type={buttonType}
      className={cn(
        'flex h-8 w-full items-center rounded-lg px-2',
        'text-sm leading-5',
        'transition-all duration-300 ease-out',
        'motion-reduce:transition-none',
        isCollapsed ? 'gap-0' : 'gap-2',
        'text-foreground hover:bg-surface',
        '[&.active]:bg-surface [&.active]:text-primary [&.active]:font-medium',
        className
      )}
      {...buttonProps}
    >
      {children}
    </MenuElement>
  );
  if (!isCollapsed || !tooltip) {
    return menuButton;
  }
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{menuButton}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side="right"
          sideOffset={20}
          className={cn(
            'border-line bg-surface text-foreground shadow-overlay',
            'z-50 rounded-md border px-2.5 py-1.5',
            'text-xs/4 font-medium'
          )}
        >
          {tooltip}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
