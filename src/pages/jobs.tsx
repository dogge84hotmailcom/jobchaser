import JobList from "../components/joblist";
import SearchInput from "../components/search";
import { useState, useEffect } from "react";
import type { Job } from "../components/types/apijobs";

export default function Jobs() {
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

  const [searchword, setSearchWord] = useState("");

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchWord(event.target.value);
  };

  const filteredJobs = searchword
    ? results.filter((j) =>
        j.headline.toLowerCase().includes(searchword.toLowerCase().trim()),
      )
    : results;

  console.log("results:", results);
  console.log("filteredJobs:", filteredJobs);

  const handleLoadMore = () => {
    setOffset((prev) => prev + 12);
  };

  return (
    <>
      <SearchInput
        searchword={searchword}
        onSearchChange={handleSearchChange}
      />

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
