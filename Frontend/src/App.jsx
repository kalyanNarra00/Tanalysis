import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './modules/Auth/ProtectedRoute';
import './App.css';

// Lazy loading components for code splitting
const RegisterPage = lazy(() => import('./modules/Auth/components/RegisterPage'));
const LoginPage = lazy(() => import('./modules/Auth/components/LoginPage'));
const LogoutPage = lazy(() => import('./modules/Auth/components/LogoutPage'));
const Dashboard = lazy(() => import('./modules/Dashboard/Dashboard'));
const AnalyticsPage = lazy(() => import('./modules/Analytics/AnalyticsPage'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="min-h-screen bg-[#0a0c10] flex items-center justify-center text-[#10b981]">Loading...</div>}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute>
              <AnalyticsPage />
            </ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
