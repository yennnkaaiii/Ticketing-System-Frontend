import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const notificationApi = {
  getList: (params) => axiosClient.get(ENDPOINTS.NOTIFICATIONS.LIST, { params }).then((res) => res.data),
  markRead: (id) => axiosClient.patch(ENDPOINTS.NOTIFICATIONS.MARK_READ(id)).then((res) => res.data),
  // NOTE: no bulk "mark all read" or "unread count" endpoint in this backend.
  // Both are derived/simulated client-side in notificationSlice.
};
