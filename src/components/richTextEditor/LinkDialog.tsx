import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/Button';
import { Dialog } from '@/components/Dialog';
import { TextField } from '@/components/form/TextField';

const linkFormSchema = z.object({
  text: z.string().trim().min(1, 'Text is required'),
  url: z.url({ protocol: /^https$/, error: 'Enter a link that starts with https://' }),
});

export type LinkFormData = z.infer<typeof linkFormSchema>;

interface LinkDialogProps {
  defaultText: string;
  onInsert: (link: LinkFormData) => void;
  onClose: () => void;
}

export function LinkDialog({ defaultText, onInsert, onClose }: LinkDialogProps) {
  const { register, handleSubmit, formState } = useForm<LinkFormData>({
    resolver: zodResolver(linkFormSchema),
    defaultValues: { text: defaultText, url: '' },
  });

  const handleFormSubmit = (event: React.FormEvent) => {
    event.stopPropagation();
    return handleSubmit(onInsert)(event);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Insert Link</Dialog.Title>
          <Dialog.Close />
        </Dialog.Header>
        <form noValidate onSubmit={handleFormSubmit}>
          <Dialog.Body>
            <TextField
              label="Text"
              placeholder="Enter text"
              error={formState.errors.text?.message}
              {...register('text')}
            />
            <TextField
              label="Link"
              placeholder="https://"
              error={formState.errors.url?.message}
              {...register('url')}
            />
          </Dialog.Body>
          <Dialog.Footer>
            <Button variant="secondary" onClick={onClose}>
              <Button.Label>Cancel</Button.Label>
            </Button>
            <Button type="submit">
              <Button.Label>Insert</Button.Label>
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog>
  );
}
