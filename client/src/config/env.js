// Environment variables and API configuration
const ENV = {
    API_BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    SOCKET_IO_URL: import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'
};

export default ENV;
