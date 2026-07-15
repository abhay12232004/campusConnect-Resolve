// ============================================================
// components/ProtectedRoute.jsx
// Wraps a page element in App.jsx's route definitions.
// - If nobody is logged in -> redirect to /login
// - If `roles` is passed and the user's role isn't in it ->
//   redirect to their own dashboard (prevents a student from
//   visiting /admin by typing the URL directly)
// ============================================================
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const dashboardForRole = {
  student: "/student",
  staff: "/staff",
  admin: "/admin",
};

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={dashboardForRole[user.role] || "/"} replace />;
  }
  return children;
};

export default ProtectedRoute;
