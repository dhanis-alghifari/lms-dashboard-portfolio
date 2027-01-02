import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { AvatarUploadField } from './components/AvatarUploadField';
import { LogoUploadField } from './components/LogoUploadField';
import { TagInput } from './components/TagInput';

export function MentorFormPage() {
  const [avatar, setAvatar] = useState('');
  const [logo, setLogo] = useState('');

  const [expertises, setExpertises] = useState<string[]>([]);

  return (
    <>
      <PageHeader>
        <div className="space-y-2">
          <PageHeader.Title>Create Mentor</PageHeader.Title>
          <PageHeader.Description>Create a new mentor profile</PageHeader.Description>
        </div>
      </PageHeader>
      <AvatarUploadField value={avatar} onChange={setAvatar} />
      <div className="max-w-89.25">
        <LogoUploadField label="Company Thumbnail" value={logo} onChange={setLogo} />
      </div>
      <div className="max-w-136.5">
        <TagInput
          label="Expertise"
          placeholder="Enter expertise"
          value={expertises}
          onChange={setExpertises}
        />
      </div>
    </>
  );
}
