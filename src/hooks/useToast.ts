import { useState, useCallback } from 'react';

export type ToastVariant = 'success' | 'error';

export interface ToastState {
  isOpen: boolean;
  title: string;
  description?: string;
  variant?: ToastVariant;
}

export function useToast() {
  const [toast, setToast] = useState<ToastState>({
    isOpen: false,
    title: '',
    description: '',
    variant: 'success',
  });

  const showToast = useCallback(
    (title: string, description = '', variant: ToastVariant = 'success') => {
      setToast({ isOpen: true, title, description, variant });
    },
    []
  );

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return { toast, showToast, hideToast };
}
