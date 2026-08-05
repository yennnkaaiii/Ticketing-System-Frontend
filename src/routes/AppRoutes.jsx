import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleGuard from './RoleGuard';
import MainLayout from '../components/layout/MainLayout';

import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import TicketList from '../pages/TicketList';
import TicketDetail from '../pages/TicketDetail';
import CreateTicket from '../pages/CreateTicket';
import EditTicket from '../pages/EditTicket';
import Profile from '../pages/Profile';
import ActivityLog from '../pages/ActivityLog';
import Forbidden from '../pages/Forbidden';
import NotFound from '../pages/NotFound';

import { ROLES } from '../utils/constants';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/403" element={<Forbidden />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/tickets" element={<TicketList />} />
          <Route path="/tickets/:id" element={<TicketDetail />} />

          {/* Only User (Pelapor) may create tickets */}
          <Route element={<RoleGuard allow={[ROLES.USER]} />}>
            <Route path="/tickets/create" element={<CreateTicket />} />
            <Route path="/tickets/:id/edit" element={<EditTicket />} />
          </Route>

          {/* The backend filters /activity-logs to the current user's own
              activity (not a system-wide log), so every role can view it. */}
          <Route path="/activity-log" element={<ActivityLog />} />

          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
