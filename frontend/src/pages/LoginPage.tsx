/**
 * Login Page
 *
 * User login page with form validation.
 * Demonstrates Redux action dispatch and state management.
 * Implements authentication flow.
 *
 * @module pages/LoginPage.tsx
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';
import './LoginPage.css';

/**
 * Login page component
 */
const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, loading, error, clearError } = useAuth();

  const [formData, setFormData] = useState({
    username: 'admin',
    password: 'admin123',
  });

  const [validationError, setValidationError] = useState<string | null>(null);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setValidationError(null);
  };

  const validateForm = (): boolean => {
    if (!formData.username.trim()) {
      setValidationError('Username is required');
      return false;
    }
    if (!formData.password) {
      setValidationError('Password is required');
      return false;
    }
    if (formData.password.length < 6) {
      setValidationError('Password must be at least 6 characters');
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    login(formData);
  };

  if (loading) {
    return <LoadingSpinner message="Logging in..." />;
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <h1 className="login-title">Security API</h1>
          <p className="login-subtitle">Sign In to Your Account</p>

          {error && (
            <Alert
              type="error"
              message={error}
              onClose={clearError}
              autoClose={true}
            />
          )}

          {validationError && (
            <Alert
              type="warning"
              message={validationError}
              autoClose={false}
            />
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your username"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your password"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--large"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="login-footer">
            <p className="login-text">
              Don't have an account?{' '}
              <a href="/register" className="link">
                Sign up here
              </a>
            </p>
          </div>

          <div className="login-demo-info">
            <p className="demo-title">Demo Credentials:</p>
            <ul className="demo-list">
              <li><strong>Admin:</strong> admin / admin123</li>
              <li><strong>User:</strong> user / user123</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

