interface FormErrorProps {
  message?: string;
}

export function FormError({ message }: FormErrorProps) {
  if (!message) return null;
  return (
    <p role="alert" className="bg-error/10 text-error rounded-md px-3 py-2 text-xs">
      {message}
    </p>
  );
}
