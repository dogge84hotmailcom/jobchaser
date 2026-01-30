import { useState } from 'react'
import './App.css'
import JobList from './components/joblist'
import {jobs} from './data'

function App() {
  

  return (
    <>
      <JobList jobs = {jobs}/>
    </>
  )
}

export default App
