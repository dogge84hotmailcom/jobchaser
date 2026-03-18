// OBS - DENNA FIL ANVÄNDS ENDAST NÄR MAN VILL TESTA APPEN UTAN FETCH API

import type {Job} from './types/job'
import photosnap from './assets/photosnap.svg'
import manage from './assets/manage.svg'
import account from './assets/account.svg'
import myhome from './assets/myhome.svg'
import loopstudios from './assets/loop-studios.svg'
import faceit from './assets/faceit.svg'
import shortly from './assets/shortly.svg'
import insure from './assets/insure.svg'
import eyecam from './assets/eyecam-co.svg'
import theairfiltercompany from './assets/the-air-filter-company.svg'

export const jobs: Job[] = [
    {
      id: 1,
      company: "Photosnap",
      logo: photosnap,
      position: "Senior Frontend Developer",
      role: "Frontend",
      level: "Senior",
      postedAt: "1d ago",
      contract: "Full Time",
      location: "USA Only",
      languages: ["HTML", "CSS", "JavaScript"],
      tools: []
    },
    {
      id: 2,
      company: "Manage",
      logo: manage,
      position: "Fullstack Developer",
      role: "Fullstack",
      level: "Midweight",
      postedAt: "1d ago",
      contract: "Part Time",
      location: "Remote",
      languages: ["Python"],
      tools: ["React"]
    },
    {
      id: 3,
      company: "Account",
      logo: account,
      position: "Junior Frontend Developer",
      role: "Frontend",
      level: "Junior",
      postedAt: "2d ago",
      contract: "Part Time",
      location: "USA Only",
      languages: ["JavaScript"],
      tools: ["React", "Sass"]
    },
    {
      id: 4,
      company: "MyHome",
      logo: myhome,
      position: "Junior Frontend Developer",
      role: "Frontend",
      level: "Junior",
      postedAt: "5d ago",
      contract: "Contract",
      location: "USA Only",
      languages: ["CSS", "JavaScript"],
      tools: []
    },
    {
      id: 5,
      company: "Loop Studios",
      logo: loopstudios,
      position: "Software Engineer",
      role: "Fullstack",
      level: "Midweight",
      postedAt: "1w ago",
      contract: "Full Time",
      location: "Worldwide",
      languages: ["JavaScript", "Ruby"],
      tools: ["Sass"]
    },
    {
      id: 6,
      company: "FaceIt",
      logo: faceit,
      position: "Junior Backend Developer",
      role: "Backend",
      level: "Junior",
      postedAt: "2w ago",
      contract: "Full Time",
      location: "UK Only",
      languages: ["Ruby"],
      tools: ["RoR"]
    },
    {
      id: 7,
      company: "Shortly",
      logo: shortly,
      position: "Junior Developer",
      role: "Frontend",
      level: "Junior",
      postedAt: "2w ago",
      contract: "Full Time",
      location: "Worldwide",
      languages: ["HTML", "JavaScript"],
      tools: ["Sass"]
    },
    {
      id: 8,
      company: "Insure",
      logo: insure,
      position: "Junior Frontend Developer",
      role: "Frontend",
      level: "Junior",
      postedAt: "2w ago",
      contract: "Full Time",
      location: "USA Only",
      languages: ["JavaScript"],
      tools: ["Vue", "Sass"]
    },
    {
      id: 9,
      company: "Eyecam Co.",
      logo: eyecam,
      position: "Full Stack Engineer",
      role: "Fullstack",
      level: "Midweight",
      postedAt: "3w ago",
      contract: "Full Time",
      location: "Worldwide",
      languages: ["JavaScript", "Python"],
      tools: ["Django"]
    },
    {
      id: 10,
      company: "The Air Filter Company",
      logo: theairfiltercompany,
      position: "Front-end Dev",
      role: "Frontend",
      level: "Junior",
      postedAt: "1mo ago",
      contract: "Part Time",
      location: "Worldwide",
      languages: ["JavaScript"],
      tools: ["React", "Sass"]
    }
  ];
  
