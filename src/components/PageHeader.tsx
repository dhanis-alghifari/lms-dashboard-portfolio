import { cn } from '@/utils/cn';

export interface PageHeaderProps {
  children?: React.ReactNode;
  className?: string;
}

export function PageHeaderTitle({ children, className }: PageHeaderProps) {
  return (
    <h1 className={cn('text-foreground text-xl leading-5 font-medium', className)}>{children}</h1>
  );
}

export function PageHeaderDescription({ children, className }: PageHeaderProps) {
  return <p className={cn('text-muted-foreground text-sm leading-5', className)}>{children}</p>;
}

export function PageHeaderAction({ children, className }: PageHeaderProps) {
  return <div className={cn('flex shrink-0 items-center', className)}>{children}</div>;
}

export function PageHeader({ children, className }: PageHeaderProps) {
  return <div className={cn('flex items-center justify-between', className)}>{children}</div>;
}

PageHeader.Title = PageHeaderTitle;
PageHeader.Description = PageHeaderDescription;
PageHeader.Action = PageHeaderAction;
