import { createBrowserRouter } from "react-router-dom"
import Jobs from "./pages/jobs"
import Signup from './pages/signup'
import Signin from './pages/signin'
import AppLayout from './applayout'


export const router = createBrowserRouter ([
    {
        path: '/', element: <AppLayout />,

        children: [
            {path: '/jobs', element: < Jobs /> },
            {path: '/signup', element: < Signup />},
            {path: '/signin', element: < Signin />}
        ] 
    }
  
])