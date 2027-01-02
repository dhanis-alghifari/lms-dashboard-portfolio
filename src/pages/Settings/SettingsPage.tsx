import { Toast } from '@/components/Toast';
import { useToast } from '@/hooks/useToast';
import { PasswordForm } from './components/PasswordForm';
import { SettingsNav } from './components/SettingsNav';

export function SettingsPage() {
  const { toast, showToast, hideToast } = useToast();

  const handleChanged = () => {
    showToast('Password form works', 'This demo has no real password to change.');
  };

  return (
    <>
      <h1 className="sr-only">Settings</h1>
      <div className="flex items-start gap-7.5">
        <SettingsNav />
        <PasswordForm onChanged={handleChanged} />
      </div>
      <Toast
        isOpen={toast.isOpen}
        onOpenChange={hideToast}
        title={toast.title}
        description={toast.description}
      />
    </>
  );
}
