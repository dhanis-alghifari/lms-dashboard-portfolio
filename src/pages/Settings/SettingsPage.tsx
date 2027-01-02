import { PasswordForm } from './components/PasswordForm';
import { SettingsNav } from './components/SettingsNav';

export function SettingsPage() {
  return (
    <>
      <h1 className="sr-only">Settings</h1>
      <SettingsNav />
      <PasswordForm onChanged={() => undefined} />
    </>
  );
}
