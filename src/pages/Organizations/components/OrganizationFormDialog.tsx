import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { TextField } from '@/components/form/TextField';
import type { Organization } from '@/types/organization.types';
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
  const { register, handleSubmit, formState } = useForm<OrganizationFormData>({
    resolver: zodResolver(organizationFormSchema),
    defaultValues: { name: organization?.name ?? '' },
  });

  return (
    <Dialog open onOpenChange={onClose}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>{organization ? 'Edit Organization' : 'Add Organization'}</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <form noValidate onSubmit={handleSubmit(({ name }) => onSaved(name))}>
          <Dialog.Body>
            <TextField
              label="Organization Name"
              placeholder="Enter name"
              error={formState.errors.name?.message}
              {...register('name')}
            />
          </Dialog.Body>
          <Dialog.Footer>
            <Button variant="secondary" onClick={onClose}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit">
              <Button.Label>{organization ? 'Update' : 'Create'}</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
