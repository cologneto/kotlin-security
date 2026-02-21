# Security Authentication & Authorization API

A **production-ready** Spring Boot REST API built with **Kotlin** that provides comprehensive authentication and authorization capabilities for web and mobile applications. This API implements industry-standard security patterns including JWT token-based authentication, role-based access control (RBAC), and fine-grained permission management.

## ✨ Features

### 🔐 Authentication & Security
- **JWT Token Authentication** - Secure, stateless authentication with automatic expiration
- **User Registration** - Self-service registration with email validation
- **Login/Logout** - Secure login with password hashing (BCrypt)
- **Password Management** - Change password with current password verification
- **Token Refresh** - Extend sessions without re-login
- **Active User Tracking** - Monitor user login activity
- **Account Activation/Deactivation** - Enable/disable user access

### 👥 Authorization & Access Control
- **Role-Based Access Control (RBAC)** - Organize users into roles
- **Fine-Grained Permissions** - Manage individual capabilities
- **Permission Hierarchy** - Organize permissions within roles
- **User-Role Assignment** - Dynamically assign roles to users
- **Method-Level Security** - Protect endpoints with @PreAuthorize
- **Permission Checking** - Query user permissions programmatically

### 📊 User Management
- **User Administration** - Create, read, update, and delete users
- **User Listing** - View all users with roles (admin only)
- **User Search** - Find users by ID or username
- **Status Management** - Activate/deactivate user accounts
- **Role Management** - Assign and remove roles from users

### 🛡️ Security Features
- **Password Encryption** - BCrypt with automatic salt generation
- **CSRF Protection** - Cross-Site Request Forgery prevention
- **Stateless Sessions** - REST-friendly security model
- **Request Validation** - Input validation on all endpoints
- **Error Handling** - Consistent error responses with details
- **Logging** - Detailed security event logging

## 🚀 Quick Start

### Prerequisites
- Java 21 or higher
- Gradle 8.0 or higher

### Installation & Run

```bash
# Clone or navigate to project directory
cd security-api

# Build the project
./gradlew build -x test

# Run the application
./gradlew bootRun
```

The API will be available at `http://localhost:8080`

### Test with Default Credentials

```bash
# Test 1: Health Check
curl http://localhost:8080/api/health

# Test 2: Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'

# Test 3: Access Protected Endpoint
curl -H "Authorization: Bearer <token>" \
  http://localhost:8080/api/auth/me
```

## 📚 API Endpoints

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | ❌ |
| POST | `/api/auth/login` | Login | ❌ |
| GET | `/api/auth/me` | Get current user info | ✅ |
| POST | `/api/auth/change-password` | Change password | ✅ |
| POST | `/api/auth/refresh` | Refresh JWT token | ✅ |

### User Management Endpoints
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|--------------|
| GET | `/api/users` | Get all users | ADMIN |
| GET | `/api/users/{id}` | Get user by ID | USER, ADMIN |
| GET | `/api/users/username/{username}` | Get user by username | USER, ADMIN |
| GET | `/api/users/{id}/roles` | Get user roles | USER, ADMIN |
| GET | `/api/users/{id}/permissions/{permission}` | Check permission | USER, ADMIN |
| PUT | `/api/users/{id}/roles/{roleId}` | Assign role to user | ADMIN |
| DELETE | `/api/users/{id}/roles/{roleId}` | Remove role from user | ADMIN |
| PUT | `/api/users/{id}/activate` | Activate user | ADMIN |
| PUT | `/api/users/{id}/deactivate` | Deactivate user | ADMIN |
| DELETE | `/api/users/{id}` | Delete user | ADMIN |

### Role Management Endpoints
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|--------------|
| POST | `/api/roles` | Create role | ADMIN |
| GET | `/api/roles` | Get all roles | ADMIN |
| GET | `/api/roles/{id}` | Get role by ID | ADMIN |
| GET | `/api/roles/name/{name}` | Get role by name | ADMIN |
| PUT | `/api/roles/{id}` | Update role | ADMIN |
| DELETE | `/api/roles/{id}` | Delete role | ADMIN |
| POST | `/api/roles/{roleId}/permissions/{permissionId}` | Assign permission to role | ADMIN |
| DELETE | `/api/roles/{roleId}/permissions/{permissionId}` | Remove permission from role | ADMIN |

### Permission Management Endpoints
| Method | Endpoint | Description | Required Role |
|--------|----------|-------------|--------------|
| POST | `/api/permissions` | Create permission | ADMIN |
| GET | `/api/permissions` | Get all permissions | ADMIN |
| GET | `/api/permissions/{id}` | Get permission by ID | ADMIN |
| DELETE | `/api/permissions/{id}` | Delete permission | ADMIN |

### Health & Info Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | API health status |
| GET | `/api/version` | API version info |

## 🗂️ Project Structure

```
src/main/kotlin/com/cologneto/copilot/securityapi/
├── config/
│   └── SecurityConfig.kt              # Spring Security configuration
├── controller/
│   ├── AuthenticationController.kt     # Auth endpoints
│   ├── UserController.kt               # User management
│   ├── RoleController.kt               # Role management
│   ├── PermissionController.kt         # Permission management
│   └── HealthController.kt             # Health checks
├── dto/
│   ├── AuthDto.kt                      # Auth DTOs
│   └── UserDto.kt                      # User/Role/Permission DTOs
├── entity/
│   ├── User.kt                         # User entity
│   ├── Role.kt                         # Role entity
│   └── Permission.kt                   # Permission entity
├── exception/
│   ├── Exceptions.kt                   # Custom exceptions
│   └── GlobalExceptionHandler.kt       # Exception handling
├── init/
│   └── DataInitializer.kt              # Database initialization
├── repository/
│   ├── UserRepository.kt               # User data access
│   ├── RoleRepository.kt               # Role data access
│   └── PermissionRepository.kt         # Permission data access
├── security/
│   └── jwt/
│       ├── JwtTokenProvider.kt         # JWT utilities
│       └── JwtAuthenticationFilter.kt  # JWT filter
├── service/
│   ├── AuthenticationService.kt        # Authentication logic
│   ├── AuthorizationService.kt         # Authorization logic
│   ├── UserService.kt                  # User business logic
│   └── UserDetailsServiceImpl.kt        # Spring Security integration
└── SecurityApiApplication.kt           # Application entry point
```

## 🔒 Default Users & Roles

### Users
| Username | Password | Role | Email |
|----------|----------|------|-------|
| admin | admin123 | ADMIN | admin@securityapi.com |
| user | user123 | USER | user@securityapi.com |

### Roles
| Role | Description | Default Permissions |
|------|-------------|-------------------|
| ROLE_ADMIN | Administrator | All permissions |
| ROLE_USER | Standard user | READ_USERS, VIEW_REPORTS |

### Permissions
- READ_USERS - Read user information
- CREATE_USERS - Create new users
- UPDATE_USERS - Update user information
- DELETE_USERS - Delete users
- MANAGE_ROLES - Manage roles
- MANAGE_PERMISSIONS - Manage permissions
- VIEW_REPORTS - View reports
- EXPORT_DATA - Export data

## ⚙️ Configuration

### JWT Configuration
```properties
# Token expiration (milliseconds)
app.jwt.expiration=86400000              # 24 hours

# Refresh token expiration
app.jwt.refresh-expiration=604800000     # 7 days

# JWT secret key
app.jwt.secret=your-secure-secret-key
```

### Database Configuration
```properties
# PostgreSQL Database
spring.datasource.url=jdbc:postgresql://localhost:5432/security_api
spring.datasource.username=postgres
spring.datasource.password=postgres

# Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
```

### Setup PostgreSQL

1. Install PostgreSQL (version 12+)
2. Create database:
   ```sql
   CREATE DATABASE security_api;
   ```
3. Update credentials in `application.properties`
4. Run the application - tables will be created automatically

For detailed setup instructions, see [POSTGRESQL_SETUP.md](./POSTGRESQL_SETUP.md)

## 📝 Example Usage

### 1. Register New User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john",
    "email": "john@example.com",
    "password": "secure123",
    "confirmPassword": "secure123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john",
    "password": "secure123"
  }'
```

### 3. Use Token
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzUxMiJ9..." \
  http://localhost:8080/api/auth/me
```

### 4. Admin: Create Role
```bash
curl -X POST "http://localhost:8080/api/roles?name=ROLE_EDITOR&description=Content%20Editor" \
  -H "Authorization: Bearer <admin_token>"
```

### 5. Admin: Assign Role to User
```bash
curl -X PUT http://localhost:8080/api/users/3/roles/3 \
  -H "Authorization: Bearer <admin_token>"
```

## 🧪 Testing

### Using Postman
1. Import `Postman_Collection.json` into Postman
2. Set `base_url` variable to `http://localhost:8080`
3. Login and save token to `token` variable
4. Use collections to test all endpoints

### Using cURL
See [QUICKSTART.md](./QUICKSTART.md) for complete cURL examples.

### Using H2 Console
- URL: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:securitydb`
- Username: `sa`
- Password: (leave empty)

## 🔐 Security Best Practices

### For Development
✅ Current setup is fine for development and testing

### For Production
- [ ] Change JWT secret to a strong random value (32+ characters)
- [ ] Use HTTPS/TLS for all connections
- [ ] Replace H2 with PostgreSQL, MySQL, or similar
- [ ] Implement rate limiting on auth endpoints
- [ ] Enable CORS only for trusted domains
- [ ] Set up centralized logging
- [ ] Configure database backups
- [ ] Implement 2FA for sensitive operations
- [ ] Monitor failed login attempts
- [ ] Use environment variables for secrets
- [ ] Enable request validation and sanitization
- [ ] Set up API versioning

## 📦 Technologies & Dependencies

- **Language**: Kotlin 1.9.25
- **Framework**: Spring Boot 3.5.11
- **Security**: Spring Security 6.x
- **Authentication**: JWT (JJWT 0.12.3)
- **Database**: H2 (H2 1.4.x) - Development, use PostgreSQL/MySQL for production
- **ORM**: Hibernate with Spring Data JPA
- **Build Tool**: Gradle 8.14.4
- **Java**: JDK 21

## 📚 Documentation

- **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference with examples
- **[QUICKSTART.md](./QUICKSTART.md)** - Quick start guide and examples
- **[Postman_Collection.json](./Postman_Collection.json)** - Postman API collection for testing

## 🤝 Integration Guide

### With Your Frontend (React, Vue, Angular, etc.)

```javascript
// 1. Register
const register = async (username, email, password) => {
  const response = await fetch('http://localhost:8080/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password, confirmPassword: password })
  });
  return response.json();
};

// 2. Login
const login = async (username, password) => {
  const response = await fetch('http://localhost:8080/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data;
};

// 3. Protected Request
const getProfile = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:8080/api/auth/me', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return response.json();
};
```

### With Your Mobile App (React Native, Flutter, etc.)
Similar pattern as above - obtain token from login endpoint and include in Authorization header for protected requests.

## 🐛 Troubleshooting

### Build Issues
```bash
# Clean build
./gradlew clean build -x test

# Check Java version
java -version  # Should be 21+

# Update Gradle
./gradlew wrapper --gradle-version=8.14.4
```

### Runtime Issues
- **401 Unauthorized**: Token missing or expired - re-login
- **403 Forbidden**: User lacks required role/permission
- **404 Not Found**: Resource doesn't exist - verify IDs
- **409 Conflict**: Duplicate username/email - use different value

### Database Issues
- H2 Console: http://localhost:8080/h2-console
- Reset database: Restart application (auto-creates on startup)

## 📄 License

This project is provided as-is for educational and commercial use.

## 📞 Support & Contact

For issues, questions, or contributions:
1. Review the [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
2. Check [QUICKSTART.md](./QUICKSTART.md) for examples
3. Review service class comments for implementation details

---

**Version**: 1.0.0  
**Last Updated**: February 2024  
**Status**: Production-Ready ✅

