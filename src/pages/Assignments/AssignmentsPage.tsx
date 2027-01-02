import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import type { AssignmentListItem } from '@/types/assignment.types';
import { AssignmentsTable } from './components/AssignmentsTable';
import { PREVIEW_ASSIGNMENTS } from './constants/assignments.preview';

export function AssignmentsPage() {
  const [assignments, setAssignments] = useState(PREVIEW_ASSIGNMENTS);

  const handleDelete = (assignment: AssignmentListItem) => {
    setAssignments(assignments.filter((item) => item.id !== assignment.id));
  };

  return (
    <>
      <PageHeader>
        <PageHeader.Title>Assignments</PageHeader.Title>
      </PageHeader>
      <AssignmentsTable
        assignments={assignments}
        cohorts={[{ id: '1', name: 'Cohort 1' }]}
        isLoading={false}
        isSearching={false}
        onDelete={handleDelete}
      />
    </>
  );
}
