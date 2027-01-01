import { Button } from './Button';

interface ErrorStateProps {
  title: string;
  onRetry: () => void;
}

export function ErrorState({ title, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex min-h-72 flex-col items-center justify-center gap-3 px-5 text-center"
    >
      <p className="text-foreground text-sm font-medium">{title}</p>
      <p className="text-muted-foreground text-xs">Check your connection, then try again.</p>
      <Button variant="secondary" onClick={onRetry}>
        <Button.Label>Try Again</Button.Label>
      </Button>
    </div>
  );
}
