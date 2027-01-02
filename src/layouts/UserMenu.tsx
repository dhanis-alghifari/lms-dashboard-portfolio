import { DropdownMenu } from 'radix-ui';
import { RowMenu } from '@/components/RowMenu';
import { Icon } from '@/components/icons';
import { useLogout } from '@/hooks/useLogout';
import { isApiMode } from '@/services/dataSource';
import { useLoginStore } from '@/store/useLoginStore';
import avatar from '@/assets/logo-topbar-kodingup.svg';

export function UserMenu() {
  const user = useLoginStore((state) => state.user);
  const logout = useLogout();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label="Account menu"
        className="focus-visible:outline-primary cursor-pointer rounded-full focus-visible:outline-2"
      >
        <img src={avatar} alt="" className="size-9" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="border-line bg-main text-foreground shadow-overlay z-50 flex min-w-52 flex-col gap-0.5 rounded-md border p-2"
        >
          <DropdownMenu.Label className="flex flex-col gap-0.5 px-2 pt-1 pb-2">
            <span className="text-sm font-medium">{user?.email}</span>
            {!isApiMode && (
              <span className="text-muted-foreground text-xs">
                Demo data. Changes reset when you refresh.
              </span>
            )}
          </DropdownMenu.Label>
          <RowMenu.Item
            icon={<Icon.User />}
            disabled={logout.isPending}
            onSelect={() => logout.mutate()}
          >
            Sign out
          </RowMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
