import type { Job } from "./types/apijobs.ts";
import JobItem from "./jobitem.tsx";

type PropContract = { results: Job[] };

export default function JobList({ results }: PropContract) {
  return (
    <>
      <ul className="job-list">
        {results.length === 0 ? (
          <li>No jobs</li>
        ) : (
          results.map((job) => {
            return <JobItem key={job.id} job={job} />;
          })
        )}
      </ul>
    </>
  );
}
