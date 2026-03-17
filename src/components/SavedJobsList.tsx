import type { SavedJob } from "../types/savedJobs";
import SavedJobItem from "../components/SavedJobsItem";

type Props = {
  jobs: SavedJob[];
};

export default function SavedJobsList({ jobs }: Props) {
  if (jobs.length === 0) return <p>No saved jobs yet</p>;

  return (
    <ul className="saved-job-list">
      {jobs.map((job) => (
        <SavedJobItem key={job.id} job={job} />
      ))}
    </ul>
  );
}
