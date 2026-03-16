import JobList from "../components/joblist";
import SearchInput from "../components/search";
import { useState, useEffect } from "react";
import type { Job } from "../components/types/apijobs";
import { useFilterStore } from "../store/filterstore";
import FilterPanel from "../components/filterpanel";

export default function Jobs() {
  // const [searchword, setSearchWord] = useState("");
  const [results, setResults] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    async function findAllJobs(): Promise<void> {
      try {
        if (offset === 0) {
          setLoading(true);
        }

        const getJobs = await fetch(
          `https://jobsearch.api.jobtechdev.se/search?limit=12&offset=${offset}`,
        );

        if (!getJobs.ok) throw new Error("Något gick fel vid hämtning!");

        const updatedJobs = await getJobs.json();

        console.log(updatedJobs);

        // gjorde denna för att visa tydligt att data laddas
        setTimeout(() => {
          if (offset === 0) {
            setResults(updatedJobs.hits);
          } else {
            setResults((prev) => [...prev, ...updatedJobs.hits]);
          }
          setLoading(false);
        }, 2000);
      } catch (error) {
        setLoading(false);
        setError("Fel vid hämtning");
      }
    }

    findAllJobs();
  }, [offset]);

  //const [searchword, setSearchWord] = useState("");

  const textFilter = useFilterStore((state) => state.textFilter);
  const setTextFilter = useFilterStore((state) => state.setTextFilter);

  const employerFilter = useFilterStore((state) => state.employerFilter);
  const locationFilter = useFilterStore((state) => state.locationFilter);
  const deadlineFilter = useFilterStore((state) => state.deadlineFilter);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTextFilter(event.target.value);
  };

  const filteredJobs = results.filter((job) => {
    const matchesText = textFilter
      ? job.headline.toLowerCase().includes(textFilter.toLowerCase().trim())
      : true;

    const matchesEmployer = employerFilter
      ? job.employer?.name
          ?.toLowerCase()
          .includes(employerFilter.toLowerCase().trim())
      : true;

    const matchesLocation = locationFilter
      ? job.workplace_address?.city
          ?.toLowerCase()
          .includes(locationFilter.toLowerCase().trim())
      : true;

    const matchesDeadline = deadlineFilter
      ? (job.application_deadline?.slice(0, 10) ?? "") >= deadlineFilter
      : true;

    return matchesText && matchesEmployer && matchesLocation && matchesDeadline;
  });

  console.log("results:", results);
  console.log("filteredJobs:", filteredJobs);

  const handleLoadMore = () => {
    setOffset((prev) => prev + 12);
  };

  return (
    <>
      <SearchInput
        searchword={textFilter}
        onSearchChange={(e) => setTextFilter(e.target.value)}
      />

      <FilterPanel />

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <>
          <h2>Search Results:</h2>
          <JobList results={filteredJobs} />
        </>
      )}

      <button onClick={handleLoadMore} className="load-more-btn">
        Load more jobs
      </button>
    </>
  );
}
