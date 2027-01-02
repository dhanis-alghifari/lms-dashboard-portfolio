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
    <Card.Header className="flex h-18.75 items-center justify-between px-5">
      <Card.Title count={count}>{title}</Card.Title>
      <Button variant="secondary" onClick={onCreate}>
        <Button.Icon>
          <Icon.Plus className="opacity-60" />
        </Button.Icon>
        <Button.Label>{createLabel}</Button.Label>
      </Button>
    </Card.Header>
  );
}
