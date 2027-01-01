import { cn } from '@/utils/cn';

export interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'border-line bg-main shadow-soft w-full overflow-hidden rounded-xl border',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: CardProps) {
  return <div className={cn('border-line border-b', className)}>{children}</div>;
}

/** Title of a card that holds a list, with the number of items. */
export function CardTitle({ children, count }: { children: React.ReactNode; count: number }) {
  return (
    <h2 className="text-foreground text-sm">
      {children} ({count})
    </h2>
  );
}

export function CardBody({ children, className }: CardProps) {
  return <div className={cn('w-full', className)}>{children}</div>;
}

export function CardFooter({ children, className }: CardProps) {
  return <div className={cn('border-line border-t', className)}>{children}</div>;
}

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Body = CardBody;
Card.Footer = CardFooter;
