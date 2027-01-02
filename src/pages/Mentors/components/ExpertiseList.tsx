import { cn } from '@/utils/cn';

interface ExpertiseListProps {
  expertises: string[];
}

export function ExpertiseList({ expertises }: ExpertiseListProps) {
  if (!expertises.length) return null;

  return (
    <div className="space-y-2.5">
      <p className="text-foreground text-sm">Expertise</p>
      <ul className="flex flex-wrap gap-2">
        {expertises.map((expertise) => (
          <li
            key={expertise}
            className={cn(
              'bg-line max-w-full rounded-md px-1.75 py-1',
              'text-foreground text-xs font-medium wrap-anywhere'
            )}
          >
            {expertise}
          </li>
        ))}
      </ul>
    </div>
  );
}
