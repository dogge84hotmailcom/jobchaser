import type {Job} from './types/job'


type PropContract = {job: Job}


export default function JobItem ({job} : PropContract){
    
    return (

        <li>
            <h3>{job.company}</h3>
            <img src={job.logo} alt={`${job.company} logo`} />
            <p>{job.position}</p>
            <p>{job.postedAt}</p>
            <p>{job.contract}</p>
            <p>{job.location}</p>
        </li>    

    )
}