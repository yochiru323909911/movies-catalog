import { Navigate, useLocation, Outlet } from "react-router";
import { useAuth } from "./auth";

const ProtectedRoute = ({ }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user)
        return <Navigate to="/login" state={{ from: location }} replace />;
    return <Outlet />;
}

export default ProtectedRoute;