import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import type { Mentor } from '@/types/mentor.types';
import { MentorCard } from './components/MentorCard';
import { MentorDialog } from './components/MentorDialog';
import { PREVIEW_MENTORS } from './constants/mentors.preview';

export function MentorsPage() {
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  return (
    <div className="space-y-6">
      <PageHeader>
        <div className="space-y-2">
          <PageHeader.Title>Mentors</PageHeader.Title>
          <PageHeader.Description>
            Manage mentor profiles and assign mentors to courses
          </PageHeader.Description>
        </div>
      </PageHeader>
      <div className="grid max-w-278 gap-6 lg:grid-cols-2">
        {PREVIEW_MENTORS.map((mentor) => (
          <MentorCard key={mentor.id} mentor={mentor} onSelect={setSelectedMentor} />
        ))}
      </div>
      {selectedMentor && (
        <MentorDialog
          mentor={selectedMentor}
          onClose={() => setSelectedMentor(null)}
          onEdit={() => {}}
        />
      )}
    </div>
  );
}
