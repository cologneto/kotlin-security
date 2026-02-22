/**
 * Protected Route Component
 *
 * Wrapper component for protecting routes that require authentication.
 * Implements the Guard pattern for route protection.
 * Redirects unauthenticated users to login page.
 *
 * @module components/ProtectedRoute.tsx
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface ProtectedRouteProps {
  component: React.ComponentType<any>;
  requiredRoles?: string[];
}

/**
 * Protected route wrapper component
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  component: Component,
  requiredRoles = [],
}) => {
  const { isAuthenticated, hasAnyRole } = useAuth();

  // Check authentication
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access
  if (requiredRoles.length > 0 && !hasAnyRole(...requiredRoles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Component />;
};

export default ProtectedRoute;

