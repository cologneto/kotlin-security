# Frontend Architecture Documentation

## Overview

This document provides a comprehensive guide to the frontend architecture for the Security API. The frontend is built using **React**, **Redux**, **Redux-Saga**, **Axios**, and **TypeScript**, following industry-standard design patterns and SOLID principles.

## Architecture Principles

### SOLID Principles Implementation

1. **Single Responsibility Principle (SRP)**
   - Each module has one reason to change
   - Services handle API calls
   - Reducers manage state
   - Sagas handle side effects
   - Components focus on rendering

2. **Open/Closed Principle (OCP)**
   - Components are open for extension via props and composition
   - Services can be extended without modifying existing code
   - Redux store can be extended by adding new reducers

3. **Liskov Substitution Principle (LSP)**
   - Custom hooks can replace each other based on their contract
   - Services implement consistent interfaces

4. **Interface Segregation Principle (ISP)**
   - TypeScript types are specific and focused
   - Components receive only the props they need
   - Services export only relevant methods

5. **Dependency Inversion Principle (DIP)**
   - Components depend on custom hooks (abstractions)
   - Hooks depend on Redux (abstractions)
   - Redux depends on services (abstractions)
   - Services depend on HTTP client (abstraction)

## Directory Structure

```
frontend/src/
├── config/              # Application configuration
│   └── api.config.ts   # API endpoints and HTTP configuration
├── types/              # TypeScript type definitions
│   └── index.ts        # Centralized types
├── services/           # Business logic layer
│   ├── http.service.ts # HTTP client with interceptors
│   ├── auth.service.ts # Authentication operations
│   └── user.service.ts # User management operations
├── store/              # Redux store and state management
│   ├── index.ts        # Store configuration and initialization
│   ├── rootReducer.ts  # Combined reducers
│   ├── rootSaga.ts     # Combined sagas
│   ├── auth/           # Authentication domain
│   │   ├── actions.ts  # Action creators
│   │   ├── reducer.ts  # Reducer function
│   │   ├── sagas.ts    # Saga workers
│   │   └── selectors.ts # State selectors
│   └── user/           # User management domain
│       ├── actions.ts  # Action creators
│       ├── reducer.ts  # Reducer function
│       ├── sagas.ts    # Saga workers
│       └── selectors.ts # State selectors
├── hooks/              # Custom React hooks
│   ├── useRedux.ts     # Redux hooks (typed)
│   ├── useAuth.ts      # Authentication hooks
│   └── useUser.ts      # User management hooks
├── components/         # Reusable UI components
│   ├── ProtectedRoute.tsx
│   ├── LoadingSpinner.tsx
│   ├── Alert.tsx
│   └── *.css files
├── pages/              # Page components
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── DashboardPage.tsx
│   ├── ProfilePage.tsx
│   ├── UserManagementPage.tsx
│   ├── UnauthorizedPage.tsx
│   └── *.css files
├── App.tsx            # Root app component with routing
├── index.tsx          # Application entry point
└── App.css            # Global styles
```

## Architecture Layers

### 1. Presentation Layer (Components & Pages)

**Responsibility**: Rendering UI and user interaction

**Key Files**:
- `/pages/` - Page components (LoginPage, DashboardPage, etc.)
- `/components/` - Reusable components (ProtectedRoute, Alert, etc.)
- `/App.tsx` - Root component with routing

**Design Pattern**: Container-Presentational Pattern
- Smart components (pages) handle state and business logic
- Dumb components (UI components) focus on rendering

**Example**:
```typescript
// LoginPage is a smart component
const LoginPage: React.FC = () => {
  const { login, loading, error } = useAuth();
  // Handles authentication logic
};

// Alert is a dumb component
const Alert: React.FC<AlertProps> = ({ type, message }) => {
  // Only renders UI
};
```

### 2. State Management Layer (Redux & Sagas)

**Responsibility**: Managing application state and side effects

**Key Files**:
- `/store/` - Redux store configuration
- `/store/auth/` - Authentication domain (auth feature)
- `/store/user/` - User management domain (user feature)

**Architecture Pattern**: Feature-based Slices
Each feature (auth, user) has:
- `actions.ts` - Action creators (constants + pure functions)
- `reducer.ts` - Pure reducer function
- `sagas.ts` - Side effect handlers
- `selectors.ts` - State selectors

**Redux Data Flow**:
```
Component (UI)
    ↓ (dispatch action)
Redux Store
    ↓ (passes action to saga)
Saga (handles side effects)
    ↓ (calls service)
Service (API logic)
    ↓ (makes HTTP call)
HTTP Client
    ↓ (receives response)
Saga (dispatches result action)
    ↓ (passes to reducer)
Reducer (updates state)
    ↓ (notifies subscribers)
Component (re-renders)
```

### 3. Business Logic Layer (Services)

**Responsibility**: API communication and business logic

**Key Files**:
- `/services/http.service.ts` - HTTP client with interceptors
- `/services/auth.service.ts` - Authentication logic
- `/services/user.service.ts` - User management logic

**Design Pattern**: Facade Pattern
- Services provide a simplified interface to complex operations
- Handles API calls, response parsing, error handling
- Manages token storage and retrieval

**Example**:
```typescript
// AuthService encapsulates authentication complexity
class AuthService {
  async login(credentials): Promise<AuthResponse> {
    // Make API call
    // Store token and user data
    // Return response
  }
}
```

### 4. Configuration & Types Layer

**Responsibility**: Centralized configuration and type definitions

**Key Files**:
- `/config/api.config.ts` - API endpoints and HTTP settings
- `/types/index.ts` - TypeScript interfaces and types

**Benefits**:
- Single source of truth for API endpoints
- All types in one place
- Easy to update configuration

## Design Patterns Used

### 1. Redux Pattern

The Redux pattern provides:
- **Unidirectional data flow**: Easy to debug and understand
- **Time-travel debugging**: Redux DevTools integration
- **Predictable state updates**: Pure reducers
- **Scalability**: Easy to add new features

### 2. Saga Pattern

Redux-Saga handles:
- **Asynchronous operations**: API calls, side effects
- **Complex workflows**: Sequences of actions
- **Cancellation**: Cancel operations if needed
- **Testing**: Sagas are easy to test

### 3. Custom Hooks Pattern

Custom hooks encapsulate:
- **Redux state and dispatch**: Type-safe access
- **Reusable logic**: Share logic across components
- **Separation of concerns**: Logic separated from components

**Example**:
```typescript
const { login, loading, error } = useAuth();
// Component uses hooks instead of Redux directly
```

### 4. Protected Route Pattern

```typescript
<ProtectedRoute 
  component={UserManagementPage}
  requiredRoles={['ROLE_ADMIN']}
/>
```

Ensures:
- Authentication before accessing route
- Role-based authorization
- Automatic redirection for unauthorized access

### 5. Service Layer Pattern

```typescript
httpService → authService → Component hooks
```

Layers separate concerns and enable:
- Easy testing
- Reusability
- Maintainability
- Dependency injection

## Data Flow Example: User Login

### Step 1: User submits login form
```typescript
const { login } = useAuth();
login({ username: 'admin', password: 'admin123' });
```

### Step 2: Action is dispatched
```typescript
dispatch(loginRequest(credentials));
```

### Step 3: Saga intercepts the action
```typescript
function* loginSaga(action) {
  try {
    const response = yield call(authService.login, action.payload);
    yield put(loginSuccess(response));
  } catch (error) {
    yield put(loginFailure({ message: error.message }));
  }
}
```

### Step 4: Service makes API call
```typescript
async login(credentials) {
  const response = await httpService.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
  this.storeAuthData(response);
  return response;
}
```

### Step 5: HTTP client handles request
```typescript
axiosInstance.post(url, data);
// Automatically adds Authorization header
// Handles errors and token refresh
```

### Step 6: Response is processed
```typescript
// If successful:
yield put(loginSuccess(response));

// Reducer updates state:
case AUTH_ACTIONS.LOGIN_SUCCESS:
  return { ...state, isAuthenticated: true, data: action.payload };
```

### Step 7: Component re-renders
```typescript
const { isAuthenticated } = useAuth();
// Component receives updated state and re-renders
```

## Async State Management

Each async operation follows the pattern:

```typescript
interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  success: boolean;
}
```

**Request Action**: Sets `loading: true`
**Success Action**: Sets `loading: false, data: payload, error: null`
**Failure Action**: Sets `loading: false, error: message`

## Error Handling Strategy

### HTTP Client Level
- Handles network errors
- Manages token expiration and refresh
- Consistent error transformation

### Saga Level
- Catches service errors
- Dispatches failure actions
- Prevents uncaught exceptions

### Component Level
- Displays error messages to users
- Provides retry mechanisms
- Clear error states

## Key Features & Best Practices

### 1. Type Safety
- Full TypeScript coverage
- Interfaces for all data structures
- Strict null checking

### 2. Authentication
- JWT token-based auth
- Automatic token refresh
- Secure token storage

### 3. Authorization
- Role-based access control
- Permission checking
- Protected routes

### 4. Error Handling
- Centralized error handling
- User-friendly error messages
- Error recovery

### 5. Loading States
- Loading indicators
- Disabled buttons during operations
- Prevents duplicate requests

### 6. Performance
- Redux selectors for state access
- Memoized custom hooks
- Efficient re-renders

## Getting Started

### Installation
```bash
cd frontend
npm install
npm start
```

### Build
```bash
npm run build
```

### Configuration
- Update `API_BASE_URL` in `/config/api.config.ts`
- Adjust endpoint paths as needed

## Testing Strategy

### Unit Tests
- Test Redux reducers
- Test action creators
- Test selectors

### Integration Tests
- Test sagas with API calls
- Test complete user flows

### E2E Tests
- Test entire application flows
- Verify UI interactions

## Performance Optimization

1. **Code Splitting**: Routes are automatically lazy-loaded
2. **Memoization**: Custom hooks are memoized
3. **Selectors**: Redux selectors prevent unnecessary re-renders
4. **HTTP Caching**: Implement caching in services if needed

## Security Considerations

1. **Token Storage**: Tokens stored in localStorage
2. **HTTPS Only**: Use HTTPS in production
3. **CORS**: Properly configured CORS headers
4. **Input Validation**: Client-side validation before API calls
5. **Protected Routes**: Authorization checks before rendering

## Future Enhancements

1. **WebSocket Support**: Real-time updates using WebSocket
2. **Offline Support**: Service workers for offline functionality
3. **Advanced Caching**: Redux persist for offline state
4. **Analytics**: Track user interactions
5. **Internationalization**: Multi-language support

## Troubleshooting

### Authentication Issues
- Check if token is stored in localStorage
- Verify API endpoint configuration
- Check browser network tab for API responses

### State Management Issues
- Use Redux DevTools extension
- Check reducer logic for mutations
- Verify action types in sagas

### API Communication Issues
- Check API is running on correct port
- Verify CORS configuration
- Check API endpoint paths

## Resources

- [Redux Documentation](https://redux.js.org/)
- [Redux-Saga Documentation](https://redux-saga.js.org/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Axios Documentation](https://axios-http.com/)

