import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { FormError } from '@/components/FormError';
import { TextField } from '@/components/form/TextField';
import { useSaveOrganization } from '@/hooks/useOrganizations';
import type { Organization } from '@/types/organization.types';
import { applyFieldErrors } from '@/utils/applyFieldErrors';
import { organizationFormSchema, type OrganizationFormData } from '../schema/organization.schema';

interface OrganizationFormDialogProps {
  organization: Organization | null;
  onClose: () => void;
  onSaved: (name: string) => void;
}

export function OrganizationFormDialog({
  organization,
  onClose,
  onSaved,
}: OrganizationFormDialogProps) {
  const saveMutation = useSaveOrganization(organization);
  const isSaving = useRef(false);
  const { register, handleSubmit, setError, formState } = useForm<OrganizationFormData>({
    resolver: zodResolver(organizationFormSchema),
    defaultValues: { name: organization?.name ?? '' },
  });

  const isPending = saveMutation.isPending;
  const submitLabel = organization ? 'Update' : 'Create';

  const handleClose = () => {
    if (!isSaving.current) onClose();
  };

  const handleSave = ({ name }: OrganizationFormData) => {
    if (isSaving.current) return;
    isSaving.current = true;
    saveMutation.mutate(name, {
      onSuccess: () => onSaved(name),
      onError: (error) => applyFieldErrors(error, ['name'], setError),
      onSettled: () => {
        isSaving.current = false;
      },
    });
  };

  return (
    <Dialog open onOpenChange={handleClose}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>{organization ? 'Edit Organization' : 'Add Organization'}</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <form noValidate onSubmit={(event) => void handleSubmit(handleSave)(event)}>
          <Dialog.Body>
            <TextField
              label="Organization Name"
              placeholder="Enter name"
              error={formState.errors.name?.message}
              disabled={isPending}
              {...register('name')}
            />
            <FormError message={saveMutation.error?.message} />
          </Dialog.Body>
          <Dialog.Footer>
            <Button variant="secondary" onClick={handleClose} disabled={isPending}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit" disabled={isPending}>
              <Button.Label>{isPending ? 'Saving...' : submitLabel}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
