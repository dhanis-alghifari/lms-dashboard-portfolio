import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { passwordFormSchema, type PasswordFormData } from '../schema/password.schema';
import { PasswordField } from './PasswordField';

interface PasswordFormProps {
  onChanged: () => void;
}

export function PasswordForm({ onChanged }: PasswordFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormData>({ resolver: zodResolver(passwordFormSchema) });

  const handleChangePassword = () => {
    reset();
    onChanged();
  };

  return (
    <Card className="min-w-0 pb-2.5 shadow-none">
      <Card.Header className="flex h-14 items-center px-5">
        <h2 className="text-base leading-4 font-semibold tracking-tight">Password</h2>
      </Card.Header>
      <Card.Body className="p-5">
        <form className="flex flex-col gap-5" onSubmit={handleSubmit(handleChangePassword)}>
          <PasswordField
            label="Current Password"
            autoComplete="current-password"
            error={errors.currentPassword?.message}
            {...register('currentPassword')}
          />
          <PasswordField
            label="New Password"
            autoComplete="new-password"
            error={errors.newPassword?.message}
            {...register('newPassword')}
          />
          <PasswordField
            label="Confirm New Password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
          <div className="flex justify-end pt-2.5">
            <Button type="submit" className="shadow-none">
              Update Password
            </Button>
          </div>
        </form>
      </Card.Body>
    </Card>
  );
}
