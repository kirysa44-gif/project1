import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedQuizRoute() {
    const justRegistered = localStorage.getItem("justRegistered");

    if (!justRegistered) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
