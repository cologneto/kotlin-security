# Quick Reference Guide

## File Locations

### Configuration
- API Endpoints: `frontend/src/config/api.config.ts`
- TypeScript Types: `frontend/src/types/index.ts`
- Redux Store: `frontend/src/store/index.ts`

### Services (Business Logic)
- HTTP Client: `frontend/src/services/http.service.ts`
- Authentication: `frontend/src/services/auth.service.ts`
- User Management: `frontend/src/services/user.service.ts`

### State Management (Redux)
- Auth Domain: `frontend/src/store/auth/` (actions, reducer, sagas, selectors)
- User Domain: `frontend/src/store/user/` (actions, reducer, sagas, selectors)

### Hooks
- Redux Hooks: `frontend/src/hooks/useRedux.ts`
- Auth Hook: `frontend/src/hooks/useAuth.ts`
- User Hook: `frontend/src/hooks/useUser.ts`

### Components
- ProtectedRoute: `frontend/src/components/ProtectedRoute.tsx`
- Alert: `frontend/src/components/Alert.tsx`
- LoadingSpinner: `frontend/src/components/LoadingSpinner.tsx`

### Pages
- Login: `frontend/src/pages/LoginPage.tsx`
- Register: `frontend/src/pages/RegisterPage.tsx`
- Dashboard: `frontend/src/pages/DashboardPage.tsx`
- Profile: `frontend/src/pages/ProfilePage.tsx`
- Users: `frontend/src/pages/UserManagementPage.tsx`
- Unauthorized: `frontend/src/pages/UnauthorizedPage.tsx`

## Common Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Open Redux DevTools Extension in Chrome
# https://chrome.google.com/webstore/detail/redux-devtools
```

## Usage Examples

### Login
```typescript
const { login } = useAuth();
login({ username: 'admin', password: 'admin123' });
```

### Check Authentication
```typescript
const { isAuthenticated, isAdmin } = useAuth();
if (isAuthenticated) { /* ... */ }
if (isAdmin) { /* Show admin panel */ }
```

### Access User Data
```typescript
const { username, email, roles } = useAuth();
```

### Fetch Users (Admin)
```typescript
const { users, fetchUsers, loading } = useUser();

useEffect(() => {
  fetchUsers();
}, [fetchUsers]);
```

### Activate/Deactivate User
```typescript
const { activateUser, deactivateUser } = useUser();
activateUser(userId);
deactivateUser(userId);
```

### Display Error
```typescript
const { error, clearError } = useAuth();
{error && <Alert type="error" message={error} onClose={clearError} />}
```

### Show Loading State
```typescript
const { loading } = useAuth();
if (loading) return <LoadingSpinner />;
```

## Route Structure

```
/login                 - Public login page
/register              - Public registration page
/dashboard             - Protected dashboard (all users)
/profile               - Protected profile page (all users)
/users                 - Protected user management (admin only)
/unauthorized          - Access denied page
/                      - Root (redirects to dashboard or login)
```

## API Endpoints (from backend)

```
POST   /api/auth/login              - Login
POST   /api/auth/register           - Register
GET    /api/auth/me                 - Get current user
POST   /api/auth/change-password    - Change password
POST   /api/auth/refresh            - Refresh token

GET    /api/users                   - Get all users (admin)
GET    /api/users/{id}              - Get user by ID
GET    /api/users/{id}/roles        - Get user roles
PUT    /api/users/{id}/activate     - Activate user (admin)
PUT    /api/users/{id}/deactivate   - Deactivate user (admin)
DELETE /api/users/{id}              - Delete user (admin)
```

## Redux Action Types

### Authentication
- `AUTH_LOGIN_REQUEST` / `AUTH_LOGIN_SUCCESS` / `AUTH_LOGIN_FAILURE`
- `AUTH_REGISTER_REQUEST` / `AUTH_REGISTER_SUCCESS` / `AUTH_REGISTER_FAILURE`
- `AUTH_GET_CURRENT_USER_REQUEST` / `AUTH_GET_CURRENT_USER_SUCCESS` / `AUTH_GET_CURRENT_USER_FAILURE`
- `AUTH_CHANGE_PASSWORD_REQUEST` / `AUTH_CHANGE_PASSWORD_SUCCESS` / `AUTH_CHANGE_PASSWORD_FAILURE`
- `AUTH_LOGOUT`

### User Management
- `USER_FETCH_USERS_REQUEST` / `USER_FETCH_USERS_SUCCESS` / `USER_FETCH_USERS_FAILURE`
- `USER_FETCH_USER_BY_ID_REQUEST` / `USER_FETCH_USER_BY_ID_SUCCESS` / `USER_FETCH_USER_BY_ID_FAILURE`
- `USER_ACTIVATE_USER_REQUEST` / `USER_ACTIVATE_USER_SUCCESS` / `USER_ACTIVATE_USER_FAILURE`
- `USER_DEACTIVATE_USER_REQUEST` / `USER_DEACTIVATE_USER_SUCCESS` / `USER_DEACTIVATE_USER_FAILURE`
- `USER_DELETE_USER_REQUEST` / `USER_DELETE_USER_SUCCESS` / `USER_DELETE_USER_FAILURE`

## Redux Selectors

### Authentication Selectors
```typescript
selectIsAuthenticated(state)      // boolean
selectAuthLoading(state)          // boolean
selectAuthError(state)            // string | null
selectUserRoles(state)            // string[]
selectUsername(state)             // string
selectIsAdmin(state)              // boolean
selectHasRole('ROLE_ADMIN')(state) // boolean
```

### User Selectors
```typescript
selectAllUsers(state)             // User[]
selectSelectedUser(state)         // User | null
selectUserLoading(state)          // boolean
selectUserError(state)            // string | null
selectActiveUsers(state)          // User[]
selectAdminUsers(state)           // User[]
```

## Common State Shapes

### Auth State
```typescript
{
  data: AuthResponse | null,        // Token, username, email, roles
  currentUser: CurrentUserResponse | null,
  loading: boolean,
  error: string | null,
  success: boolean,
  isAuthenticated: boolean,
  passwordChangeSuccess: boolean,
}
```

### User State
```typescript
{
  users: User[],
  selectedUser: User | null,
  loading: boolean,
  operationLoading: boolean,
  error: string | null,
  success: boolean,
}
```

## Form Validation Patterns

### Email Validation
```typescript
const validateEmail = (email: string) => 
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
```

### Password Validation
```typescript
const validatePassword = (password: string) => 
  password.length >= 6;
```

### Username Validation
```typescript
const validateUsername = (username: string) => 
  username.trim().length >= 3;
```

## Error Handling Patterns

### Service Error
```typescript
catch (error: any) {
  const message = error.message || 'Operation failed';
  // dispatch failure action
}
```

### API Error
```typescript
const handleError = (error: any) => {
  if (error.response?.status === 401) {
    // Unauthorized - token expired
  } else if (error.response?.status === 403) {
    // Forbidden - insufficient permissions
  } else if (error.response?.status === 404) {
    // Not found
  }
};
```

## Configuration Updates

### Change API URL
Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:8080/api
```

### Change HTTP Timeout
Edit `frontend/src/config/api.config.ts`:
```typescript
export const HTTP_CONFIG = {
  TIMEOUT: 30000, // milliseconds
};
```

## Performance Tips

1. Use selectors instead of direct state access
2. Memoize callbacks with `useCallback`
3. Use `useMemo` for expensive computations
4. Lazy load routes with React Router
5. Monitor bundle size with Redux DevTools

## Security Checklist

- ✅ Token stored in localStorage
- ✅ HTTPS used in production
- ✅ CORS properly configured
- ✅ Input validation on all forms
- ✅ Protected routes implemented
- ✅ Authorization checks in place
- ✅ Error messages don't leak sensitive info
- ✅ No hardcoded credentials in code

## Deployment Checklist

- [ ] Update API URL in `.env` for production
- [ ] Build production bundle: `npm run build`
- [ ] Test in production environment
- [ ] Enable HTTPS
- [ ] Setup CORS for production domain
- [ ] Setup Redux DevTools only in development
- [ ] Monitor error logs
- [ ] Setup analytics/monitoring

## Useful Chrome Extensions

1. **Redux DevTools** - Redux state debugging
2. **React Developer Tools** - React component inspection
3. **Axe DevTools** - Accessibility testing
4. **WAVE** - Web accessibility evaluation

## Documentation Files

- **FRONTEND_ARCHITECTURE.md** - Complete architecture guide
- **SETUP_GUIDE.md** - Setup and configuration
- **CODE_EXAMPLES.md** - Practical code examples
- **FRONTEND_SUMMARY.md** - Implementation summary

## Troubleshooting Quick Links

| Issue | Solution |
|-------|----------|
| "Connection refused" | Start backend API on port 8080 |
| "401 Unauthorized" | Check credentials, verify token |
| "Redux state not updating" | Check Redux DevTools, verify selectors |
| "CORS error" | Verify API CORS configuration |
| "Page not loading" | Check browser console, verify route |
| "Password change not working" | Check current password, verify API |
| "Users not showing (admin)" | Check if logged in as admin, check API |

---

**Quick Reference Complete! For more details, see the full documentation files.** 📚

