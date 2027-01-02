import { PageHeader } from '@/components/PageHeader';

import { ExpertiseList } from './components/ExpertiseList';
import { MentorIdentity } from './components/MentorIdentity';
import { PREVIEW_MENTORS } from './constants/mentors.preview';

export function MentorsPage() {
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
      {PREVIEW_MENTORS.map((mentor) => (
        <div key={mentor.id} className="max-w-136">
          <MentorIdentity mentor={mentor} />
          <ExpertiseList expertises={mentor.expertises} />
        </div>
      ))}
    </div>
  );
}
