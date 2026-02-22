/**
 * Profile Page
 *
 * User profile management page.
 * Allows users to change their password.
 * Demonstrates password change functionality with validation.
 *
 * @module pages/ProfilePage.tsx
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';
import './ProfilePage.css';

/**
 * Profile page component
 */
const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { username, email, changePassword, loading, error, clearError } = useAuth();

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setValidationErrors(prev => ({
      ...prev,
      [name]: '',
    }));
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }

    if (!formData.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (formData.newPassword.length < 6) {
      errors.newPassword = 'New password must be at least 6 characters';
    }

    if (formData.newPassword !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    changePassword(formData);
    setFormData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setSuccessMessage('Password changed successfully!');
    setShowPasswordForm(false);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="profile-page">
      <nav className="profile-nav">
        <button onClick={() => navigate('/dashboard')} className="nav-back">
          ← Back to Dashboard
        </button>
      </nav>

      <main className="profile-content">
        <div className="container">
          <h1 className="profile-title">Your Profile</h1>

          {error && (
            <Alert
              type="error"
              message={error}
              onClose={clearError}
              autoClose={true}
            />
          )}

          {successMessage && (
            <Alert
              type="success"
              message={successMessage}
              autoClose={true}
            />
          )}

          <div className="profile-card">
            <div className="profile-section">
              <h2>Profile Information</h2>
              <div className="profile-info">
                <div className="info-row">
                  <label>Username:</label>
                  <span>{username}</span>
                </div>
                <div className="info-row">
                  <label>Email:</label>
                  <span>{email}</span>
                </div>
              </div>
            </div>

            <div className="profile-section">
              <h2>Security</h2>
              <button
                className="btn btn--primary"
                onClick={() => setShowPasswordForm(!showPasswordForm)}
              >
                {showPasswordForm ? 'Cancel' : 'Change Password'}
              </button>

              {showPasswordForm && (
                <form onSubmit={handleSubmit} className="password-form">
                  <div className="form-group">
                    <label htmlFor="currentPassword" className="form-label">
                      Current Password
                    </label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleChange}
                      className={`form-input ${validationErrors.currentPassword ? 'form-input--error' : ''}`}
                      placeholder="Enter current password"
                      disabled={loading}
                    />
                    {validationErrors.currentPassword && (
                      <span className="form-error">{validationErrors.currentPassword}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="newPassword" className="form-label">
                      New Password
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      className={`form-input ${validationErrors.newPassword ? 'form-input--error' : ''}`}
                      placeholder="Enter new password"
                      disabled={loading}
                    />
                    {validationErrors.newPassword && (
                      <span className="form-error">{validationErrors.newPassword}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword" className="form-label">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`form-input ${validationErrors.confirmPassword ? 'form-input--error' : ''}`}
                      placeholder="Confirm new password"
                      disabled={loading}
                    />
                    {validationErrors.confirmPassword && (
                      <span className="form-error">{validationErrors.confirmPassword}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn--success"
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;

