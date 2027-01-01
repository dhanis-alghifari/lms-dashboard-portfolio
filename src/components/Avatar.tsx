import { Avatar as RadixAvatar } from 'radix-ui';
import { cn } from '@/utils/cn';

export interface AvatarProps {
  src?: string | null;
  alt?: string;
  initials: string;
  className?: string;
}

export function Avatar({ src, alt, initials, className }: AvatarProps) {
  return (
    <RadixAvatar.Root
      className={cn(
        'border-line bg-line text-foreground relative flex size-8 shrink-0 overflow-hidden rounded-full border',
        'items-center justify-center text-xs font-medium select-none',
        className
      )}
    >
      {src && (
        <RadixAvatar.Image src={src} alt={alt || initials} className="size-full object-cover" />
      )}

      <RadixAvatar.Fallback
        delayMs={300}
        className="text-foreground flex size-full items-center justify-center text-xs font-medium"
      >
        {initials}
      </RadixAvatar.Fallback>
    </RadixAvatar.Root>
  );
}
