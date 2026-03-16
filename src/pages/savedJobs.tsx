import { useState, useEffect } from "react";
import AddJobForm from "../components/AddJobForm";
import SavedJobsList from "../components/SavedJobsList";
import SavedJobItem from "../components/SavedJobsItem";
import type { SavedJob } from "../components/types/savedJobs";
import { useAuthStore } from "../store/authstore";

export default function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [latestJob, setLatestJob] = useState<SavedJob | null>(null);

  const token = useAuthStore((state) => state.token);

  // hämta alla sparade jobb från databasen

  useEffect(() => {
    async function fetchSavedJobs() {
      try {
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

  return (
    <div className="saved-jobs-page">
      <h2>Saved Jobs</h2>

      <AddJobForm setSavedJobs={setSavedJobs} setLatestJob={setLatestJob} />

      {latestJob && (
        <div className="latest-job">
          <h3>Latest Job Saved:</h3>
          <SavedJobItem job={latestJob} />
        </div>
      )}

      <h2>All saved jobs:</h2>
      <SavedJobsList jobs={savedJobs} />
    </div>
  );
}
