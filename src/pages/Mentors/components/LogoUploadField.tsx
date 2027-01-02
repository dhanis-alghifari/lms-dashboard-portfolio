import { useId, useRef, useState } from 'react';
import { FormField } from '@/components/form/FormField';
import { getFieldMessageId } from '@/components/form/formField.utils';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { ACCEPTED_IMAGE_TYPES, readImageFile } from '@/utils/imageFile';

interface LogoUploadFieldProps {
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
  error?: string;
  disabled?: boolean;
}

export function LogoUploadField({ label, value, onChange, error, disabled }: LogoUploadFieldProps) {
  const id = useId();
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

  const message = fileError ?? error;

  return (
    <FormField id={id} label={label} error={message}>
      <div className="flex items-center gap-2">
        <span className="border-line grid h-9 w-8.5 shrink-0 place-items-center overflow-hidden rounded-md border">
          {value ? (
            <img src={value} alt={label} className="size-full min-h-0 min-w-0 object-contain" />
          ) : (
            <Icon.User className="opacity-60" />
          )}
        </span>
        <button
          id={id}
          type="button"
          disabled={disabled}
          aria-describedby={message ? getFieldMessageId(id) : undefined}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'flex min-h-8.5 flex-1 cursor-pointer items-center justify-center gap-3.5 px-3',
            'border-line bg-main rounded-md border text-[13px] disabled:cursor-default'
          )}
        >
          <Icon.Upload className="opacity-60" />
          Upload image
        </button>
      </div>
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
    </FormField>
  );
}
