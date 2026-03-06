import JobList from "../components/joblist";
import SearchInput from "../components/search";
import { useState, useEffect } from "react";
import type { Job } from "../components/types/apijobs";
import AddJobForm from "../components/AddJobForm";
import type { SavedJob } from "../components/types/savedJobs";
import SavedJobItem from "../components/SavedJobsItem";
import SavedJobsList from "../components/SavedJobsList";

export default function Jobs() {
  const [results, setResults] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [latestJob, setLatestJob] = useState<SavedJob | null>(null);

  useEffect(() => {
    async function findAllJobs(): Promise<void> {
      try {
        setLoading(true);

        const getJobs = await fetch(
          "https://jobsearch.api.jobtechdev.se/search",
        );

        if (!getJobs.ok) throw new Error("Något gick fel vid hämtning!");

        const updatedJobs = await getJobs.json();

        console.log(updatedJobs);

        // gjorde denna för att visa tydligt att data laddas
        setTimeout(() => {
          setResults(updatedJobs.hits);
          setLoading(false);
        }, 2000);
      } catch (error) {
        setLoading(false);
        setError("Fel vid hämtning");
      }
    }

    findAllJobs();
  }, []);

  // hämta alla sparade jobb från databasen

  useEffect(() => {
    async function fetchSavedJobs() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:3000/jobs", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error("Kunde inte hämta sparade jobb");
        }

        const savedJobs = await response.json();
        setSavedJobs(savedJobs);
      } catch (err) {
        console.error("Fel vid hämtning av sparade jobb, ", err);
      }
    }

    fetchSavedJobs();
  }, []);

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
          <AddJobForm setSavedJobs={setSavedJobs} setLatestJob={setLatestJob} />

          {latestJob && <SavedJobItem job={latestJob} />}

          <h2>All saved jobs:</h2>
          <SavedJobsList jobs={savedJobs} />

          <h2>Search Results:</h2>
          <JobList results={filteredJobs} />
        </>
      )}
    </>
  );
}
