/**
 * Dashboard Page
 *
 * Main dashboard page for authenticated users.
 * Displays user information and navigation.
 * Demonstrates component composition and state management.
 *
 * @module pages/DashboardPage.tsx
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './DashboardPage.css';

/**
 * Dashboard page component
 */
const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { username, email, roles, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigateTo = (path: string) => {
    navigate(path);
  };

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h1>Security API</h1>
        </div>
        <div className="nav-menu">
          <button
            className="nav-link"
            onClick={() => navigateTo('/dashboard')}
          >
            Dashboard
          </button>
          <button
            className="nav-link"
            onClick={() => navigateTo('/profile')}
          >
            Profile
          </button>
          {isAdmin && (
            <button
              className="nav-link"
              onClick={() => navigateTo('/users')}
            >
              Users
            </button>
          )}
          <button
            className="nav-link nav-link--logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-content">
        <div className="container">
          <h2 className="page-title">Welcome to Dashboard</h2>

          <div className="dashboard-grid">
            {/* User Info Card */}
            <div className="card">
              <div className="card-header">
                <h3>Your Information</h3>
              </div>
              <div className="card-body">
                <div className="info-item">
                  <span className="info-label">Username:</span>
                  <span className="info-value">{username || 'N/A'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{email || 'N/A'}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Status:</span>
                  <span className="info-value status-badge">Active</span>
                </div>
              </div>
            </div>

            {/* Roles & Permissions Card */}
            <div className="card">
              <div className="card-header">
                <h3>Your Roles</h3>
              </div>
              <div className="card-body">
                {roles && roles.length > 0 ? (
                  <div className="roles-list">
                    {roles.map((role, index) => (
                      <span key={index} className="role-badge">
                        {role}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="empty-message">No roles assigned</p>
                )}
              </div>
            </div>

            {/* Admin Features Card */}
            {isAdmin && (
              <div className="card">
                <div className="card-header">
                  <h3>Admin Features</h3>
                </div>
                <div className="card-body">
                  <p>You have admin privileges. You can:</p>
                  <ul className="feature-list">
                    <li>Manage users</li>
                    <li>Assign roles to users</li>
                    <li>Activate/deactivate accounts</li>
                    <li>View user permissions</li>
                  </ul>
                  <button
                    className="btn btn--secondary"
                    onClick={() => navigateTo('/users')}
                  >
                    Go to User Management
                  </button>
                </div>
              </div>
            )}

            {/* Quick Actions Card */}
            <div className="card">
              <div className="card-header">
                <h3>Quick Actions</h3>
              </div>
              <div className="card-body">
                <button
                  className="btn btn--secondary"
                  onClick={() => navigateTo('/profile')}
                >
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;

