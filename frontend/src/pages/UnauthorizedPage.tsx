/**
 * Unauthorized Page
 *
 * Page displayed when user lacks permissions to access a resource.
 * Provides clear messaging and navigation options.
 *
 * @module pages/UnauthorizedPage.tsx
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UnauthorizedPage.css';

/**
 * Unauthorized page component
 */
const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="unauthorized-page">
      <div className="unauthorized-container">
        <div className="unauthorized-content">
          <h1 className="error-code">403</h1>
          <h2 className="error-title">Unauthorized Access</h2>
          <p className="error-message">
            You do not have permission to access this resource.
          </p>
          <p className="error-description">
            Please contact an administrator if you believe this is an error.
          </p>

          <div className="action-buttons">
            <button
              className="btn btn--primary"
              onClick={() => navigate('/dashboard')}
            >
              Go to Dashboard
            </button>
            <button
              className="btn btn--secondary"
              onClick={() => navigate('/')}
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;

