import { Navigate } from "react-router-dom";

export default function RequireAuth({ children }) {
    const user = localStorage.getItem("userData");
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
}
