import useAuth from "../hooks/useAuth";
import useRole from "../hooks/useRole";
import Loading from "../components/Loading/Loading";
import { Navigate } from "react-router";

const AccessDenied = () => (
  <main className="min-h-screen flex items-center justify-center bg-base-200">
    <div className="text-center">
      <h1 className="text-2xl font-bold text-error">Access denied</h1>
      <p className="text-base-content/70">Your account does not have access to this page.</p>
    </div>
  </main>
);

export default function RoleRoute({ allowedRole, children }) {
  const { user, loading } = useAuth();
  const { role, roleLoading } = useRole();
  if (loading || roleLoading) return <Loading />;
  if (!user) return <Navigate to="/login" replace />;
  if (role !== allowedRole) return <AccessDenied />;
  return children;
}