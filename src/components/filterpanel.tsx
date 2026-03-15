import { useFilterStore } from "../store/filterstore";

export default function FilterPanel() {
  const textFilter = useFilterStore((state) => state.textFilter);
  const employerFilter = useFilterStore((state) => state.employerFilter);
  const locationFilter = useFilterStore((state) => state.locationFilter);

  const setTextFilter = useFilterStore((state) => state.setTextFilter);
  const setEmployerFilter = useFilterStore((state) => state.setEmployerFilter);
  const setLocationFilter = useFilterStore((state) => state.setLocationFilter);

  const clearFilters = useFilterStore((state) => state.clearFilters);

  return (
    <div className="filter-panel">
      <h3>Filters</h3>

      <input
        type="text"
        placeholder="Search job title..."
        value={textFilter}
        onChange={(e) => setTextFilter(e.target.value)}
      />

      <input
        type="text"
        placeholder="Employer name..."
        value={employerFilter}
        onChange={(e) => setEmployerFilter(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location..."
        value={locationFilter}
        onChange={(e) => setLocationFilter(e.target.value)}
      />
    </div>
  );
}
