import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { AvatarUploadField } from './components/AvatarUploadField';

export function MentorFormPage() {
  const [avatar, setAvatar] = useState('');

  return (
    <>
      <PageHeader>
        <div className="space-y-2">
          <PageHeader.Title>Create Mentor</PageHeader.Title>
          <PageHeader.Description>Create a new mentor profile</PageHeader.Description>
        </div>
      </PageHeader>
      <AvatarUploadField value={avatar} onChange={setAvatar} />
    </>
  );
}
