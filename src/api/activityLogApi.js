import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const activityLogApi = {
  getList: (params) => axiosClient.get(ENDPOINTS.ACTIVITY_LOG.LIST, { params }).then((res) => res.data),
};
