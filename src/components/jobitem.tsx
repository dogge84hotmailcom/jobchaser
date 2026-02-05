import type {Job} from './types/apijobs'


type PropContract = {job: Job}


export default function JobItem ({job} : PropContract){
    
    return (

        <li>
            <h3>{job.headline}</h3>
            <img src={job.logo_url} alt={`${job.employer?.name} logo`} />
            <p>{job.application_deadline}</p>
            <p>{job.workplace_address?.city}</p>
            <p>{job.webpage_url}</p>
        </li>    

    )
}