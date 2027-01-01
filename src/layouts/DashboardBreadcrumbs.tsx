import { Link, useLocation, useSearchParams } from 'react-router';
import { Icon } from '@/components/icons';
import { getBreadcrumbItems } from '@/router/breadcrumb';
import { useBreadcrumbStore } from '@/store/useBreadcrumbStore';

export function DashboardBreadcrumbs() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const labels = useBreadcrumbStore((state) => state.labels);

  const breadcrumbItems = getBreadcrumbItems(location.pathname, searchParams, labels);

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm/5 font-normal">
        {breadcrumbItems.map((item, index) => {
          const separator =
            index === 0 ? null : <Icon.ChevronRight className="text-muted-foreground size-3.5" />;

          let breadcrumbContent = <span className="text-foreground">{item.label}</span>;

          if (item.to) {
            breadcrumbContent = (
              <Link to={item.to} className="text-muted-foreground hover:text-foreground">
                {item.label}
              </Link>
            );
          }

          return (
            <li key={item.to ?? item.label} className="flex items-center gap-1.5">
              {separator}
              {breadcrumbContent}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
