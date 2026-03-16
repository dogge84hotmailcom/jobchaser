import type { NewJob } from "./types/addNewJob";
import { useState } from "react";
import type { Job } from "./types/apijobs";
import type { SavedJob } from "./types/savedJobs";
import { useAuthStore } from "../store/authstore";

type AddJobFormProps = {
  setSavedJobs: React.Dispatch<React.SetStateAction<SavedJob[]>>;
  setLatestJob: React.Dispatch<React.SetStateAction<SavedJob | null>>;
};

export default function AddJobForm({
  setSavedJobs,
  setLatestJob,
}: AddJobFormProps) {
  const [newJob, setNewJob] = useState<NewJob>({
    headline: "",
    employer: { name: "" },
    workplace_address: { city: "" },
  });

  const token = useAuthStore((state) => state.token);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "headline") {
      setNewJob({ ...newJob, headline: value });
    } else if (name === "employer.name") {
      setNewJob({ ...newJob, employer: { ...newJob.employer, name: value } });
    } else if (name === "workplace_address.city") {
      setNewJob({
        ...newJob,
        workplace_address: { ...newJob.workplace_address, city: value },
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(newJob);

    // POST till backend

    const bodyToSend = {
      job_title: newJob.headline,
      job_employer: newJob.employer.name,
      city: newJob.workplace_address.city,
    };

    console.log("Token från localStorage:", token); // Logga tokenen
    console.log("Token finns:", !!token); // Är den här?

    const result = await fetch("http://localhost:3000/jobs/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(bodyToSend),
    });

    console.log(result.status);

    if (!result.ok) {
      console.error("Something went wrong");
      return;
    }
    const savedJob = await result.json();
    setSavedJobs((prev) => [...prev, savedJob]);
    setLatestJob(savedJob);

    setNewJob({
      headline: "",
      employer: { name: "" },
      workplace_address: { city: "" },
    });
  };

  return (
    <>
      <form className="addjob-form" onSubmit={handleSubmit}>
        <label>
          {" "}
          Job title:
          <input
            type="text"
            name="headline"
            value={newJob.headline}
            onChange={handleChange}
          ></input>
        </label>
        <label>
          {" "}
          Job employer:
          <input
            className="addjob-input"
            type="text"
            name="employer.name"
            value={newJob.employer.name}
            onChange={handleChange}
          ></input>
        </label>
        <label>
          {" "}
          Job location:
          <input
            className="addjob-input"
            type="text"
            name="workplace_address.city"
            value={newJob.workplace_address.city}
            onChange={handleChange}
          ></input>
        </label>

        <button className="form-btn" type="submit">
          Create Job
        </button>
      </form>
    </>
  );
}
