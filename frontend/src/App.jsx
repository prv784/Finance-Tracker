import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

import HomePage          from './pages/HomePage';
import LoginPage         from './pages/LoginPage';
import RegisterPage      from './pages/RegisterPage';
import VerifyOtpPage     from './pages/VerifyOtpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage  from './pages/ResetPasswordPage';
import DashboardPage     from './pages/DashboardPage';
import ExpensesPage      from './pages/ExpensesPage';
import IncomePage        from './pages/IncomePage';
import BudgetPage        from './pages/BudgetPage';
import AiAssistantPage   from './pages/AiAssistantPage';
import Layout            from './components/common/Layout';

const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-gray-500">Loading...</p>
    </div>
  </div>
);

const Protected = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Spinner />;
  return user
    ? children
    : <Navigate to="/login" replace state={{ from: location.pathname, authRequired: true }} />;
};

const Public = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/dashboard" replace /> : children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
      </Route>
      <Route path="/login"           element={<Public><LoginPage /></Public>} />
      <Route path="/register"        element={<Public><RegisterPage /></Public>} />
      <Route path="/verify-otp"      element={<Public><VerifyOtpPage /></Public>} />
      <Route path="/forgot-password" element={<Public><ForgotPasswordPage /></Public>} />
      <Route path="/reset-password"  element={<Public><ResetPasswordPage /></Public>} />
      <Route path="/" element={<Protected><Layout /></Protected>}>
        <Route path="dashboard"    element={<DashboardPage />} />
        <Route path="expenses"     element={<ExpensesPage />} />
        <Route path="income"       element={<IncomePage />} />
        <Route path="budgets"      element={<BudgetPage />} />
        <Route path="ai-assistant" element={<AiAssistantPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="top-right" toastOptions={{
          duration: 4000,
          style: { background: '#363636', color: '#fff', borderRadius: '10px' },
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }} />
      </BrowserRouter>
    </AuthProvider>
  );
}
