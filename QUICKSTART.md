# Quick Start Guide

## Setup & Installation

### Prerequisites
- Java 21+
- Gradle 8.0+
- PostgreSQL 12+

### PostgreSQL Setup

**Windows:**
```bash
# Download and install from https://www.postgresql.org/download/windows/
# During installation, note the password for 'postgres' user

# Create database
psql -U postgres -c "CREATE DATABASE security_api;"
```

**macOS:**
```bash
# Install with Homebrew
brew install postgresql
brew services start postgresql

# Create database
psql -U postgres -c "CREATE DATABASE security_api;"
```

**Linux:**
```bash
# Install
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql

# Create database
sudo -u postgres psql -c "CREATE DATABASE security_api;"
```

### Clone & Build
```bash
cd security-api
./gradlew build -x test
```

### Run Application
```bash
./gradlew bootRun
```

The application will start at `http://localhost:8080`

## Quick Test

### 1. Check API Health
```bash
curl http://localhost:8080/api/health
```

### 2. Login with Default Credentials
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "type": "Bearer",
  "username": "admin",
  "email": "admin@securityapi.com",
  "roles": ["ROLE_ADMIN"]
}
```

### 3. Use Token to Access Protected Endpoint
```bash
curl -H "Authorization: Bearer <YOUR_TOKEN>" \
  http://localhost:8080/api/auth/me
```

### 4. Register New User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john",
    "email": "john@example.com",
    "password": "john123456",
    "confirmPassword": "john123456"
  }'
```

### 5. Create a New Role (Admin Only)
```bash
curl -X POST "http://localhost:8080/api/roles?name=ROLE_MODERATOR&description=Moderator%20Role" \
  -H "Authorization: Bearer <YOUR_ADMIN_TOKEN>"
```

### 6. Assign Role to User (Admin Only)
```bash
# First, get the user and role IDs, then:
curl -X PUT http://localhost:8080/api/users/3/roles/3 \
  -H "Authorization: Bearer <YOUR_ADMIN_TOKEN>"
```

## Default Test Users

| Username | Password | Role  |
|----------|----------|-------|
| admin    | admin123 | ADMIN |
| user     | user123  | USER  |

## Common Workflows

### Workflow 1: Register & Access Protected Resource
```bash
# 1. Register
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice",
    "email": "alice@example.com",
    "password": "alice123456",
    "confirmPassword": "alice123456"
  }' | jq -r '.token')

# 2. Access protected endpoint
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8080/api/auth/me
```

### Workflow 2: Admin Creates Role & Assigns to User
```bash
ADMIN_TOKEN="your_admin_token"

# 1. Create new role
curl -X POST "http://localhost:8080/api/roles?name=ROLE_EDITOR&description=Editor%20Role" \
  -H "Authorization: Bearer $ADMIN_TOKEN"

# 2. Create new permission
curl -X POST "http://localhost:8080/api/permissions?name=EDIT_CONTENT&description=Edit%20Content" \
  -H "Authorization: Bearer $ADMIN_TOKEN"

# 3. Assign permission to role (roleId=3, permissionId=9)
curl -X POST http://localhost:8080/api/roles/3/permissions/9 \
  -H "Authorization: Bearer $ADMIN_TOKEN"

# 4. Assign role to user (userId=3, roleId=3)
curl -X PUT http://localhost:8080/api/users/3/roles/3 \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

### Workflow 3: Change Password
```bash
TOKEN="your_token"

curl -X POST http://localhost:8080/api/auth/change-password \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "oldpassword",
    "newPassword": "newpassword",
    "confirmPassword": "newpassword"
  }'
```

## Database Access

Access PostgreSQL database:

```bash
# Connect to database
psql -U postgres -d security_api

# Verify tables
\dt

# Check users
SELECT * FROM "user";

# Check roles
SELECT * FROM "role";

# Exit
\q
```

For PostgreSQL setup details, see [POSTGRESQL_SETUP.md](./POSTGRESQL_SETUP.md)

## Troubleshooting

### Cannot Build
- Ensure Java 21 is installed: `java -version`
- Clear Gradle cache: `./gradlew clean`

### Token Invalid
- Make sure you're using the Bearer token format: `Authorization: Bearer <token>`
- Token may have expired (24 hour default)
- Use `/api/auth/refresh` to get a new token

### Access Denied (403)
- Verify your role has the required permission
- Admin token needed for admin endpoints

### User Not Found
- Check spelling of username
- User may be deactivated

## Configuration

To customize the application, edit `src/main/resources/application.properties`:

```properties
# Change JWT expiration (milliseconds)
app.jwt.expiration=86400000

# Change JWT secret
app.jwt.secret=your-new-secret

# Change server port
server.port=8080
```

## Next Steps

1. Review `API_DOCUMENTATION.md` for complete API reference
2. Integrate with your frontend application
3. Configure CORS for your domain
4. Set up database for production (PostgreSQL, MySQL, etc.)
5. Deploy to your server/cloud platform

## Support

For issues or questions, refer to the API documentation or review the code comments in the service classes.

