import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import type { AssignmentListItem } from '@/types/assignment.types';
import { AssignmentRowActions } from './components/AssignmentRowActions';
import { PREVIEW_ASSIGNMENTS } from './constants/assignments.preview';

export function AssignmentsPage() {
  const [assignments, setAssignments] = useState(PREVIEW_ASSIGNMENTS);

  const handleDelete = (assignment: AssignmentListItem) => {
    setAssignments(assignments.filter((item) => item.id !== assignment.id));
  };

  return (
    <PageHeader>
      <PageHeader.Title>Assignments</PageHeader.Title>
      {assignments[0] && (
        <AssignmentRowActions assignment={assignments[0]} onDelete={handleDelete} />
      )}
    </PageHeader>
  );
}
