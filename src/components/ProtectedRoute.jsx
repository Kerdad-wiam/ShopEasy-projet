import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const role = localStorage.getItem("role");

  if (role !== "admin") {
    // Machi admin → rje3 l lcatalogue
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
