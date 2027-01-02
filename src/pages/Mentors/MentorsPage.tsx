import { PageHeader } from '@/components/PageHeader';

export function MentorsPage() {
  return (
    <PageHeader>
      <div className="space-y-2">
        <PageHeader.Title>Mentors</PageHeader.Title>
        <PageHeader.Description>
          Manage mentor profiles and assign mentors to courses
        </PageHeader.Description>
      </div>
    </PageHeader>
  );
}
