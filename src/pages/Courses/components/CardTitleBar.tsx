import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/icons';

interface CardTitleBarProps {
  title: string;
  count: number;
  createLabel: string;
  onCreate: () => void;
}

export function CardTitleBar({ title, count, createLabel, onCreate }: CardTitleBarProps) {
  return (
    <Card.Header className="flex h-19 items-center justify-between px-5">
      <h2 className="text-foreground text-base font-semibold">
        {title} <span className="text-muted-foreground text-sm font-normal">({count})</span>
      </h2>
      <Button variant="secondary" className="hover:bg-line cursor-pointer" onClick={onCreate}>
        <Button.Icon>
          <Icon.Plus className="opacity-60" />
        </Button.Icon>
        <Button.Label>{createLabel}</Button.Label>
      </Button>
    </Card.Header>
  );
}
