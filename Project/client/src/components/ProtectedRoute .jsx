import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ allowedRoles, redirectPath = "/giang-vien-login" }) {
  const user = JSON.parse(sessionStorage.getItem("user"));

  if (!user) {
    return <Navigate to={redirectPath} replace />;
  }

  // Hỗ trợ user.role là string hoặc array
  const roles = Array.isArray(user.role) ? user.role : [user.role];

  const hasAccess = roles.some(role => allowedRoles.includes(role));

  if (!hasAccess) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
