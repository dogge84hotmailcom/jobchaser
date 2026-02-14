import "./App.css";

import { RouterProvider } from "react-router-dom";
import { router } from "./router";

// 'https://jobsearch.api.jobtechdev.se/search'

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
