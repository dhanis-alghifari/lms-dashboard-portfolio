import { useRef, useState } from 'react';
import { FormError } from '@/components/FormError';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { ACCEPTED_IMAGE_TYPES, readImageFile } from '@/utils/imageFile';

interface AvatarUploadFieldProps {
  value: string;
  onChange: (dataUrl: string) => void;
  error?: string;
  disabled?: boolean;
}

export function AvatarUploadField({ value, onChange, error, disabled }: AvatarUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileError, setFileError] = useState<string>();

  const handleFile = async (file?: File) => {
    if (!file || disabled) return;
    try {
      onChange(await readImageFile(file));
      setFileError(undefined);
    } catch (reason) {
      if (reason instanceof Error) setFileError(reason.message);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          handleFile(event.dataTransfer.files[0]);
        }}
        className="flex cursor-pointer flex-col items-center disabled:cursor-default"
      >
        <span
          className={cn(
            'grid size-24 place-items-center overflow-hidden rounded-full',
            'border-muted-foreground/25 border border-dashed'
          )}
        >
          {value ? (
            <img src={value} alt="" className="size-full min-h-0 object-cover" />
          ) : (
            <Icon.User className="text-muted-foreground size-6" />
          )}
        </span>
        <span className="mt-4 text-sm font-medium">Upload avatar</span>
        <span className="text-muted-foreground mt-0.5 text-xs">PNG, JPG up to 2MB</span>
      </button>
      <input
        hidden
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(',')}
        disabled={disabled}
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.target.value = '';
        }}
      />
      <FormError message={fileError ?? error} />
    </div>
  );
}
