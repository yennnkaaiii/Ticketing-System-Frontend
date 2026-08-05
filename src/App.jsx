import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AppRoutes from './routes/AppRoutes';
import {
  clearCredentials,
  initializeSession,
  selectAuthInitialized,
  selectIsAuthenticated,
} from './features/auth/authSlice';
import { fetchUserDirectory } from './features/users/userSlice';

export default function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const initialized = useSelector(selectAuthInitialized);

  // Always validate persisted credentials before rendering protected routes.
  useEffect(() => {
    dispatch(initializeSession());
  }, [dispatch]);

  // Axios emits this event for an expired/revoked JWT. Keeping the state
  // update here avoids coupling the HTTP client to the Redux store.
  useEffect(() => {
    const handleUnauthorized = () => dispatch(clearCredentials());
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [dispatch]);

  // The directory is only useful after the session has been verified.
  useEffect(() => {
    if (initialized && isAuthenticated) dispatch(fetchUserDirectory());
  }, [initialized, isAuthenticated, dispatch]);

  return <AppRoutes />;
}
