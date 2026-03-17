import type { Job } from "../types/apijobs.ts";
import JobItem from "./jobitem.tsx";

type PropContract = { results: Job[] };

export default function JobList({ results }: PropContract) {
  return (
    <>
      <ul className="job-list">
        {results.length === 0 ? (
          <li>No jobs</li>
        ) : (
          // Skapa en unik key så att inte ett jobb visas fler än en gång
          results.map((job, index) => {
            const uniqueKey = `${job.id}-${job.headline}-${index}`;
            return <JobItem key={uniqueKey} job={job} />;
          })
        )}
      </ul>
    </>
  );
}
