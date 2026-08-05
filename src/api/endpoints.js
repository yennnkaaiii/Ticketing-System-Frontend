// Central place to define all REST endpoints consumed by the frontend.
// Matches the actual FastAPI backend source code (routers/*.py).
// If a path changes, only this file needs to be updated.

export const ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    // NOTE: backend has no refresh-token endpoint. A 401 logs the user out
    // directly (see axiosClient.js) instead of attempting a silent refresh.
  },
  USERS: {
    LIST: '/users',
    DETAIL: (id) => `/users/${id}`,
    // NOTE: there is no "update my own profile" endpoint in this backend.
    // The Profile page's edit form is disabled with an explanatory note.
  },
  TICKETS: {
    LIST: '/tickets',
    DETAIL: (id) => `/tickets/${id}`,
    CREATE: '/tickets',
    UPDATE: (id) => `/tickets/${id}`,
    ASSIGN: (id) => `/tickets/${id}/assign`,
    STATUS: (id) => `/tickets/${id}/status`,
    PRIORITY: (id) => `/tickets/${id}/priority`,
    // NOTE: no DELETE /tickets/{id}, and no /tickets/{id}/history endpoint
    // in the backend. Ticket deletion and the "Riwayat" tab's data fetch
    // are intentionally not implemented on the frontend.
  },
  COMMENTS: {
    LIST: (ticketId) => `/tickets/${ticketId}/comments`,
    CREATE: (ticketId) => `/tickets/${ticketId}/comments`,
    // update/delete are NOT nested under /tickets/{id} in this backend.
    UPDATE: (commentId) => `/comments/${commentId}`,
    DELETE: (commentId) => `/comments/${commentId}`,
  },
  ATTACHMENTS: {
    LIST: (ticketId) => `/tickets/${ticketId}/attachments`,
    UPLOAD: (ticketId) => `/tickets/${ticketId}/attachments`,
    // download is NOT nested under /tickets/{id} in this backend.
    DOWNLOAD: (attachmentId) => `/attachments/${attachmentId}/download`,
    // NOTE: no DELETE /attachments/{id} endpoint.
  },
  DASHBOARD: {
    SUMMARY: '/dashboard/summary',
  },
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: (id) => `/notifications/${id}/read`,
    // NOTE: no bulk "mark all read" or "unread count" endpoint. Both are
    // derived/simulated client-side (see notificationSlice.js).
  },
  ACTIVITY_LOG: {
    LIST: '/activity-logs',
  },
};
