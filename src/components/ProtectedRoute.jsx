import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
  // Read role from mock auth storage
  const userRole = localStorage.getItem('userRole');

  if (!userRole) {
    // User is not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && userRole !== allowedRole) {
    // User is logged in but doesn't have the correct role for this route.
    // Redirect them to their respective dashboard.
    return <Navigate to={userRole === 'restaurant' ? '/restaurant-dashboard' : '/customer-dashboard'} replace />;
  }

  // User is authorized
  return children;
};

export default ProtectedRoute;
