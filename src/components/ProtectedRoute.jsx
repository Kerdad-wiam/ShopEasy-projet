import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isAdmin = localStorage.getItem("role") === "admin";

  if (!isAdmin) {
    // Machi admin → rje3 l lcatalogue
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;