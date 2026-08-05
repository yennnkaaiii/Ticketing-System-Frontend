import axiosClient from './axiosClient';
import { ENDPOINTS } from './endpoints';

export const authApi = {
  login: (payload) => axiosClient.post(ENDPOINTS.AUTH.LOGIN, payload).then((res) => res.data),
  register: (payload) => axiosClient.post(ENDPOINTS.AUTH.REGISTER, payload).then((res) => res.data),
  logout: (accessToken) =>
    axiosClient
      .post(
        ENDPOINTS.AUTH.LOGOUT,
        undefined,
        accessToken ? { headers: { Authorization: `Bearer ${accessToken}` } } : undefined
      )
      .then((res) => res.data),
  getMe: () => axiosClient.get(ENDPOINTS.AUTH.ME).then((res) => res.data),
};
