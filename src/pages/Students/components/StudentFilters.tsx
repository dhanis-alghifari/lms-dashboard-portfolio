import { SearchInput } from '@/components/SearchInput';
import { FilterDropdown } from '@/components/FilterDropdown';
import type { OrganizationItem } from '@/types/organization.types';
import type { StudentStatus } from '../types/students.types';

interface StudentsFiltersProps {
  activeStatus: StudentStatus;
  searchValue: string;
  onSearchChange: (value: string) => void;
  activeCohort: string;
  onCohortChange: (value: string) => void;
  itemCount?: number;
  cohortOptions?: OrganizationItem[];
}

export function StudentsFilters({
  activeStatus,
  searchValue,
  onSearchChange,
  activeCohort,
  onCohortChange,
  itemCount = 0,
  cohortOptions = [],
}: StudentsFiltersProps) {
  const titleLabel = activeStatus === 'enrolled' ? 'Students' : 'Pending Invitations';

  return (
    <div className="flex h-19 w-full items-center justify-between px-5">
      <h2 className="text-foreground text-base font-semibold">
        {titleLabel}{' '}
        <span className="text-muted-foreground text-sm font-normal">({itemCount})</span>
      </h2>

      <div className="flex items-center gap-2.5">
        <SearchInput
          value={searchValue}
          onChange={onSearchChange}
          placeholder="Search by name or email..."
        />
        <FilterDropdown value={activeCohort} onValueChange={onCohortChange}>
          <FilterDropdown.Trigger placeholder="All Cohorts" />
          <FilterDropdown.Content>
            <FilterDropdown.Item value="all">All Cohorts</FilterDropdown.Item>
            {cohortOptions.map((item) => (
              <FilterDropdown.Item key={item.id} value={item.id}>
                {item.name}
              </FilterDropdown.Item>
            ))}
          </FilterDropdown.Content>
        </FilterDropdown>
      </div>
    </div>
  );
}
