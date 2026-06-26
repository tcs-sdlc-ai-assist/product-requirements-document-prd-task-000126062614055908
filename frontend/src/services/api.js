import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
  headers: {
    'Content-Type': 'application/json',
  },
});

/** Auth endpoint paths excluded from the global 401 handler. */
const AUTH_ENDPOINTS = ['/api/auth/login', '/api/auth/register'];

/**
 * Request interceptor — attach the Bearer token when present.
 */
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

/**
 * Response interceptor — on 401 from a non-auth endpoint, clear the session
 * and redirect to /login. Auth-endpoint 401s (bad credentials) are passed
 * through so the calling component can show an inline error.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const requestUrl = error.config?.url ?? '';
      const isAuthEndpoint = AUTH_ENDPOINTS.some((ep) => requestUrl.includes(ep));

      if (!isAuthEndpoint) {
        sessionStorage.removeItem('authToken');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export default api;
