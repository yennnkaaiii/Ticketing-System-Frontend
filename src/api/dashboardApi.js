import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const dashboardApi = {
  // Backend returns: { totalTickets, openCount, assignedCount,
  // inProgressCount, qaCount, doneCount, byStatus: [...], byPriority: [...] }
  // (snake_case on the wire, auto-converted to camelCase by axiosClient).
  // Mapped to the app's internal summary shape in dashboardSlice.js.
  getSummary: () => axiosClient.get(ENDPOINTS.DASHBOARD.SUMMARY).then((res) => res.data),
};
