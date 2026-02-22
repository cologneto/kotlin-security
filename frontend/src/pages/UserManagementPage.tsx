/**
 * User Management Page
 *
 * Admin page for managing users.
 * Demonstrates complex Redux interactions and list rendering.
 * Shows user list with role management, activation/deactivation, and deletion.
 *
 * @module pages/UserManagementPage.tsx
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUser';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';
import './UserManagementPage.css';

/**
 * User management page component
 */
const UserManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    users,
    loading,
    operationLoading,
    error,
    fetchUsers,
    clearError,
    activateUser,
    deactivateUser,
    deleteUser,
  } = useUser();

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleActivate = (userId: number) => {
    if (window.confirm('Are you sure you want to activate this user?')) {
      activateUser(userId);
    }
  };

  const handleDeactivate = (userId: number) => {
    if (window.confirm('Are you sure you want to deactivate this user?')) {
      deactivateUser(userId);
    }
  };

  const handleDelete = (userId: number, username: string) => {
    if (window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      deleteUser(userId);
    }
  };

  const handleRefresh = () => {
    fetchUsers();
  };

  if (loading && users.length === 0) {
    return <LoadingSpinner message="Loading users..." />;
  }

  return (
    <div className="user-management-page">
      <nav className="management-nav">
        <button onClick={() => navigate('/dashboard')} className="nav-back">
          ← Back to Dashboard
        </button>
      </nav>

      <main className="management-content">
        <div className="container">
          <div className="page-header">
            <h1 className="page-title">User Management</h1>
            <button
              className="btn btn--refresh"
              onClick={handleRefresh}
              disabled={loading}
            >
              {loading ? 'Refreshing...' : '⟳ Refresh'}
            </button>
          </div>

          {error && (
            <Alert
              type="error"
              message={error}
              onClose={clearError}
              autoClose={true}
            />
          )}

          <div className="users-table-container">
            {users && users.length > 0 ? (
              <table className="users-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Roles</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id} className={!user.isActive ? 'row-inactive' : ''}>
                      <td>{user.id}</td>
                      <td className="cell-username">{user.username}</td>
                      <td className="cell-email">{user.email}</td>
                      <td>
                        <span className={`status-badge ${user.isActive ? 'status-active' : 'status-inactive'}`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <div className="roles-container">
                          {user.roles && user.roles.length > 0 ? (
                            user.roles.map((role, idx) => (
                              <span key={idx} className="role-badge-small">
                                {role.name}
                              </span>
                            ))
                          ) : (
                            <span className="empty-text">No roles</span>
                          )}
                        </div>
                      </td>
                      <td className="cell-actions">
                        {user.isActive ? (
                          <button
                            className="btn btn--small btn--warning"
                            onClick={() => handleDeactivate(user.id)}
                            disabled={operationLoading}
                            title="Deactivate user"
                          >
                            Deactivate
                          </button>
                        ) : (
                          <button
                            className="btn btn--small btn--success"
                            onClick={() => handleActivate(user.id)}
                            disabled={operationLoading}
                            title="Activate user"
                          >
                            Activate
                          </button>
                        )}
                        <button
                          className="btn btn--small btn--danger"
                          onClick={() => handleDelete(user.id, user.username)}
                          disabled={operationLoading}
                          title="Delete user"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty-state">
                <p>No users found</p>
              </div>
            )}
          </div>

          {operationLoading && (
            <div className="operation-loading">
              <p>Processing...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UserManagementPage;

