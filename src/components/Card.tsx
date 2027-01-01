import { cn } from '@/utils/cn';

export interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('border-line bg-main w-full overflow-hidden rounded-xl border', className)}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: CardProps) {
  return <div className={cn('border-line border-b', className)}>{children}</div>;
}

export function CardBody({ children, className }: CardProps) {
  return <div className={cn('w-full', className)}>{children}</div>;
}

export function CardFooter({ children, className }: CardProps) {
  return <div className={cn('border-line border-t', className)}>{children}</div>;
}

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
