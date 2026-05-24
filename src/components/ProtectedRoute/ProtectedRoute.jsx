import { Navigate } from "react-router-dom";
import { useAuthContext } from "../../hooks/useAuthContext";
import { usePermission } from "../../hooks/usePermission";

const ProtectedRoute = ({ children, permission }) => {

    const { isAuthenticated } = useAuthContext();
    const hasPermission = usePermission(permission);

    console.log("isAuthenticated:", isAuthenticated);
    console.log("permission requerido:", permission);
    console.log("hasPermission:", hasPermission);

    if (!isAuthenticated) return <Navigate to="/login" />;
    if (permission && !hasPermission) return <Navigate to="/home" />;

    return children;
};

export default ProtectedRoute;