import { cn } from '@/utils/cn';

interface ExpertiseListProps {
  expertises: string[];
}

export function ExpertiseList({ expertises }: ExpertiseListProps) {
  if (!expertises.length) return null;

  return (
    <div className="grid gap-2.5">
      <p className="text-foreground text-sm">Expertise</p>
      <ul className="flex flex-wrap gap-2">
        {expertises.map((expertise) => (
          <li
            key={expertise}
            className={cn(
              'bg-line max-w-full rounded-md border border-transparent px-[7.2px] py-0.75',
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
