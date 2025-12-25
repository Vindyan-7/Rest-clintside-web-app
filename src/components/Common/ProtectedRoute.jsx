import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SectionLogin from './SectionLogin';

const ProtectedRoute = ({ children, section }) => {
  const { isAuthenticated, sectionAuth } = useAuth();

  // Check main authentication first
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If it's a section route, check section authentication
  if (section && !sectionAuth[section]) {
    return <SectionLogin section={section} />;
  }

  return children;
};

export default ProtectedRoute;
