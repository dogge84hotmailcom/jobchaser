import { useState } from 'react'
import './App.css'
import JobList from './components/joblist'
import {jobs} from './data'
import SearchInput from './components/search' 



function App() {
  
const [searchword, setSearchWord] = useState("")

const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setSearchWord(event.target.value)
}


const filteredJobs = searchword
? jobs.filter(j => j.position.toLowerCase().includes(searchword.toLowerCase().trim()))
: jobs


  return (
    <>
    <SearchInput searchword ={searchword} onSearchChange ={handleSearchChange}/>
      <JobList jobs = {filteredJobs}/>
    </>
  )
}

export default App
