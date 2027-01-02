import { Link } from 'react-router';
import { cn } from '@/utils/cn';

export function SettingsNav() {
  return (
    <nav aria-label="Settings" className="relative -mt-1 w-57.5 shrink-0 text-sm">
      <span aria-hidden="true" className="bg-line absolute inset-y-0 left-2.75 w-px" />
      <h2 className="py-2.5 pr-2.5 pl-6 font-semibold">Authentication</h2>
      <Link
        to="/settings"
        aria-current="page"
        className={cn(
          'bg-surface text-primary flex h-8.5 items-center gap-4 rounded-lg pl-2.25',
          'font-medium'
        )}
      >
        <span aria-hidden="true" className="relative size-1.5 rounded-full bg-current" />
        Password
      </Link>
    </nav>
  );
}
