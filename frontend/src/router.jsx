import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ApplicationsList from "./pages/ApplicationsList";
import ApplicationForm from "./pages/ApplicationForm";
import ApplicationDetail from "./pages/ApplicationDetail";

const router = createBrowserRouter([
  { path: "/", element: <Layout />, children: [
    { index: true, element: <Dashboard /> },
    { path: "applications", element: <ApplicationsList /> },
    { path: "applications/new", element: <ApplicationForm /> },
    { path: "applications/:id", element: <ApplicationDetail /> },
    { path: "applications/:id/edit", element: <ApplicationForm /> }
  ]}
]);
export default router;
