import { NavLink, Outlet } from "react-router";
import { useAuth } from "./auth";

const Layout = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <nav>
        {user ? <>
          <span>{user}</span>
          <button onClick={logout}>Logout</button>
          </> : <NavLink to="login"/>
        }
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : "nav-element"}>
          Home
        </NavLink>
        <NavLink to="/movies" className={({ isActive }) => isActive ? "active" : "nav-element"}>
          Movies
        </NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
