import BlackOps3Index from "./BlackOps3Index.jsx"
import BlackOps4Index from "./BlackOps4Index.jsx";
import DerEisen from "./DerEisen.jsx";
import HomePageIndex from "./HomePageIndex.jsx";


export const ROUTES = [
  {
    path: "/bo3",
    element: <BlackOps3Index />
  }, {
    path: "/",
    element: <HomePageIndex />
  }, {
    path: "/bo4",
    element: <BlackOps4Index />
  }, {
    path: "/bo3/derEisen",
    element: <DerEisen />
  }
];
