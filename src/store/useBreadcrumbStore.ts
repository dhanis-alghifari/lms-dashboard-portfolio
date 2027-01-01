import { create } from 'zustand';

interface BreadcrumbStore {
  labels: Record<string, string>;
}

// Pages publish the names of records they have loaded. Until then the breadcrumb shows the id.
export const useBreadcrumbStore = create<BreadcrumbStore>(() => ({ labels: {} }));

export function setBreadcrumbLabel(path: string, label: string) {
  useBreadcrumbStore.setState(({ labels }) => ({ labels: { ...labels, [path]: label } }));
}
