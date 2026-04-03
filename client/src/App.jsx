import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Features from './pages/Features';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import Settings from './pages/Settings';
import PremiumCareConnect from './pages/PremiumCareConnect';
import useAuthStore from './store/authStore';
import Contact from './pages/Contact';
import About from './pages/About';

// Private Route Component
const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Premium Route Component
const PremiumRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();
  return isAuthenticated && user?.subscriptionTier === 'premium' ? children : <Navigate to="/pricing" />;
};

function App() {
  const { initialize } = useAuthStore();

  // Initialize auth state from localStorage on app load
  useEffect(() => {
    initialize();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout><LandingPage /></Layout>} />
        <Route path="/login" element={<Layout><Login /></Layout>} />
        <Route path="/register" element={<Layout><Register /></Layout>} />
        <Route path="/pricing" element={<Layout><Pricing /></Layout>} />
        <Route path="/features" element={<Layout><Features /></Layout>} />
        <Route path="/about" element={<Layout><About/></Layout>} />
        <Route path="/contact" element={<Layout><Contact/></Layout>} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            </Layout>
          }
        />

        <Route
          path="/settings"
          element={
            <Layout>
              <PrivateRoute>
                <Settings />
              </PrivateRoute>
            </Layout>
          }
        />

        {/* Premium Routes */}
        <Route
          path="/call/:sessionId"
          element={
            <Layout>
              <PremiumRoute>
                <Dashboard />
              </PremiumRoute>
            </Layout>
          }
        />

        <Route
          path="/premium-care"
          element={
            <Layout>
              <PremiumRoute>
                <PremiumCareConnect />
              </PremiumRoute>
            </Layout>
          }
        />

        <Route path="/upgrade-premium" element={<Layout><Pricing /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
