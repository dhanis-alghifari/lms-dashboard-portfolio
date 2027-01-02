import { Link } from 'react-router';

interface ContentNotFoundProps {
  title: string;
  backTo: string;
  backLabel: string;
}

export function ContentNotFound({ title, backTo, backLabel }: ContentNotFoundProps) {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-3 text-center">
      <h1 className="text-lg font-semibold">{title}</h1>
      <p className="text-muted-foreground text-sm">
        It may have been removed, or the sample data was reset after a refresh.
      </p>
      <Link to={backTo} className="text-primary text-sm underline">
        {backLabel}
      </Link>
    </div>
  );
}
