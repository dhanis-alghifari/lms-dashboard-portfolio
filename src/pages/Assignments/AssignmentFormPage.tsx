import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { Button } from '@/components/Button';
import { ContentNotFound } from '@/components/ContentNotFound';
import { ErrorState } from '@/components/ErrorState';
import { FormError } from '@/components/FormError';
import { PageHeader } from '@/components/PageHeader';
import { RichTextEditor } from '@/components/richTextEditor';
import { PublishCard } from '@/components/PublishCard';
import { Skeleton } from '@/components/Skeleton';
import { DateTimeField } from '@/components/form/DateTimeField';
import { SelectField } from '@/components/form/SelectField';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { useGetAssignment, useSaveAssignment } from '@/hooks/useAssignments';
import { useOrganizations } from '@/hooks/useOrganizations';
import { isNotFound } from '@/services/apiError';
import type { AssignmentDetail } from '@/types/assignment.types';
import { createQueryParams } from '@/utils/queryParams';
import { isoToWibInput, wibInputToIso } from '@/utils/wibDate';
import { assignmentFormSchema, type AssignmentFormData } from './schema/assignment.schema';

export function AssignmentFormPage() {
  const { assignmentId = '' } = useParams();
  const assignmentQuery = useGetAssignment(assignmentId);
  if (!assignmentId) return <AssignmentForm />;
  if (isNotFound(assignmentQuery.error)) {
    return (
      <ContentNotFound
        title="Assignment not found"
        backTo="/assignments"
        backLabel="Back to assignments"
      />
    );
  }
  if (assignmentQuery.isError) {
    return (
      <ErrorState
        title="The assignment could not be loaded."
        onRetry={() => assignmentQuery.refetch()}
      />
    );
  }
  if (!assignmentQuery.data) return <Skeleton className="h-75 w-full" />;
  return <AssignmentForm key={assignmentId} assignment={assignmentQuery.data} />;
}

function toAssignmentDate(value: string, original?: string) {
  if (original && isoToWibInput(original) === value) return original;
  return wibInputToIso(value);
}

interface AssignmentFormProps {
  assignment?: AssignmentDetail;
}

function AssignmentForm({ assignment }: AssignmentFormProps) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const cohort = assignment?.organizationId ?? params.get('cohort') ?? '';
  const cohorts = useOrganizations();
  const saveAssignment = useSaveAssignment(assignment?.id);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AssignmentFormData>({
    resolver: zodResolver(assignmentFormSchema),
    defaultValues: {
      title: assignment?.title ?? '',
      shortDescription: assignment?.shortDescription ?? '',
      organizationId: cohort,
      availableAt: assignment ? isoToWibInput(assignment.availableAt) : '',
      dueAt: assignment ? isoToWibInput(assignment.dueAt) : '',
      longDescription: assignment?.longDescription ?? '',
    },
  });

  if (cohorts.isError) {
    return (
      <ErrorState title="Organizations could not be loaded." onRetry={() => cohorts.refetch()} />
    );
  }
  if (!cohorts.data) return <Skeleton className="h-75 w-full" />;
  const options = cohorts.data.map(({ id, name }) => ({ value: id, label: name }));

  const handleBack = () => navigate(`/assignments?${createQueryParams({ cohort })}`);

  const handleSave = (values: AssignmentFormData) => {
    const handleSuccess = () => {
      if (assignment) return navigate(`/assignments/${assignment.id}`, { replace: true });
      const params = createQueryParams({ cohort: values.organizationId });
      return navigate(`/assignments?${params}`, { state: 'Assignment created', replace: true });
    };
    saveAssignment.mutate(
      {
        ...values,
        availableAt: toAssignmentDate(values.availableAt, assignment?.availableAt),
        dueAt: toAssignmentDate(values.dueAt, assignment?.dueAt),
      },
      { onSuccess: handleSuccess }
    );
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5 [font-optical-sizing:none]">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title className="tracking-[0.06px]">
            {assignment ? 'Edit assignment' : 'Create assignment'}
          </PageHeader.Title>
          <PageHeader.Description className="tracking-[-0.04px]">
            {assignment
              ? 'Update assignment details and content.'
              : 'Track your coursework progress and submissions.'}
          </PageHeader.Description>
        </div>
      </PageHeader>
      <form
        className="flex gap-7.5 [&_h2]:leading-4 [&_h2]:tracking-[-0.3px] [&_label]:tracking-[0.02px]"
        onSubmit={handleSubmit(handleSave)}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <TextField
            label="Title"
            {...register('title')}
            error={errors.title?.message}
            className="[&_input[aria-invalid=false]]:border-[#52525c]"
          />
          <TextAreaField
            label="Short Description"
            placeholder="Enter description"
            {...register('shortDescription')}
            error={errors.shortDescription?.message}
          />
          <Controller
            control={control}
            name="organizationId"
            render={({ field }) => (
              <SelectField
                label="Organization"
                placeholder="Select organization"
                options={options}
                value={field.value}
                onChange={field.onChange}
                error={errors.organizationId?.message}
              />
            )}
          />
          <div className="grid grid-cols-2 gap-4">
            <Controller
              control={control}
              name="availableAt"
              render={({ field }) => (
                <DateTimeField
                  label="Available Date"
                  hasTime={false}
                  isClearable
                  defaultTime="00:00"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.availableAt?.message}
                />
              )}
            />
            <Controller
              control={control}
              name="dueAt"
              render={({ field }) => (
                <DateTimeField
                  label="Due Date"
                  isClearable
                  defaultTime="19:00"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.dueAt?.message}
                />
              )}
            />
          </div>
          <Controller
            control={control}
            name="longDescription"
            render={({ field }) => (
              <div ref={(element) => field.ref(element?.querySelector('[contenteditable]'))}>
                <RichTextEditor
                  label="Long Description"
                  defaultValue={field.value}
                  onChange={field.onChange}
                  error={errors.longDescription?.message}
                  className="rounded-sm p-1"
                >
                  <RichTextEditor.Content
                    label="Long Description"
                    placeholder="Please enter..."
                    className="min-h-38 bg-[#1b1c1d] px-30 py-16 text-[#f8f9ff]"
                  />
                </RichTextEditor>
              </div>
            )}
          />
        </div>
        <PublishCard title="Assignment Status" isPublished={assignment?.isPublished ?? false}>
          <PublishCard.Info itemName="Assignment" />
          {saveAssignment.isError && (
            <FormError message="The assignment could not be saved. Please try again." />
          )}
          <PublishCard.Actions>
            <Button disabled={saveAssignment.isPending} variant="secondary" onClick={handleBack}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button disabled={saveAssignment.isPending} type="submit" className="tracking-[0.1px]">
              <Button.Label>{assignment ? 'Update' : 'Save Draft'}</Button.Label>
            </Button>
          </PublishCard.Actions>
        </PublishCard>
      </form>
    </div>
  );
}
