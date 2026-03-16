import { useFilterStore } from "../store/filterstore";

export default function FilterPanel() {
  const employerFilter = useFilterStore((state) => state.employerFilter);
  const locationFilter = useFilterStore((state) => state.locationFilter);
  const deadlineFilter = useFilterStore((state) => state.deadlineFilter);

  const setEmployerFilter = useFilterStore((state) => state.setEmployerFilter);
  const setLocationFilter = useFilterStore((state) => state.setLocationFilter);
  const setDeadlineFilter = useFilterStore((state) => state.setDeadlineFilter);

  const clearFilters = useFilterStore((state) => state.clearFilters);

  return (
    <div className="filter-panel">
      <h3>Filters:</h3>

      <input
        className="filter-panel-input"
        type="text"
        placeholder="Employer name..."
        value={employerFilter}
        onChange={(e) => setEmployerFilter(e.target.value)}
      />

      <input
        className="filter-panel-input"
        type="text"
        placeholder="Location..."
        value={locationFilter}
        onChange={(e) => setLocationFilter(e.target.value)}
      />

      <label>
        Last application date:
        <input
          className="filter-panel-input"
          type="date"
          placeholder="Last application date..."
          value={deadlineFilter}
          onChange={(e) => setDeadlineFilter(e.target.value)}
        />
      </label>
    </div>
  );
}
