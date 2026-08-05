import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Usage: <Route element={<RoleGuard allow={[ROLES.PM_IT]} />}> ... </Route>
export default function RoleGuard({ allow = [] }) {
  const { hasRole } = useAuth();

  if (allow.length && !hasRole(...allow)) {
    return <Navigate to="/403" replace />;
  }

  return <Outlet />;
}
