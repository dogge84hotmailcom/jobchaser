import type {Job} from './types/apijobs.ts'
import JobItem from './jobitem.tsx'

type PropContract = {results: Job[]}


export default function JobList ({results} : PropContract) {

    return <>

    <ul>
        {results.length === 0 
         ? <li>Inga jobb</li>
         : results.map(job => {
            return <JobItem key={job.id} job={job}/>
        })}
    </ul>
    
    </>
    
}