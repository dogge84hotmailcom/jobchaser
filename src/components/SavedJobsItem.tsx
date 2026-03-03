import type { SavedJob } from "./types/savedJobs";

type Props = {
  job: SavedJob;
};

export default function SavedJobItem({ job }: Props) {
  return (
    <li>
      <h3>{job.job_title}</h3>
      <p>{job.job_employer}</p>
      <p>{job.city}</p>
    </li>
  );
}
