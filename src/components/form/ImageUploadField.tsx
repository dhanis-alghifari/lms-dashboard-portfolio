import { useId, useRef, useState } from 'react';
import { Icon } from '@/components/icons';
import { cn } from '@/utils/cn';
import { FormField } from './FormField';
import { getFieldMessageId } from './formField.utils';

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_SIZE_BYTES = 2 * 1024 * 1024;
const ACTION_STYLES =
  'bg-primary text-primary-foreground shadow-soft hover:bg-primary-hover inline-flex h-7 shrink-0 cursor-pointer items-center gap-[5px] rounded-md px-2.5 text-xs font-medium transition-colors disabled:opacity-50';
const FILE_ERROR = 'Choose a PNG, JPG or WebP up to 2 MB';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
  canRemove?: boolean;
  disabled?: boolean;
}

function readAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error(FILE_ERROR));
    reader.readAsDataURL(file);
  });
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

  // Dropped files skip the accept attribute, so every file goes through the same check.
  async function selectFile(file?: File) {
    if (!file || disabled) return;
    if (!ACCEPTED_TYPES.includes(file.type) || file.size > MAX_SIZE_BYTES) {
      setError(FILE_ERROR);
      return;
    }
    try {
      onChange(await readAsDataUrl(file));
      setError(undefined);
    } catch {
      setError(FILE_ERROR);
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
          void selectFile(event.dataTransfer.files[0]);
        }}
        className={cn(
          'border-muted-foreground/25 flex max-w-lg items-center gap-3 rounded-lg border border-dashed p-4',
          isDragging && 'border-primary bg-primary/10'
        )}
      >
        {value ? (
          <div className="border-line group relative aspect-video w-72 min-w-0 overflow-hidden rounded-lg border">
            <img src={value} alt="Selected thumbnail" className="size-full object-cover" />
            {/* Hover, keyboard focus or a touch screen shows the actions, as the design only has the image. */}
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
          accept={ACCEPTED_TYPES.join(',')}
          disabled={disabled}
          tabIndex={-1}
          aria-describedby={error ? getFieldMessageId(id) : undefined}
          className="sr-only"
          onChange={(event) => {
            void selectFile(event.target.files?.[0]);
            // Clearing the input lets the same file be chosen again after Remove.
            event.target.value = '';
          }}
        />
      </div>
    </FormField>
  );
}
