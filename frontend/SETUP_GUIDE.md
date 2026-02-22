# Setup & Configuration Guide

## Prerequisites

- Node.js 16+ and npm 8+
- Backend API running on `http://localhost:8080`
- Modern web browser

## Installation

### 1. Install Dependencies

```bash
cd frontend
npm install
```

This installs all required packages:
- `react` & `react-dom` - UI library
- `react-router-dom` - Client-side routing
- `redux` - State management
- `react-redux` - React bindings for Redux
- `redux-saga` - Side effects management
- `axios` - HTTP client
- `typescript` - Type safety

### 2. Environment Configuration

Create a `.env` file in the `frontend/` directory:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:8080/api

# Development Environment
REACT_APP_ENV=development
```

### 3. Start Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## Available Scripts

### Development
```bash
npm start          # Start development server with hot reload
npm run build      # Create production build
npm run test       # Run tests
npm run eject      # Eject from Create React App (irreversible)
```

### Development Tools
```bash
# Install Redux DevTools Extension for Chrome
# https://chrome.google.com/webstore/detail/redux-devtools

# Use Redux DevTools to:
# - Time-travel debug
# - View action history
# - Inspect state changes
# - Export/import state
```

## Configuration Files

### `.env` - Environment Variables

```env
REACT_APP_API_URL=http://localhost:8080/api
```

### `config/api.config.ts` - API Configuration

```typescript
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    // ... other endpoints
  },
  // ... other endpoint groups
};

export const HTTP_CONFIG = {
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
};
```

## Project Structure

```
frontend/
├── public/              # Static files
├── src/
│   ├── config/         # Application configuration
│   ├── types/          # TypeScript types
│   ├── services/       # Business logic
│   ├── store/          # Redux state management
│   ├── hooks/          # Custom React hooks
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── App.tsx         # Root component
│   ├── index.tsx       # Entry point
│   └── App.css         # Global styles
├── package.json        # Dependencies
├── tsconfig.json       # TypeScript config
├── .env               # Environment variables
└── FRONTEND_ARCHITECTURE.md  # This file
```

## How to Use

### 1. Login

1. Open `http://localhost:3000/login`
2. Use demo credentials:
   - Username: `admin`, Password: `admin123` (Admin)
   - Username: `user`, Password: `user123` (Regular User)
3. After login, you'll be redirected to dashboard

### 2. View Dashboard

Dashboard shows:
- Your username and email
- Your assigned roles
- Quick links to other pages

### 3. Change Password

1. Click "Profile" in navigation
2. Click "Change Password" button
3. Enter current password and new password
4. Click "Update Password"

### 4. User Management (Admin Only)

1. Click "Users" in navigation (only visible to admins)
2. View list of all users
3. Activate/Deactivate users
4. Delete users

## Architecture Overview

### Redux Store Structure

```
store/
├── auth/              # Authentication feature
│   ├── actions.ts     # LOGIN_REQUEST, LOGIN_SUCCESS, etc.
│   ├── reducer.ts     # Handles auth state
│   ├── sagas.ts       # Handles login/register side effects
│   └── selectors.ts   # Selects auth data from state
└── user/              # User management feature
    ├── actions.ts     # FETCH_USERS_REQUEST, etc.
    ├── reducer.ts     # Handles user state
    ├── sagas.ts       # Handles user operations
    └── selectors.ts   # Selects user data from state
```

### Service Layer

```
services/
├── http.service.ts    # HTTP client with interceptors
├── auth.service.ts    # Authentication API calls
└── user.service.ts    # User management API calls
```

### Custom Hooks

```
hooks/
├── useRedux.ts        # Type-safe Redux hooks
├── useAuth.ts         # Authentication operations
└── useUser.ts         # User management operations
```

## Common Tasks

### Adding a New API Endpoint

1. Add endpoint to `config/api.config.ts`:
```typescript
PERMISSIONS: {
  BASE: `${API_BASE_URL}/permissions`,
  GET_BY_ID: (id: number) => `${API_BASE_URL}/permissions/${id}`,
}
```

2. Add type to `types/index.ts`:
```typescript
export interface Permission {
  id: number;
  name: string;
  description: string;
}
```

3. Create service in `services/permission.service.ts`:
```typescript
async getPermissionById(id: number): Promise<Permission> {
  return httpService.get(API_ENDPOINTS.PERMISSIONS.GET_BY_ID(id));
}
```

4. Create Redux domain in `store/permission/`:
   - `actions.ts` - Action creators
   - `reducer.ts` - Reducer logic
   - `sagas.ts` - Side effects
   - `selectors.ts` - State selectors

5. Update root store:
   - Add to `rootReducer.ts`
   - Add saga to `rootSaga.ts`

6. Create custom hook in `hooks/usePermission.ts`

7. Use in component:
```typescript
const { permissions } = usePermission();
```

### Adding a New Page

1. Create `pages/NewPage.tsx`:
```typescript
const NewPage: React.FC = () => {
  return <div>New Page</div>;
};
export default NewPage;
```

2. Add route to `App.tsx`:
```typescript
<Route path="/new" element={<ProtectedRoute component={NewPage} />} />
```

3. Add navigation link in dashboard or nav

### Styling

The application uses CSS files for styling:
- Each component/page has associated `.css` file
- Global styles in `App.css` and `index.css`
- Follow BEM naming convention for CSS classes

Example:
```css
/* Component */
.login-form { }

/* Modifier */
.btn--primary { }
.btn--secondary { }

/* Element */
.form-input { }
.form-label { }
```

## Debugging

### Redux DevTools

1. Install Redux DevTools Chrome Extension
2. Open DevTools → Redux tab
3. View all dispatched actions
4. Inspect state at each step
5. Time-travel debug through actions

### Network Debugging

1. Open DevTools → Network tab
2. Perform action
3. View API request/response
4. Check headers (Authorization token)
5. Verify response payload

### Console Debugging

1. Open DevTools → Console tab
2. View errors and warnings
3. Check Redux store: `window.__REDUX_DEVTOOLS_EXTENSION__.getState()`

## Performance Tips

1. **Redux Selectors**: Use selectors to access state
2. **Memoization**: Use `useCallback` and `useMemo`
3. **Code Splitting**: Routes are automatically code-split
4. **Lazy Loading**: Load routes only when needed

## Security Best Practices

1. **Token Storage**: Tokens stored securely (localStorage)
2. **HTTPS**: Use HTTPS in production
3. **CORS**: Backend handles CORS
4. **Validation**: Validate input before API calls
5. **Authorization**: Check roles before rendering

## Deployment

### Production Build

```bash
npm run build
```

Creates optimized build in `build/` directory.

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

### Deploy to GitHub Pages

```bash
npm install gh-pages --save-dev

# Add to package.json:
"homepage": "https://yourusername.github.io/repo-name",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

## Troubleshooting

### API Connection Error

```
Error: Connection to localhost:8080 refused
```

**Solution**: Ensure backend API is running on port 8080

### Token Expired Error

```
Error: Unauthorized. Please login again.
```

**Solution**: Token automatically refreshes, or manual re-login required

### Module Not Found

```
Error: Cannot find module 'redux'
```

**Solution**: Run `npm install` to install dependencies

### Port 3000 Already in Use

```
Error: Port 3000 is already in use
```

**Solution**: 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

## Support

For issues or questions:
1. Check the FRONTEND_ARCHITECTURE.md file
2. Review Redux DevTools for state issues
3. Check browser console for errors
4. Verify backend API is running
5. Check network tab for API responses

## Next Steps

1. Familiarize yourself with the Redux store structure
2. Review custom hooks for available operations
3. Explore pages to understand UI patterns
4. Try adding a new feature following the patterns
5. Review Redux DevTools for debugging practices

