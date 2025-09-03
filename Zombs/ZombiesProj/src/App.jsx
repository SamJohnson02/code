import { RouterProvider } from "react-router-dom";

import { router } from "./router.jsx";
import "./index.css";
import NavBar from './NavBar.jsx'

export default function App() {
  return (
    <>
      <NavBar />
      <div className="App">
        <RouterProvider router={router} />
      </div>
    </>
  );
}
