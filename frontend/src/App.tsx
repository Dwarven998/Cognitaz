import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthScreen from './pages/Login';
import Dashboard from './pages/Dashboard';

// We create an internal routing component so we can use the useAuth() hook
const AppRoutes = () => {
  const { user } = useAuth();
  
  // Check if user is in React state OR saved in localStorage (for page refreshes)
  const isAuthenticated = user !== null || !!localStorage.getItem('cognita_user_email');

  return (
    <Routes>
      {/* 1. Base route automatically routes to dashboard or login */}
      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
      
      {/* 2. Protect Login: If logged in, block access to Login and redirect to Dashboard */}
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <AuthScreen />} 
      />
      
      {/* 3. Protect Dashboard: If NOT logged in, block access to Dashboard and redirect to Login */}
      <Route 
        path="/dashboard" 
        element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />} 
      />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;