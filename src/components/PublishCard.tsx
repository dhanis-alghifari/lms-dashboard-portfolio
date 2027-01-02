import { Card } from './Card';
import { StatusPill } from './StatusPill';

interface PublishCardProps {
  title: string;
  isPublished: boolean;
  children: React.ReactNode;
}

export function PublishCard({ title, isPublished, children }: PublishCardProps) {
  return (
    <Card className="h-fit w-90 shrink-0">
      <Card.Header className="flex h-14 items-center px-5">
        <h2 className="text-base font-semibold tracking-[-0.4px]">{title}</h2>
      </Card.Header>
      <Card.Body className="text-sm">
        <div className="flex items-center justify-between px-5 pt-5">
          Publication Status
          <StatusPill variant={isPublished ? 'published' : 'unpublished'} />
        </div>
        {children}
      </Card.Body>
    </Card>
  );
}

interface PublishCardDetailsProps {
  children: React.ReactNode;
}

function PublishCardDetails({ children }: PublishCardDetailsProps) {
  return <div className="mt-2 flex flex-col items-start gap-2 px-5">{children}</div>;
}

interface PublishCardInfoProps {
  itemName: string;
}

function PublishCardInfo({ itemName }: PublishCardInfoProps) {
  return (
    <div className="bg-surface m-5 flex flex-col gap-2 rounded-xl p-4">
      <p className="text-sm">Ready to Launch?</p>
      <p className="text-muted-foreground text-xs">
        Publish your {itemName} to make it available to students. You can always unpublish or modify
        content later.
      </p>
    </div>
  );
}

interface PublishCardActionsProps {
  children: React.ReactNode;
}

function PublishCardActions({ children }: PublishCardActionsProps) {
  return <Card.Footer className="flex justify-end gap-2.5 p-5">{children}</Card.Footer>;
}

PublishCard.Details = PublishCardDetails;
PublishCard.Info = PublishCardInfo;
PublishCard.Actions = PublishCardActions;
