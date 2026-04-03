import { create } from 'zustand';

const useAuthStore = create((set, get) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,

    // Initialize from localStorage
    initialize: () => {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        if (token && user) {
            set({
                token,
                user: JSON.parse(user),
                isAuthenticated: true
            });
        }
    },

    // Set user
    setUser: (user) => set({ user }),

    // Set token
    setToken: (token) => {
        localStorage.setItem('token', token);
        set({ token, isAuthenticated: !!token });
    },

    // Login
    login: (user, token) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        set({ user, token, isAuthenticated: true });
    },

    // Register
    register: (user, token) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        set({ user, token, isAuthenticated: true });
    },

    // Logout
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ user: null, token: null, isAuthenticated: false });
    },

    // Update user
    updateUser: (userData) => {
        const updatedUser = { ...get().user, ...userData };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        set({ user: updatedUser });
    },

    // Set loading
    setLoading: (loading) => set({ loading })
}));

export default useAuthStore;
