import { useId, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { ACCEPTED_IMAGE_TYPES, readImageFile } from '@/utils/imageFile';
import { FormField } from './FormField';
import { getFieldMessageId } from './formField.utils';

const ACTION_STYLES =
  'bg-primary text-primary-foreground shadow-soft hover:bg-primary-hover inline-flex h-7 shrink-0 cursor-pointer items-center gap-[5px] rounded-md px-2.5 text-xs font-medium transition-colors disabled:opacity-50';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
  canRemove?: boolean;
  disabled?: boolean;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  canRemove = true,
  disabled = false,
}: ImageUploadFieldProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();
  const [isDragging, setIsDragging] = useState(false);

  const openFilePicker = () => inputRef.current?.click();

  async function selectFile(file?: File) {
    if (!file || disabled) return;
    try {
      onChange(await readImageFile(file));
      setError(undefined);
    } catch (error) {
      if (error instanceof Error) setError(error.message);
    }
  }

  return (
    <FormField id={id} label={label} error={error}>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          selectFile(event.dataTransfer.files[0]);
        }}
        className={cn(
          'border-muted-foreground/25 flex max-w-lg items-center gap-3 rounded-lg border border-dashed p-4',
          isDragging && 'border-primary bg-primary/10'
        )}
      >
        {value ? (
          <div className="border-line group relative aspect-video w-72 min-w-0 overflow-hidden rounded-lg border">
            <img src={value} alt="Selected thumbnail" className="size-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
              <button
                type="button"
                disabled={disabled}
                onClick={openFilePicker}
                className={ACTION_STYLES}
              >
                Replace
              </button>
              {canRemove && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onChange('')}
                  className="text-danger h-7 cursor-pointer text-xs font-medium"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <button
              type="button"
              disabled={disabled}
              onClick={openFilePicker}
              className={ACTION_STYLES}
            >
              <Icon.Plus className="size-3.5" />
              Add files
            </button>
            <span className="text-muted-foreground text-sm">
              Drop files here or click to browse (max 1 files)
            </span>
          </>
        )}
        {value && <span className="text-muted-foreground ml-auto text-xs">1/1</span>}
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(',')}
          disabled={disabled}
          tabIndex={-1}
          aria-describedby={error ? getFieldMessageId(id) : undefined}
          className="sr-only"
          onChange={(event) => {
            selectFile(event.target.files?.[0]);
            event.target.value = '';
          }}
        />
      </div>
    </FormField>
  );
}
