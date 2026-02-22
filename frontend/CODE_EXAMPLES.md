# Frontend Code Examples & Patterns

This document provides practical examples of common patterns and operations.

## Table of Contents
1. [Using Redux Hooks](#using-redux-hooks)
2. [Authentication Flow](#authentication-flow)
3. [User Management](#user-management)
4. [Error Handling](#error-handling)
5. [Form Validation](#form-validation)

---

## Using Redux Hooks

### Authentication Hook

```typescript
import { useAuth } from '../hooks/useAuth';

const MyComponent: React.FC = () => {
  const { 
    isAuthenticated,    // boolean - Is user logged in?
    loading,           // boolean - Is request in progress?
    error,             // string | null - Error message
    roles,             // string[] - User roles
    username,          // string - Current username
    isAdmin,           // boolean - Is user admin?
    
    login,             // Function - Login user
    register,          // Function - Register user
    logout,            // Function - Logout user
    changePassword,    // Function - Change password
    hasRole,           // Function - Check if user has role
    hasAnyRole,        // Function - Check if user has any role
  } = useAuth();

  // Usage
  if (!isAuthenticated) {
    return <div>Not logged in</div>;
  }

  const handleLogin = () => {
    login({ username: 'admin', password: 'admin123' });
  };

  const isUserAdmin = isAdmin; // Direct check
  const hasPermission = hasRole('ROLE_ADMIN');
};
```

### User Management Hook

```typescript
import { useUser } from '../hooks/useUser';

const UserListComponent: React.FC = () => {
  const {
    users,              // User[] - List of users
    selectedUser,       // User | null - Currently selected user
    loading,           // boolean - Loading users list
    operationLoading,  // boolean - Operation in progress
    error,             // string | null - Error message
    
    fetchUsers,        // Function - Fetch all users
    fetchUserById,     // Function - Fetch user by ID
    assignRole,        // Function - Assign role to user
    removeRole,        // Function - Remove role from user
    activateUser,      // Function - Activate user
    deactivateUser,    // Function - Deactivate user
    deleteUser,        // Function - Delete user
  } = useUser();

  useEffect(() => {
    fetchUsers(); // Fetch on mount
  }, [fetchUsers]);

  const handleUserActivation = (userId: number) => {
    activateUser(userId);
  };
};
```

---

## Authentication Flow

### Login Example

```typescript
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, loading, error, clearError } = useAuth();
  
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(credentials); // Redux action dispatched
  };

  if (loading) return <LoadingSpinner />;

  return (
    <form onSubmit={handleSubmit}>
      {error && <Alert type="error" message={error} onClose={clearError} />}
      
      <input
        name="username"
        value={credentials.username}
        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
      />
      
      <input
        type="password"
        name="password"
        value={credentials.password}
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
      />
      
      <button type="submit">Login</button>
    </form>
  );
};
```

### Registration Example

```typescript
import { useAuth } from '../hooks/useAuth';

const RegisterPage: React.FC = () => {
  const { register, loading, error } = useAuth();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    // Register
    register(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        disabled={loading}
      />
      
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        disabled={loading}
      />
      
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        disabled={loading}
      />
      
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
        disabled={loading}
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
};
```

### Change Password Example

```typescript
import { useAuth } from '../hooks/useAuth';

const PasswordChangeComponent: React.FC = () => {
  const { changePassword, loading, error } = useAuth();
  
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwords.newPassword !== passwords.confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    changePassword({
      currentPassword: passwords.currentPassword,
      newPassword: passwords.newPassword,
      confirmPassword: passwords.confirmPassword,
    });
  };

  return (
    <form onSubmit={handleChangePassword}>
      {error && <Alert type="error" message={error} />}
      
      <input
        type="password"
        placeholder="Current Password"
        value={passwords.currentPassword}
        onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
        disabled={loading}
      />
      
      <input
        type="password"
        placeholder="New Password"
        value={passwords.newPassword}
        onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
        disabled={loading}
      />
      
      <input
        type="password"
        placeholder="Confirm New Password"
        value={passwords.confirmPassword}
        onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
        disabled={loading}
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Updating...' : 'Update Password'}
      </button>
    </form>
  );
};
```

---

## User Management

### Fetch and Display Users

```typescript
import { useUser } from '../hooks/useUser';
import LoadingSpinner from '../components/LoadingSpinner';
import Alert from '../components/Alert';

const UserListComponent: React.FC = () => {
  const { users, loading, error, fetchUsers, clearError } = useUser();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading && users.length === 0) {
    return <LoadingSpinner message="Loading users..." />;
  }

  return (
    <div>
      {error && <Alert type="error" message={error} onClose={clearError} />}
      
      {users.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Status</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.isActive ? 'Active' : 'Inactive'}</td>
                <td>
                  {user.roles.map(role => (
                    <span key={role.id} className="role-badge">
                      {role.name}
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No users found</p>
      )}
    </div>
  );
};
```

### Activate/Deactivate User

```typescript
import { useUser } from '../hooks/useUser';

const UserActions: React.FC<{ userId: number; isActive: boolean }> = ({
  userId,
  isActive,
}) => {
  const { activateUser, deactivateUser, operationLoading } = useUser();

  const handleToggle = () => {
    if (isActive) {
      deactivateUser(userId);
    } else {
      activateUser(userId);
    }
  };

  return (
    <button onClick={handleToggle} disabled={operationLoading}>
      {operationLoading 
        ? 'Processing...' 
        : isActive ? 'Deactivate' : 'Activate'
      }
    </button>
  );
};
```

### Delete User

```typescript
import { useUser } from '../hooks/useUser';

const DeleteUserButton: React.FC<{ userId: number; username: string }> = ({
  userId,
  username,
}) => {
  const { deleteUser, operationLoading } = useUser();

  const handleDelete = () => {
    if (window.confirm(`Delete user "${username}"? This cannot be undone.`)) {
      deleteUser(userId);
    }
  };

  return (
    <button onClick={handleDelete} disabled={operationLoading}>
      {operationLoading ? 'Deleting...' : 'Delete'}
    </button>
  );
};
```

---

## Error Handling

### Global Error Display

```typescript
import { useAuth } from '../hooks/useAuth';
import Alert from '../components/Alert';

const ErrorDisplay: React.FC = () => {
  const { error: authError, clearError } = useAuth();

  if (!authError) return null;

  return (
    <Alert
      type="error"
      message={authError}
      onClose={clearError}
      autoClose={true}
    />
  );
};
```

### Try-Catch Pattern in Sagas

```typescript
function* loginSaga(action: any): Generator<any, void, any> {
  try {
    const response = yield call(authService.login, action.payload);
    yield put(loginSuccess(response));
    yield put(showAlert('Logged in successfully', 'success'));
  } catch (error: any) {
    const errorMessage = error.message || 'Login failed';
    yield put(loginFailure({ message: errorMessage }));
    yield put(showAlert(errorMessage, 'error'));
  }
}
```

### Error Recovery

```typescript
const Component: React.FC = () => {
  const { error, clearError } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (error) clearError();
    }, 5000); // Auto-clear after 5 seconds

    return () => clearTimeout(timer);
  }, [error, clearError]);

  return error ? <Alert type="error" message={error} /> : null;
};
```

---

## Form Validation

### Input Validation Hook

```typescript
const useFormValidation = (initialValues: Record<string, string>) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = (validators: Record<string, (value: string) => string | null>) => {
    const newErrors: Record<string, string> = {};

    Object.entries(validators).forEach(([field, validator]) => {
      const error = validator(values[field]);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { values, errors, handleChange, validate, setValues };
};

// Usage
const MyForm: React.FC = () => {
  const { values, errors, handleChange, validate } = useFormValidation({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validate({
      email: (value) => !value ? 'Email is required' : null,
      password: (value) => 
        !value ? 'Password is required' : 
        value.length < 6 ? 'Password must be 6+ characters' : 
        null,
    });

    if (isValid) {
      // Submit form
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="email"
        value={values.email}
        onChange={handleChange}
      />
      {errors.email && <span>{errors.email}</span>}

      <input
        name="password"
        type="password"
        value={values.password}
        onChange={handleChange}
      />
      {errors.password && <span>{errors.password}</span>}

      <button type="submit">Submit</button>
    </form>
  );
};
```

### Built-in Validation Example

```typescript
const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePassword = (password: string): boolean => {
  return password.length >= 6 && /[A-Z]/.test(password);
};

// Usage in component
const isEmailValid = validateEmail(email);
const isPasswordValid = validatePassword(password);
```

---

## Additional Resources

### Redux Patterns
- Action creators are pure functions
- Reducers are pure functions (no mutations)
- Sagas handle all side effects
- Selectors access state consistently

### React Patterns
- Hooks encapsulate logic
- Custom hooks share logic across components
- Components are functional and composable
- Props drilling avoided with Redux

### Type Safety
- All API responses have types
- All Redux state has types
- Component props are typed
- Functions have return types

### Performance
- Use selectors to access state
- Memoize custom hooks
- Avoid unnecessary re-renders
- Code-split routes


