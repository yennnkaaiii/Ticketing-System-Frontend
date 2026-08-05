import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import ticketReducer from '../features/tickets/ticketSlice';
import commentReducer from '../features/comments/commentSlice';
import attachmentReducer from '../features/attachments/attachmentSlice';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import notificationReducer from '../features/notifications/notificationSlice';
import activityLogReducer from '../features/activityLog/activityLogSlice';
import userReducer from '../features/users/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketReducer,
    comments: commentReducer,
    attachments: attachmentReducer,
    dashboard: dashboardReducer,
    notifications: notificationReducer,
    activityLog: activityLogReducer,
    users: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: import.meta.env.DEV,
});
