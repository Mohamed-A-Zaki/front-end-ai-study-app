import { CloseButton, Select } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { fieldClassNames } from "../../../shared/ui/classes";
import { GhostButton } from "../../../shared/ui/GhostButton";
import { TextField } from "../../../shared/ui/TextField";

type AdminTableToolbarProps = {
  searchLabel: string;
  searchPlaceholder: string;
  query: string;
  onQueryChange: (query: string) => void;
  filterLabel: string;
  filterValue: string;
  filterOptions: { value: string; label: string }[];
  onFilterChange: (value: string) => void;
  secondaryFilterLabel?: string;
  secondaryFilterValue?: string;
  secondaryFilterOptions?: { value: string; label: string }[];
  onSecondaryFilterChange?: (value: string) => void;
  sortValue: string;
  sortOptions: { value: string; label: string }[];
  onSortChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
  isFiltered: boolean;
  onClear: () => void;
};

export function AdminTableToolbar({
  searchLabel,
  searchPlaceholder,
  query,
  onQueryChange,
  filterLabel,
  filterValue,
  filterOptions,
  onFilterChange,
  secondaryFilterLabel,
  secondaryFilterValue,
  secondaryFilterOptions,
  onSecondaryFilterChange,
  sortValue,
  sortOptions,
  onSortChange,
  resultCount,
  totalCount,
  isFiltered,
  onClear,
}: AdminTableToolbarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end xl:flex-nowrap">
        <TextField
          label={searchLabel}
          placeholder={searchPlaceholder}
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          leftSection={<IconSearch size={18} stroke={2.2} />}
          rightSection={
            query ? (
              <CloseButton
                aria-label={`Clear ${searchLabel.toLowerCase()}`}
                onClick={() => onQueryChange("")}
              />
            ) : null
          }
          className="min-w-0 sm:min-w-[260px] sm:flex-1"
        />
        <Select
          label={filterLabel}
          data={filterOptions}
          value={filterValue}
          onChange={(value) => value && onFilterChange(value)}
          classNames={fieldClassNames}
          allowDeselect={false}
          checkIconPosition="right"
          className="w-full sm:w-44"
        />
        {secondaryFilterLabel &&
        secondaryFilterValue !== undefined &&
        secondaryFilterOptions &&
        onSecondaryFilterChange ? (
          <Select
            label={secondaryFilterLabel}
            data={secondaryFilterOptions}
            value={secondaryFilterValue}
            onChange={(value) => value && onSecondaryFilterChange(value)}
            classNames={fieldClassNames}
            allowDeselect={false}
            checkIconPosition="right"
            className="w-full sm:w-44"
          />
        ) : null}
        <Select
          label="Sort"
          data={sortOptions}
          value={sortValue}
          onChange={(value) => value && onSortChange(value)}
          classNames={fieldClassNames}
          allowDeselect={false}
          checkIconPosition="right"
          className="w-full sm:w-44"
        />
        <GhostButton
          type="button"
          onClick={onClear}
          disabled={!isFiltered}
          className="w-full sm:w-auto"
        >
          Reset
        </GhostButton>
      </div>

      <div className="flex items-center justify-between gap-3 border-t-2 border-line pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
        <span>
          Showing {resultCount} of {totalCount}
        </span>
        <span>{isFiltered ? "Filtered" : "All records"}</span>
      </div>
    </div>
  );
}
