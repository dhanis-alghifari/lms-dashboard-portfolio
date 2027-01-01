interface DashboardPlaceholderProps {
  title: string;
}

export function DashboardPlaceholder({ title }: DashboardPlaceholderProps) {
  return (
    <section>
      <h1 className="text-2xl font-bold">{title} Page (Coming Soon)</h1>
    </section>
  );
}
