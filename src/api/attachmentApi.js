import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const attachmentApi = {
  getList: (ticketId) => axiosClient.get(ENDPOINTS.ATTACHMENTS.LIST(ticketId)).then((res) => res.data),
  upload: (ticketId, file, onUploadProgress) => {
    const formData = new FormData();
    formData.append('file', file);
    return axiosClient
      .post(ENDPOINTS.ATTACHMENTS.UPLOAD(ticketId), formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress,
      })
      .then((res) => res.data);
  },
  // NOTE: download is not nested under /tickets/{id} in this backend
  download: (attachmentId) =>
    axiosClient
      .get(ENDPOINTS.ATTACHMENTS.DOWNLOAD(attachmentId), { responseType: 'blob' })
      .then((res) => res.data),
  // NOTE: no DELETE /attachments/{id} endpoint in this backend.
};
