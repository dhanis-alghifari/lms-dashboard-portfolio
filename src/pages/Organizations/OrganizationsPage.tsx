import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/icons';
import { PageHeader } from '@/components/PageHeader';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/SearchInput';
import { useListFilters } from '@/hooks/useListFilters';
import { OrganizationsTable } from './components/OrganizationsTable';
import { PREVIEW_ORGANIZATIONS } from './constants/organizations.preview';

export function OrganizationsPage() {
  const filters = useListFilters();
  const organizations = PREVIEW_ORGANIZATIONS.slice(0, 2);

  return (
    <div className="flex w-full min-w-0 flex-col gap-7.5">
      <PageHeader>
        <div className="flex flex-col gap-2">
          <PageHeader.Title>Organization</PageHeader.Title>
          <PageHeader.Description>Manage and update organization</PageHeader.Description>
        </div>
        <PageHeader.Action>
          <Button>
            <Button.Icon>
              <Icon.Plus />
            </Button.Icon>
            <Button.Label>Create Organization</Button.Label>
          </Button>
        </PageHeader.Action>
      </PageHeader>

      <Card>
        <Card.Header className="flex h-18.75 items-center justify-between px-5">
          <Card.Title count={organizations.length}>Organizations</Card.Title>
          <SearchInput
            value={filters.search}
            onChange={filters.setSearch}
            placeholder="Search by name"
            className="[&_svg]:h-4"
          />
        </Card.Header>
        <Card.Body>
          <OrganizationsTable
            organizations={organizations}
            isLoading={false}
            isSearching={false}
            onEdit={() => undefined}
            onDelete={() => undefined}
          />
        </Card.Body>
        <Card.Footer>
          <Pagination
            currentPage={filters.page}
            pageSize={filters.pageSize}
            totalCount={organizations.length}
            onPageChange={filters.setPage}
            onPageSizeChange={filters.setPageSize}
          />
        </Card.Footer>
      </Card>
    </div>
  );
}
