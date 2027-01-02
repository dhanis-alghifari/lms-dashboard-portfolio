import { useState } from 'react';
import { useParams } from 'react-router';
import { Toast } from '@/components/Toast';
import { useToast } from '@/hooks/useToast';
import { AssignmentStatusCard } from './components/AssignmentStatusCard';
import { PREVIEW_ASSIGNMENTS, PREVIEW_ASSIGNMENT_DETAIL } from './constants/assignments.preview';

export function AssignmentDetailPage() {
  const { assignmentId } = useParams();
  const { toast, showToast, hideToast } = useToast();
  const [assignments, setAssignments] = useState(PREVIEW_ASSIGNMENTS);
  const assignment = assignments.find((item) => item.id === assignmentId);
  if (!assignment) return <p>Assignment not found</p>;

  const handleChanged = (message: string) => {
    setAssignments(
      assignments.map((item) =>
        item.id === assignmentId ? { ...item, isPublished: !item.isPublished } : item
      )
    );
    showToast(message);
  };

  const longDescription =
    assignment.id === PREVIEW_ASSIGNMENT_DETAIL.id ? PREVIEW_ASSIGNMENT_DETAIL.longDescription : '';

  return (
    <>
      <AssignmentStatusCard
        assignment={{ ...assignment, longDescription }}
        cohortName="Cohort 1"
        onChanged={handleChanged}
      />
      <Toast {...toast} onOpenChange={hideToast} />
    </>
  );
}
