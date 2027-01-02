import { SettingsNav } from './components/SettingsNav';
import { PasswordField } from './components/PasswordField';

export function SettingsPage() {
  return (
    <>
      <h1 className="sr-only">Settings</h1>
      <SettingsNav />
      <form onSubmit={(event) => event.preventDefault()}>
        <PasswordField label="Current Password" autoComplete="current-password" />
        <PasswordField label="New Password" autoComplete="new-password" />
        <button type="submit">Update Password</button>
      </form>
    </>
  );
}
