import axios from 'axios';
import { deepCamelToSnake, deepSnakeToCamel } from '../utils/caseConversion';

// Empty by default so requests go through the Vite dev proxy (see
// vite.config.js) instead of hitting the backend directly, which would be
// blocked by the browser's CORS policy (the backend has no CORS support and
// we're not allowed to modify it).
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const axiosClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// --- Request: camelCase (how this frontend is written) -> snake_case
// (what the backend's plain Pydantic schemas expect), applied to both the
// JSON body and query params. File uploads (FormData) are left untouched.
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers ??= {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    const isFormData = typeof FormData !== 'undefined' && config.data instanceof FormData;
    if (config.data && !isFormData) {
      config.data = deepCamelToSnake(config.data);
    }
    if (config.params) {
      config.params = deepCamelToSnake(config.params);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// --- Response: snake_case (what the backend actually returns) -> camelCase
// (what every component/slice in this app is written against). Skipped for
// binary responses (file downloads use responseType: 'blob').
axiosClient.interceptors.response.use(
  (response) => {
    if (response.config?.responseType === 'blob') {
      return response;
    }
    if (response.data && typeof response.data === 'object') {
      response.data = deepSnakeToCamel(response.data);
    }
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const isAuthEndpoint = ['/login', '/register', '/logout'].some((p) =>
      error.config?.url?.includes(p)
    );

    if (status === 401 && !isAuthEndpoint) {
      // Redux owns session state. An event keeps this transport module free of
      // store imports/circular dependencies while allowing route guards to
      // redirect immediately after an expired or revoked JWT.
      window.dispatchEvent(new Event('auth:unauthorized'));
    }

    const normalizedError = {
      status,
      message:
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        'Terjadi kesalahan yang tidak diketahui',
      errors: error.response?.data?.errors || null,
    };

    return Promise.reject(normalizedError);
  }
);

export default axiosClient;
