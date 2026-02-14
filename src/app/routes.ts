import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/landing";
import { Demo } from "./pages/demo";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/demo",
    Component: Demo,
  },
]);
