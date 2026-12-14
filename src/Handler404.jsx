import { NavLink } from "react-router";

export default function Handler404() {
  return (
    <div>
        <h1>404 - Page Not Found</h1>
        <NavLink to="/">Go to Home</NavLink>
    </div>
  );
}