import type { Job } from "../types/apijobs";

type PropContract = { job: Job };

export default function JobItem({ job }: PropContract) {
  let lastDate = job.application_deadline
    ? new Date(job.application_deadline).toLocaleDateString()
    : "No last date for application";

  return (
    <li className="job-item">
      <h3>{job.headline}</h3>
      <p>{job.employer?.name}</p>
      <p>Last application date: {lastDate}</p>
      <p>Employer location: {job.workplace_address?.city ?? "unknown"}</p>
      {job.logo_url && (
        <img
          src={job.logo_url}
          alt={`${job.employer?.name ?? "Company"} logo`}
        />
      )}
      <p>
        <a href={job.webpage_url} target="_blank ">
          Link to company website
        </a>
      </p>
      <br></br>
    </li>
  );
}
