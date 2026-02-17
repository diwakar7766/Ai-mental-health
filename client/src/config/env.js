// Environment variables and API configuration
const API_BASE_URL =
  (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

const SOCKET_IO_URL =
  (import.meta.env.VITE_SOCKET_URL || API_BASE_URL).replace(/\/$/, '');

const ENV = {
  API_BASE_URL,
  SOCKET_IO_URL
};

export default ENV;
