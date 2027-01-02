import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/Button';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Skeleton } from '@/components/Skeleton';
import type { Mentor } from '@/types/mentor.types';
import { MentorCard } from './components/MentorCard';
import { MentorDialog } from './components/MentorDialog';
import { PREVIEW_MENTORS } from './constants/mentors.preview';

export function MentorsPage() {
  const navigate = useNavigate();
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  const handleEdit = (mentor: Mentor) => {
    setSelectedMentor(null);
    navigate(`/mentors/${mentor.id}/edit`);
  };

  const renderMentors = (mentors: Mentor[] | undefined) => {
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
          <Button className="w-34 shadow-none" onClick={() => navigate('/mentors/create')}>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Mentor</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>
      <div className="grid gap-6 xl:grid-cols-2 [&_ul]:-mb-0.5">
        {renderMentors(PREVIEW_MENTORS)}
      </div>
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
