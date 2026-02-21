# Security Authentication & Authorization API

A comprehensive Spring Boot REST API built with Kotlin that provides complete authentication and authorization capabilities for MVC applications.

## Features

### Authentication
- **User Registration**: Create new user accounts with email validation
- **Login**: Authenticate users with username/password
- **JWT Tokens**: Secure token-based authentication with expiration
- **Refresh Tokens**: Extend session with refresh token mechanism
- **Password Management**: Change password with current password verification

### Authorization
- **Role-Based Access Control (RBAC)**: Assign roles to users
- **Fine-Grained Permissions**: Manage granular permissions
- **Role-Permission Assignment**: Link permissions to roles
- **User Activity Tracking**: Track last login time

### Security Features
- **BCrypt Password Encoding**: Secure password storage
- **JWT Validation**: Token verification and expiration checks
- **Stateless Sessions**: REST-friendly security implementation
- **CORS & CSRF Protection**: Security headers and configuration
- **Method-Level Security**: @PreAuthorize annotations for fine-grained control

## Architecture

### Entity Model
```
User (1:N) -> Roles (N:M) -> Permissions
```

- **User**: Represents application users with authentication credentials
- **Role**: Groups permissions for easy assignment to multiple users
- **Permission**: Individual capabilities/actions in the system

### Layered Architecture
1. **Controller Layer**: REST endpoints for HTTP requests
2. **Service Layer**: Business logic and authentication/authorization
3. **Repository Layer**: Data persistence using Spring Data JPA
4. **Security Layer**: JWT token handling and Spring Security config
5. **Exception Handling**: Global exception handler with consistent error responses

## Default Credentials

The application initializes with default test users:

| Username | Password | Role  | Email                      |
|----------|----------|-------|----------------------------|
| admin    | admin123 | ADMIN | admin@securityapi.com      |
| user     | user123  | USER  | user@securityapi.com       |

## API Endpoints

### Authentication Endpoints (`/api/auth`)

#### 1. Register New User
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "newuser",
  "email": "newuser@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

Response (201 Created):
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "username": "newuser",
  "email": "newuser@example.com",
  "roles": ["ROLE_USER"]
}
```

#### 2. Login
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}

Response (200 OK):
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "username": "admin",
  "email": "admin@securityapi.com",
  "roles": ["ROLE_ADMIN"]
}
```

#### 3. Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>

Response (200 OK):
{
  "username": "admin",
  "authorities": ["ROLE_ADMIN", "READ_USERS", "CREATE_USERS", "UPDATE_USERS", ...]
}
```

#### 4. Change Password
```
POST /api/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "admin123",
  "newPassword": "newpassword123",
  "confirmPassword": "newpassword123"
}

Response (200 OK):
{
  "message": "Password changed successfully"
}
```

#### 5. Refresh Token
```
POST /api/auth/refresh
Authorization: Bearer <token>

Response (200 OK):
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "username": "admin",
  "email": "admin@securityapi.com",
  "roles": ["ROLE_ADMIN"]
}
```

### User Management Endpoints (`/api/users`)

#### 1. Get User by ID
```
GET /api/users/{id}
Authorization: Bearer <token>

Response (200 OK):
{
  "id": 1,
  "username": "admin",
  "email": "admin@securityapi.com",
  "isActive": true,
  "roles": ["ROLE_ADMIN"]
}
```

#### 2. Get User by Username
```
GET /api/users/username/{username}
Authorization: Bearer <token>

Response (200 OK):
{
  "id": 1,
  "username": "admin",
  "email": "admin@securityapi.com",
  "isActive": true,
  "roles": ["ROLE_ADMIN"]
}
```

#### 3. Get All Users (Admin Only)
```
GET /api/users
Authorization: Bearer <admin-token>

Response (200 OK):
[
  {
    "id": 1,
    "username": "admin",
    "email": "admin@securityapi.com",
    "isActive": true,
    "roles": ["ROLE_ADMIN"]
  },
  {
    "id": 2,
    "username": "user",
    "email": "user@securityapi.com",
    "isActive": true,
    "roles": ["ROLE_USER"]
  }
]
```

#### 4. Assign Role to User (Admin Only)
```
PUT /api/users/{userId}/roles/{roleId}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 2,
  "username": "user",
  "email": "user@securityapi.com",
  "isActive": true,
  "roles": ["ROLE_USER", "ROLE_MODERATOR"]
}
```

#### 5. Remove Role from User (Admin Only)
```
DELETE /api/users/{userId}/roles/{roleId}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 2,
  "username": "user",
  "email": "user@securityapi.com",
  "isActive": true,
  "roles": ["ROLE_USER"]
}
```

#### 6. Get User Roles
```
GET /api/users/{userId}/roles
Authorization: Bearer <token>

Response (200 OK):
[
  {
    "id": 1,
    "name": "ROLE_USER",
    "description": "Standard user role",
    "permissions": ["READ_USERS", "VIEW_REPORTS"]
  }
]
```

#### 7. Check User Permission
```
GET /api/users/{userId}/permissions/{permissionName}
Authorization: Bearer <token>

Response (200 OK):
{
  "hasPermission": true
}
```

#### 8. Deactivate User (Admin Only)
```
PUT /api/users/{id}/deactivate
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 2,
  "username": "user",
  "email": "user@securityapi.com",
  "isActive": false,
  "roles": ["ROLE_USER"]
}
```

#### 9. Activate User (Admin Only)
```
PUT /api/users/{id}/activate
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 2,
  "username": "user",
  "email": "user@securityapi.com",
  "isActive": true,
  "roles": ["ROLE_USER"]
}
```

#### 10. Delete User (Admin Only)
```
DELETE /api/users/{id}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "message": "User deleted successfully"
}
```

### Role Management Endpoints (`/api/roles`)

#### 1. Create Role (Admin Only)
```
POST /api/roles?name=ROLE_MODERATOR&description=Moderator%20role
Authorization: Bearer <admin-token>

Response (201 Created):
{
  "id": 3,
  "name": "ROLE_MODERATOR",
  "description": "Moderator role",
  "permissions": []
}
```

#### 2. Get All Roles (Admin Only)
```
GET /api/roles
Authorization: Bearer <admin-token>

Response (200 OK):
[
  {
    "id": 1,
    "name": "ROLE_USER",
    "description": "Standard user role",
    "permissions": ["READ_USERS", "VIEW_REPORTS"]
  },
  {
    "id": 2,
    "name": "ROLE_ADMIN",
    "description": "Administrator role with all permissions",
    "permissions": ["READ_USERS", "CREATE_USERS", "UPDATE_USERS", ...]
  }
]
```

#### 3. Get Role by ID (Admin Only)
```
GET /api/roles/{id}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 1,
  "name": "ROLE_USER",
  "description": "Standard user role",
  "permissions": ["READ_USERS", "VIEW_REPORTS"]
}
```

#### 4. Get Role by Name (Admin Only)
```
GET /api/roles/name/{name}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 1,
  "name": "ROLE_USER",
  "description": "Standard user role",
  "permissions": ["READ_USERS", "VIEW_REPORTS"]
}
```

#### 5. Update Role (Admin Only)
```
PUT /api/roles/{id}?name=ROLE_USER&description=Updated%20user%20role
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 1,
  "name": "ROLE_USER",
  "description": "Updated user role",
  "permissions": ["READ_USERS", "VIEW_REPORTS"]
}
```

#### 6. Assign Permission to Role (Admin Only)
```
POST /api/roles/{roleId}/permissions/{permissionId}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 1,
  "name": "ROLE_USER",
  "description": "Standard user role",
  "permissions": ["READ_USERS", "VIEW_REPORTS", "EXPORT_DATA"]
}
```

#### 7. Remove Permission from Role (Admin Only)
```
DELETE /api/roles/{roleId}/permissions/{permissionId}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 1,
  "name": "ROLE_USER",
  "description": "Standard user role",
  "permissions": ["READ_USERS", "VIEW_REPORTS"]
}
```

#### 8. Delete Role (Admin Only)
```
DELETE /api/roles/{id}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "message": "Role deleted successfully"
}
```

### Permission Management Endpoints (`/api/permissions`)

#### 1. Create Permission (Admin Only)
```
POST /api/permissions?name=DELETE_REPORTS&description=Delete%20reports
Authorization: Bearer <admin-token>

Response (201 Created):
{
  "id": 9,
  "name": "DELETE_REPORTS",
  "description": "Delete reports"
}
```

#### 2. Get All Permissions (Admin Only)
```
GET /api/permissions
Authorization: Bearer <admin-token>

Response (200 OK):
[
  {
    "id": 1,
    "name": "READ_USERS",
    "description": "Read user information"
  },
  {
    "id": 2,
    "name": "CREATE_USERS",
    "description": "Create new users"
  },
  ...
]
```

#### 3. Get Permission by ID (Admin Only)
```
GET /api/permissions/{id}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "id": 1,
  "name": "READ_USERS",
  "description": "Read user information"
}
```

#### 4. Delete Permission (Admin Only)
```
DELETE /api/permissions/{id}
Authorization: Bearer <admin-token>

Response (200 OK):
{
  "message": "Permission deleted successfully"
}
```

### Health Check Endpoints

#### 1. Health Status
```
GET /api/health

Response (200 OK):
{
  "status": "UP",
  "message": "Security API is running"
}
```

#### 2. Version Info
```
GET /api/version

Response (200 OK):
{
  "version": "1.0.0",
  "name": "Security Authentication & Authorization API"
}
```

## Default Permissions

The system includes the following default permissions:

- `READ_USERS` - Read user information
- `CREATE_USERS` - Create new users
- `UPDATE_USERS` - Update user information
- `DELETE_USERS` - Delete users
- `MANAGE_ROLES` - Manage roles
- `MANAGE_PERMISSIONS` - Manage permissions
- `VIEW_REPORTS` - View reports
- `EXPORT_DATA` - Export data

## Security Configuration

### Access Control

| Endpoint | Required Role | Required Permission |
|----------|---------------|-------------------|
| `/api/auth/*` | PUBLIC | - |
| `/api/users` | ADMIN | - |
| `/api/users/{id}` | USER/ADMIN | - |
| `/api/roles/**` | ADMIN | - |
| `/api/permissions/**` | ADMIN | - |

### JWT Token Details

- **Algorithm**: HS512 (HMAC with SHA-512)
- **Expiration**: 24 hours (configurable via `app.jwt.expiration`)
- **Refresh Token Expiration**: 7 days (configurable via `app.jwt.refresh-expiration`)
- **Header**: `Authorization: Bearer <token>`

## Configuration

### Application Properties

```properties
# JWT Configuration
app.jwt.secret=mySecureSecretKeyForJWTTokenGenerationAndValidation@2024#SecurityAPI
app.jwt.expiration=86400000
app.jwt.refresh-expiration=604800000

# Database Configuration (H2)
spring.datasource.url=jdbc:h2:mem:securitydb
spring.jpa.hibernate.ddl-auto=create-drop
```

### Customize JWT Secret

For production, update the `app.jwt.secret` in `application.properties` with a strong, unique secret:

```properties
app.jwt.secret=your-very-secure-secret-key-at-least-32-characters-long
```

## Running the Application

### Build
```bash
./gradlew build -x test
```

### Run
```bash
./gradlew bootRun
```

### Access Points
- **API Base**: http://localhost:8080
- **H2 Console**: http://localhost:8080/h2-console
- **Health Check**: http://localhost:8080/api/health

## Error Handling

### Error Response Format

```json
{
  "timestamp": "2024-02-21T10:30:45.123456",
  "status": 401,
  "error": "Unauthorized",
  "message": "Invalid password",
  "path": "/api/auth/login"
}
```

### Common HTTP Status Codes

- `200 OK` - Successful request
- `201 Created` - Resource successfully created
- `400 Bad Request` - Invalid input or validation error
- `401 Unauthorized` - Authentication failed or missing token
- `403 Forbidden` - Authorized but access denied
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate resource
- `500 Internal Server Error` - Server error

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### Access Protected Endpoint
```bash
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer <your-token-here>"
```

### Create Role (Admin)
```bash
curl -X POST "http://localhost:8080/api/roles?name=ROLE_EDITOR&description=Editor%20role" \
  -H "Authorization: Bearer <your-admin-token>"
```

## Production Recommendations

1. **Change JWT Secret**: Use a strong, random 32+ character secret
2. **Use HTTPS**: Always use HTTPS in production
3. **Database**: Replace H2 with PostgreSQL, MySQL, or other production database
4. **Token Expiration**: Adjust JWT expiration times based on security requirements
5. **Rate Limiting**: Implement rate limiting on authentication endpoints
6. **Logging**: Configure centralized logging (ELK, Splunk, etc.)
7. **Monitoring**: Set up alerts for failed login attempts
8. **CORS**: Configure CORS appropriately for your frontend domain
9. **Password Policy**: Implement strong password requirements
10. **Two-Factor Authentication**: Consider adding 2FA for enhanced security

## Project Structure

```
src/main/kotlin/com/cologneto/copilot/securityapi/
├── config/
│   └── SecurityConfig.kt          # Spring Security configuration
├── controller/
│   ├── AuthenticationController.kt  # Auth endpoints
│   ├── UserController.kt            # User management endpoints
│   ├── RoleController.kt            # Role management endpoints
│   ├── PermissionController.kt       # Permission management endpoints
│   └── HealthController.kt           # Health check endpoints
├── dto/
│   ├── AuthDto.kt                  # Authentication DTOs
│   └── UserDto.kt                  # User/Role/Permission DTOs
├── entity/
│   ├── User.kt                     # User entity
│   ├── Role.kt                     # Role entity
│   └── Permission.kt               # Permission entity
├── exception/
│   ├── Exceptions.kt               # Custom exceptions
│   └── GlobalExceptionHandler.kt    # Global exception handler
├── init/
│   └── DataInitializer.kt          # Database initialization
├── repository/
│   ├── UserRepository.kt           # User repository
│   ├── RoleRepository.kt           # Role repository
│   └── PermissionRepository.kt      # Permission repository
├── security/
│   └── jwt/
│       ├── JwtTokenProvider.kt      # JWT token utilities
│       └── JwtAuthenticationFilter.kt # JWT filter
├── service/
│   ├── AuthenticationService.kt     # Authentication logic
│   ├── AuthorizationService.kt      # Authorization logic
│   └── UserService.kt              # User business logic
└── SecurityApiApplication.kt        # Main application class
```

## Technologies Used

- **Framework**: Spring Boot 3.5.11
- **Language**: Kotlin 1.9.25
- **Security**: Spring Security 6.x
- **Authentication**: JWT (JJWT 0.12.3)
- **Database**: H2 (Development), JPA/Hibernate
- **Build Tool**: Gradle 8.14.4
- **Java**: 21

## License

This project is provided as-is for educational and commercial use.

