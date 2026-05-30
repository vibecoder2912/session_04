// src/components/TodoFilters.tsx
import type { Filter } from "../types";

type TodoFiltersProps = {
  currentFilter: Filter;
  onChangeFilter: (filter: Filter) => void;
  onClearCompleted: () => void;
  canClearCompleted: boolean;
};

export function TodoFilters({
  currentFilter,
  onChangeFilter,
  onClearCompleted,
  canClearCompleted
}: TodoFiltersProps) {
  const filters: Filter[] = ["all", "active", "completed"];

  return (
    <div className="toolbar">
      <div className="filters" role="tablist" aria-label="Todo filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`filter-btn${currentFilter === filter ? " active" : ""}`}
            onClick={() => onChangeFilter(filter)}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="ghost-btn"
        onClick={onClearCompleted}
        disabled={!canClearCompleted}
      >
        Clear completed
      </button>
    </div>
  );
}