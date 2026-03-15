import { createBrowserRouter } from "react-router-dom";
import Jobs from "./pages/jobs";
import Signup from "./pages/signup";
import Signin from "./pages/signin";
import AppLayout from "./applayout";
import SavedJobs from "./pages/savedJobs.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,

    children: [
      { path: "/jobs", element: <Jobs /> },
      { path: "/signup", element: <Signup /> },
      { path: "/signin", element: <Signin /> },
      {
        path: "/saved-jobs",
        element: (
          <ProtectedRoute>
            <SavedJobs />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
