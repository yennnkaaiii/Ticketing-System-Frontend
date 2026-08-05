import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../hooks/useAuth';
import { selectAuthInitialized } from '../features/auth/authSlice';
import LoadingState from '../components/common/LoadingState';

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const initialized = useSelector(selectAuthInitialized);

  if (!initialized) {
    return <LoadingState label="Memverifikasi sesi..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
