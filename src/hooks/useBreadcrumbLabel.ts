import { useEffect } from 'react';
import { setBreadcrumbLabel } from '@/store/useBreadcrumbStore';

export function useBreadcrumbLabel(path: string, label: string | undefined) {
  useEffect(() => {
    if (label) setBreadcrumbLabel(path, label);
  }, [path, label]);
}
