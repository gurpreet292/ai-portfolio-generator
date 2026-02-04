/**
 * Main App Component
 * Sets up routing and global providers
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Navbar from './components/layout/Navbar';
import PrivateRoute from './components/auth/PrivateRoute';
import ErrorBoundary from './components/shared/ErrorBoundary';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PortfolioEditor from './pages/PortfolioEditor';
import PortfolioPreview from './pages/PortfolioPreview';
import PublicPortfolio from './pages/PublicPortfolio';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <PortfolioProvider>
            <div className="min-h-screen bg-gray-50">
              <Navbar />
              <ToastContainer 
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
              />
              <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/portfolio/:slug" element={<PublicPortfolio />} />

              {/* Private Routes */}
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="/editor"
                element={
                  <PrivateRoute>
                    <PortfolioEditor />
                  </PrivateRoute>
                }
              />
              <Route
                path="/preview"
                element={
                  <PrivateRoute>
                    <PortfolioPreview />
                  </PrivateRoute>
                }
              />
            </Routes>
          </div>
        </PortfolioProvider>
      </AuthProvider>
    </Router>
  </ErrorBoundary>
  );
}

export default App;
