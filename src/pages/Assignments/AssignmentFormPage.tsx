import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams, useSearchParams } from 'react-router';
import { Button } from '@/components/Button';
import { ContentNotFound } from '@/components/ContentNotFound';
import { DateTimeField } from '@/components/form/DateTimeField';
import { SelectField } from '@/components/form/SelectField';
import { TextAreaField } from '@/components/form/TextAreaField';
import { TextField } from '@/components/form/TextField';
import { PageHeader } from '@/components/PageHeader';
import { PublishCard } from '@/components/PublishCard';
import { assignmentsSeed, type DemoAssignment } from '@/services/demo/seed/assignments.seed';
import { isoToWibInput } from '@/utils/wibDate';
import { cn } from '@/utils/cn';
import { createQueryParams } from '@/utils/queryParams';
import { assignmentFormSchema, type AssignmentFormData } from './schema/assignment.schema';

export function AssignmentFormPage() {
  const { assignmentId } = useParams();
  const assignment = assignmentsSeed.find((item) => item.id === assignmentId);
  if (assignmentId && !assignment) {
    return (
      <ContentNotFound
        title="Assignment not found"
        backTo="/assignments"
        backLabel="Back to assignments"
      />
    );
  }
  return <AssignmentForm key={assignmentId} assignment={assignment} />;
}

interface AssignmentFormProps {
  assignment?: DemoAssignment;
}

function AssignmentForm({ assignment }: AssignmentFormProps) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const cohort = assignment?.organizationId ?? params.get('cohort') ?? '';
  const options = ['1', '2', '3'].map((value) => ({ value, label: `Cohort ${value}` }));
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

  const handleBack = () => navigate(`/assignments?${createQueryParams({ cohort })}`);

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
        onSubmit={handleSubmit(handleBack)}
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
          <TextAreaField
            label="Long Description"
            placeholder="Please enter..."
            {...register('longDescription')}
            error={errors.longDescription?.message}
            className={cn(
              'field-sizing-content h-auto min-h-40.5 rounded-sm bg-[#1b1c1d] px-31 py-17',
              'inset-ring-main text-base text-[#f8f9ff] inset-ring-4 placeholder:text-[#404040]'
            )}
          />
        </div>
        <PublishCard title="Assignment Status" isPublished={Boolean(assignment?.publishedAt)}>
          <PublishCard.Info itemName="Assignment" />
          <PublishCard.Actions>
            <Button variant="secondary" onClick={handleBack}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit" className="tracking-[0.1px]">
              <Button.Label>{assignment ? 'Update' : 'Save Draft'}</Button.Label>
            </Button>
          </PublishCard.Actions>
        </PublishCard>
      </form>
    </div>
  );
}
