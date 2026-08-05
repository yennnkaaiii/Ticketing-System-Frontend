import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

// params supports: skip, limit, search, status, priority, type, picId, sortBy, sortOrder
// (axiosClient's request interceptor converts these to snake_case on the wire)
export const ticketApi = {
  getList: (params) => axiosClient.get(ENDPOINTS.TICKETS.LIST, { params }).then((res) => res.data),
  getDetail: (id) => axiosClient.get(ENDPOINTS.TICKETS.DETAIL(id)).then((res) => res.data),
  create: (payload) => axiosClient.post(ENDPOINTS.TICKETS.CREATE, payload).then((res) => res.data),
  update: (id, payload) => axiosClient.patch(ENDPOINTS.TICKETS.UPDATE(id), payload).then((res) => res.data),
  assign: (id, staffId) =>
    axiosClient.patch(ENDPOINTS.TICKETS.ASSIGN(id), { picId: staffId }).then((res) => res.data),
  updateStatus: (id, status) =>
    axiosClient.patch(ENDPOINTS.TICKETS.STATUS(id), { status }).then((res) => res.data),
  updatePriority: (id, priority) =>
    axiosClient.patch(ENDPOINTS.TICKETS.PRIORITY(id), { priority }).then((res) => res.data),
  // NOTE: the backend has no GET /tickets/{id}/history endpoint at all -
  // this is intentionally not implemented. See TicketHistoryTimeline.jsx.
};
