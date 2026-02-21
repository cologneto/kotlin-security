# PostgreSQL Setup Guide for Security API

## Prerequisites

- PostgreSQL 12 or higher
- PostgreSQL client tools (psql)
- pgAdmin (optional, for GUI management)

## Installation Steps

### Windows

#### Option 1: Using PostgreSQL Installer
1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Run the installer
3. During installation, note the password for the `postgres` user
4. Keep the default port 5432
5. Complete the installation

#### Option 2: Using Windows Subsystem for Linux (WSL)
```bash
# Install PostgreSQL in WSL
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib

# Start the service
sudo service postgresql start
```

### macOS

```bash
# Using Homebrew
brew install postgresql

# Start the service
brew services start postgresql

# Or manually
pg_ctl -D /usr/local/var/postgres start
```

### Linux (Ubuntu/Debian)

```bash
# Update package list
sudo apt-get update

# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Start the service
sudo systemctl start postgresql

# Enable to start on boot
sudo systemctl enable postgresql
```

---

## Database Setup

### 1. Connect to PostgreSQL

```bash
# Using psql
psql -U postgres

# Or on Linux/macOS
sudo -u postgres psql
```

### 2. Create Database

```sql
-- Create the database
CREATE DATABASE security_api;

-- Verify creation
\l

-- Connect to the database
\c security_api
```

### 3. Create User (Optional but Recommended)

```sql
-- Create a dedicated user
CREATE USER security_user WITH PASSWORD 'secure_password_here';

-- Grant privileges
GRANT CONNECT ON DATABASE security_api TO security_user;
GRANT USAGE ON SCHEMA public TO security_user;
GRANT CREATE ON SCHEMA public TO security_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO security_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO security_user;

-- Verify
\du
```

---

## Application Configuration

### Update application.properties

Edit `src/main/resources/application.properties`:

```properties
# Database Configuration (PostgreSQL)
spring.datasource.url=jdbc:postgresql://localhost:5432/security_api
spring.datasource.driverClassName=org.postgresql.Driver
spring.datasource.username=postgres
spring.datasource.password=postgres

# For custom user:
# spring.datasource.username=security_user
# spring.datasource.password=secure_password_here

# JPA/Hibernate Configuration
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQL10Dialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.jdbc.batch_size=20
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.order_updates=true
```

### Configuration Options Explained

| Property | Value | Description |
|----------|-------|-------------|
| spring.datasource.url | jdbc:postgresql://localhost:5432/security_api | PostgreSQL connection URL |
| spring.datasource.username | postgres | Database user |
| spring.datasource.password | postgres | Database password |
| spring.jpa.hibernate.ddl-auto | update | Auto-create/update schema |
| spring.jpa.database-platform | PostgreSQL10Dialect | PostgreSQL dialect for Hibernate |
| spring.jpa.properties.hibernate.jdbc.batch_size | 20 | Batch insert/update size for performance |

### DDL Options

- `create-drop`: Create schema on startup, drop on shutdown (development only)
- `create`: Create schema on startup
- **`update`**: Update schema if needed (recommended for PostgreSQL)
- `validate`: Validate schema matches entities
- `none`: Do nothing

---

## Running the Application

### 1. Verify PostgreSQL is Running

```bash
# Check service status
sudo systemctl status postgresql

# Or on macOS
brew services list | grep postgresql

# Or connect to verify
psql -U postgres -d security_api -c "SELECT version();"
```

### 2. Build the Application

```bash
cd C:\development\Java-Copilot\security-api
.\gradlew clean build -x test
```

### 3. Run the Application

```bash
.\gradlew bootRun
```

The application will:
- Automatically create tables based on entities
- Populate default data (users, roles, permissions)
- Start on http://localhost:8080

### 4. Verify Database Population

```bash
# Connect to database
psql -U postgres -d security_api

# Check tables
\dt

# Check users table
SELECT * FROM "user";

# Check roles table
SELECT * FROM "role";

# Check permissions table
SELECT * FROM "permission";

# Exit
\q
```

---

## Default Users (Auto-created)

After first run, these users are available:

| Username | Password | Role | Email |
|----------|----------|------|-------|
| admin | admin123 | ROLE_ADMIN | admin@securityapi.com |
| user | user123 | ROLE_USER | user@securityapi.com |

---

## Testing the API

### 1. Login

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### 2. Use Token

```bash
curl -H "Authorization: Bearer <token>" \
  http://localhost:8080/api/auth/me
```

### 3. Import Postman Collection

Import `Postman_Collection.json` and test all 35+ endpoints

---

## Common Issues & Solutions

### Issue: Connection Refused

**Error:**
```
FATAL: Ident authentication failed for user "postgres"
```

**Solution:**
```bash
# Verify PostgreSQL is running
sudo systemctl status postgresql

# Start if not running
sudo systemctl start postgresql
```

### Issue: Authentication Failed

**Error:**
```
org.postgresql.util.PSQLException: FATAL: password authentication failed
```

**Solution:**
1. Verify credentials in application.properties
2. Reset PostgreSQL password:

```bash
# Connect as postgres user
sudo -u postgres psql

# In psql:
ALTER USER postgres WITH PASSWORD 'newpassword';
```

### Issue: Database Does Not Exist

**Error:**
```
FATAL: database "security_api" does not exist
```

**Solution:**
```sql
-- Create the database
CREATE DATABASE security_api;
```

### Issue: Tables Not Created

**Error:**
```
ERROR: relation "user" does not exist
```

**Solution:**
Set `spring.jpa.hibernate.ddl-auto=create` in application.properties and restart

---

## Backup & Restore

### Backup Database

```bash
# Full database backup
pg_dump -U postgres security_api > security_api_backup.sql

# Compressed backup
pg_dump -U postgres security_api | gzip > security_api_backup.sql.gz

# With verbose output
pg_dump -U postgres -v security_api > security_api_backup.sql
```

### Restore Database

```bash
# From SQL file
psql -U postgres security_api < security_api_backup.sql

# From compressed file
gunzip -c security_api_backup.sql.gz | psql -U postgres security_api

# Drop and recreate (fresh start)
dropdb -U postgres security_api
createdb -U postgres security_api
psql -U postgres security_api < security_api_backup.sql
```

---

## Performance Tuning

### Update application.properties for Performance

```properties
# Connection Pool
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.idle-timeout=600000
spring.datasource.hikari.max-lifetime=1800000

# Hibernate Optimization
spring.jpa.properties.hibernate.jdbc.batch_size=20
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.order_updates=true
spring.jpa.properties.hibernate.jdbc.batch_versioned_data=true
spring.jpa.properties.hibernate.dialect.fetch_size=50
```

### Create Indexes for Common Queries

```sql
-- Connect to database
psql -U postgres security_api

-- Create indexes
CREATE INDEX idx_user_username ON "user"(username);
CREATE INDEX idx_user_email ON "user"(email);
CREATE INDEX idx_role_name ON "role"(name);
CREATE INDEX idx_permission_name ON "permission"(name);

-- Verify indexes
\di
```

---

## Production Considerations

### 1. Change Default Credentials

Update `src/main/kotlin/.../init/DataInitializer.kt`:

```kotlin
// Change admin password
val adminUser = User(
    username = "admin",
    email = "admin@securityapi.com",
    password = passwordEncoder.encode("CHANGE_THIS_PASSWORD"),
    // ...
)
```

### 2. Use Environment Variables

```properties
# application.properties
spring.datasource.url=${DB_URL}
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
app.jwt.secret=${JWT_SECRET}
```

### 3. Enable PostgreSQL Security

```sql
-- Restrict public access
REVOKE ALL ON DATABASE security_api FROM public;

-- Grant specific privileges
GRANT CONNECT ON DATABASE security_api TO security_user;
GRANT USAGE ON SCHEMA public TO security_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO security_user;
```

### 4. Set DDL to 'validate' in Production

```properties
# application.properties (production)
spring.jpa.hibernate.ddl-auto=validate
```

This prevents accidental schema changes.

---

## Monitoring & Logging

### Enable Query Logging

```properties
# application.properties
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

### PostgreSQL Logs

```bash
# View PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-*.log

# Or on macOS
tail -f /usr/local/var/log/postgresql.log
```

---

## Useful PostgreSQL Commands

```bash
# Connect to database
psql -U postgres -d security_api

# List databases
\l

# List tables
\dt

# Describe table
\d "user"

# Show table contents
SELECT * FROM "user";

# Count rows
SELECT COUNT(*) FROM "user";

# Check active connections
SELECT datname, pid, usename FROM pg_stat_activity;

# Kill connection
SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'security_api';

# Check database size
SELECT pg_database.datname, pg_size_pretty(pg_database_size(pg_database.datname)) AS size
FROM pg_database;

# Vacuum and analyze (maintenance)
VACUUM ANALYZE;

# Exit psql
\q
```

---

## Docker Setup (Optional)

### Run PostgreSQL in Docker

```bash
# Pull PostgreSQL image
docker pull postgres:15

# Run PostgreSQL container
docker run --name security-api-postgres \
  -e POSTGRES_DB=security_api \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  -d postgres:15

# View logs
docker logs security-api-postgres

# Connect to container
docker exec -it security-api-postgres psql -U postgres
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: security_api
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - security-api-network

volumes:
  postgres_data:

networks:
  security-api-network:
```

Run with:
```bash
docker-compose up -d
```

---

## Quick Start Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `security_api` created
- [ ] User credentials updated in application.properties
- [ ] JWT secret changed in application.properties
- [ ] Application built: `./gradlew clean build -x test`
- [ ] Application running: `./gradlew bootRun`
- [ ] API responding: `curl http://localhost:8080/api/health`
- [ ] Postman collection imported and tested
- [ ] Default users verified in database
- [ ] Ready for development or deployment

---

## Next Steps

1. **Development**: Use `update` DDL strategy
2. **Testing**: Run Postman collection
3. **Staging**: Test with realistic data
4. **Production**: Change to `validate` DDL strategy

For more information, see:
- Main README.md
- API_DOCUMENTATION.md
- QUICKSTART.md

