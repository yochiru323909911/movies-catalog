import { useLocation, Navigate, Outlet } from "react-router";
import { useAuth } from "./auth";

const PublicOnlyRoute = ({ }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (user)
        return <Navigate to={location.state?.from || "/movies"} />;
    return <Outlet />;
}

export default PublicOnlyRoute;