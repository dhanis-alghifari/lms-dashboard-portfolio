import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '@/components/Button';
import { ErrorState } from '@/components/ErrorState';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Skeleton } from '@/components/Skeleton';
import { Toast } from '@/components/Toast';
import { useMentors } from '@/hooks/useMentors';
import type { Mentor } from '@/types/mentor.types';
import { MentorCard } from './components/MentorCard';
import { MentorDialog } from './components/MentorDialog';

export function MentorsPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [message, setMessage] = useState<string | null>(state);

  useEffect(() => {
    if (state) navigate('/mentors', { replace: true });
  }, [state, navigate]);

  const mentorsQuery = useMentors();
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  const handleEdit = (mentor: Mentor) => {
    setSelectedMentor(null);
    navigate(`/mentors/${mentor.id}/edit`);
  };

  const renderMentors = () => {
    if (mentorsQuery.isError) {
      return (
        <div className="col-span-full">
          <ErrorState title="Mentors could not be loaded." onRetry={() => mentorsQuery.refetch()} />
        </div>
      );
    }

    const mentors = mentorsQuery.data;
    if (!mentors) {
      return Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className="h-146.75 rounded-xl" />
      ));
    }

    if (!mentors.length) {
      return <p className="text-muted-foreground col-span-full text-sm">No mentors yet</p>;
    }

    return mentors.map((mentor) => (
      <MentorCard key={mentor.id} mentor={mentor} onSelect={setSelectedMentor} />
    ));
  };

  return (
    <div className="space-y-7.5">
      <PageHeader className="flex-wrap gap-4">
        <div className="space-y-2">
          <PageHeader.Title>Mentors</PageHeader.Title>
          <PageHeader.Description>
            Manage mentor profiles and assign mentors to courses
          </PageHeader.Description>
        </div>
        <PageHeader.Action>
          <Button className="min-w-34 shadow-none!" onClick={() => navigate('/mentors/create')}>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Mentor</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>
      <div className="grid gap-6 xl:grid-cols-2 [&_ul]:-mb-0.5">{renderMentors()}</div>
      <Toast
        isOpen={Boolean(message)}
        title={message ?? ''}
        onOpenChange={() => setMessage(null)}
      />
      {selectedMentor && (
        <MentorDialog
          mentor={selectedMentor}
          onClose={() => setSelectedMentor(null)}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}
