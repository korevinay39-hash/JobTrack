import { NavLink, Outlet } from "react-router-dom";
export default function Layout() {
  return <div className="container">
    <header className="header">
      <NavLink to="/" className="brand">JobTrack</NavLink>
      <nav><NavLink to="/">Dashboard</NavLink><NavLink to="/applications">Applications</NavLink><NavLink to="/applications/new" className="button">+ Add Job</NavLink></nav>
    </header>
    <Outlet />
    <footer>JobTrack • Keep your job search organized</footer>
  </div>;
}
