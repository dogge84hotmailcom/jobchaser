import type {Job} from './types/job'
import JobItem from './jobitem.tsx'

type PropContract = {jobs: Job[]}


export default function JobList ({jobs} : PropContract) {

    return <>

    <ul>
        {jobs.length === 0 
         ? <li>Inga jobb</li>
         : jobs.map(job => {
            return <JobItem key={job.id} job={job}/>
        })}
    </ul>
    
    </>
    
}