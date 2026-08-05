import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const userApi = {
  // params supports: role, skip, limit
  getList: (params) => axiosClient.get(ENDPOINTS.USERS.LIST, { params }).then((res) => res.data),
  getDetail: (id) => axiosClient.get(ENDPOINTS.USERS.DETAIL(id)).then((res) => res.data),
  // NOTE: no "update own profile" endpoint exists in this backend.
};
