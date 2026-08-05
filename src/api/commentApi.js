import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const commentApi = {
  getList: (ticketId) => axiosClient.get(ENDPOINTS.COMMENTS.LIST(ticketId)).then((res) => res.data),
  create: (ticketId, content) =>
    axiosClient.post(ENDPOINTS.COMMENTS.CREATE(ticketId), { content }).then((res) => res.data),
  // NOTE: update/delete target the comment directly (not nested under /tickets/{id})
  update: (commentId, content) =>
    axiosClient.patch(ENDPOINTS.COMMENTS.UPDATE(commentId), { content }).then((res) => res.data),
  remove: (commentId) =>
    axiosClient.delete(ENDPOINTS.COMMENTS.DELETE(commentId)).then((res) => res.data),
};
