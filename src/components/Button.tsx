import { cn } from '@/utils/cn';

export type ButtonVariantType = 'primary' | 'secondary';

const ButtonVariant = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
} as const;

const BUTTON_BASE_STYLES =
  'inline-flex h-[34px] items-center justify-center gap-1.5 px-3 rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50';

const BUTTON_VARIANT_STYLES = {
  primary: 'bg-primary text-primary-foreground shadow-soft hover:bg-primary-hover',
  secondary: 'bg-surface text-foreground border border-line',
};

export interface ButtonSlotProps {
  children?: React.ReactNode;
  className?: string;
}

export interface ButtonProps extends ButtonSlotProps {
  variant?: ButtonVariantType;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function ButtonIcon({ children, className }: ButtonSlotProps) {
  return (
    <span className={cn('flex shrink-0 items-center justify-center', className)}>{children}</span>
  );
}

export function ButtonLabel({ children, className }: ButtonSlotProps) {
  return <span className={cn('truncate', className)}>{children}</span>;
}

export function Button({
  variant = 'primary',
  children,
  className,
  disabled = false,
  type = 'button',
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(BUTTON_BASE_STYLES, BUTTON_VARIANT_STYLES[variant], className)}
    >
      {children}
    </button>
  );
}

Button.Icon = ButtonIcon;
Button.Label = ButtonLabel;
Button.Variant = ButtonVariant;
