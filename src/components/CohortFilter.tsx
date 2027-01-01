import type { OrganizationItem } from '@/types/organization.types';
import { FilterDropdown } from './FilterDropdown';

interface CohortFilterProps {
  value: string;
  onChange: (cohortId: string) => void;
  cohorts: OrganizationItem[];
  className?: string;
}

export function CohortFilter({ value, onChange, cohorts, className }: CohortFilterProps) {
  return (
    <FilterDropdown value={value} onValueChange={onChange}>
      <FilterDropdown.Trigger label="Cohort" placeholder="Select cohort" className={className} />
      <FilterDropdown.Content>
        {cohorts.map(({ id, name }) => (
          <FilterDropdown.Item key={id} value={id}>
            {name}
          </FilterDropdown.Item>
        ))}
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
