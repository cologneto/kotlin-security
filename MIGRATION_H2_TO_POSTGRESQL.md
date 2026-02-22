# Migration Guide: H2 to PostgreSQL

This guide explains how to migrate from H2 (in-memory database) to PostgreSQL.

## Why Migrate to PostgreSQL?

| Feature | H2 | PostgreSQL |
|---------|----|-----------| 
| Data Persistence | ❌ Memory-only | ✅ Persistent |
| Scalability | ❌ Limited | ✅ Enterprise-grade |
| Performance | ⚠️ For testing | ✅ Production-ready |
| Concurrency | ⚠️ Limited | ✅ Excellent |
| Security | ⚠️ Basic | ✅ Advanced |
| Use Case | 🧪 Testing/Dev | 🏢 Production |

## Migration Steps

### Step 1: Setup PostgreSQL

```bash
# Windows
# Download from https://www.postgresql.org/download/windows/
# Install and note the postgres user password

# macOS
brew install postgresql
brew services start postgresql

# Linux
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql

# Create database
psql -U postgres
CREATE DATABASE security_api;
\q
```

### Step 2: Update Dependencies

✅ Already done in `build.gradle.kts`:
- Removed: `com.h2database:h2`
- Added: `org.postgresql:postgresql`

### Step 3: Update Configuration

Files already updated:
- `application.properties` - PostgreSQL config
- `application-dev.properties` - Development profile
- `application-prod.properties` - Production profile

### Step 4: Update Database Properties

**application.properties:**
```properties
# PostgreSQL connection
spring.datasource.url=jdbc:postgresql://localhost:5432/security_api
spring.datasource.username=postgres
spring.datasource.password=postgres

# Hibernate DDL strategy
spring.jpa.hibernate.ddl-auto=update  # Auto-create tables

# PostgreSQL dialect
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
```

### Step 5: Rebuild and Run

```bash
# Clean build
./gradlew clean build -x test

# Run the application
./gradlew bootRun
```

Hibernate will automatically:
1. Connect to PostgreSQL
2. Create tables based on entities
3. Run DataInitializer to populate default data
4. Start the API

### Step 6: Verify Migration

```bash
# Connect to PostgreSQL
psql -U postgres -d security_api

# Check tables
\dt

# Verify data
SELECT COUNT(*) FROM "user";
SELECT COUNT(*) FROM "role";
SELECT COUNT(*) FROM "permission";

# Exit
\q
```

## Export H2 Data (If Needed)

If you have existing H2 data:

```bash
# Start with H2 profile
./gradlew bootRun --args='--spring.profiles.active=h2'

# Export as CSV
# Use PostgreSQL tools to import
```

## Configuration Files Explained

### application.properties (Default)
- Used when no profile is specified
- PostgreSQL configuration
- Standard settings for development

### application-dev.properties (Development)
- Use: `./gradlew bootRun --args='--spring.profiles.active=dev'`
- More verbose logging
- Easier debugging
- Update DDL strategy

### application-prod.properties (Production)
- Use: `java -jar app.jar --spring.profiles.active=prod`
- Environment variable support
- Validate DDL strategy (no auto-creation)
- Optimized connection pooling
- Reduced logging

## Running with Different Profiles

```bash
# Development (with debug logging)
./gradlew bootRun --args='--spring.profiles.active=dev'

# Production (with environment variables)
java -jar app.jar --spring.profiles.active=prod \
  --DATABASE_URL=jdbc:postgresql://prod.db:5432/api \
  --DATABASE_USER=appuser \
  --DATABASE_PASSWORD=secure_password

# Using environment variables
export SPRING_PROFILES_ACTIVE=prod
export DATABASE_URL=jdbc:postgresql://localhost:5432/security_api
./gradlew bootRun
```

## Using Docker Compose (Recommended)

Easiest way to get PostgreSQL running:

```bash
# Start PostgreSQL and pgAdmin
docker-compose up -d

# View status
docker-compose ps

# View logs
docker-compose logs -f postgres

# Connect with psql
psql -U postgres -d security_api -h localhost

# Stop containers
docker-compose down
```

Access pgAdmin at: http://localhost:5050
- Email: admin@example.com
- Password: admin

## Performance Optimization

### Connection Pooling

```properties
# Increase pool size for production
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.minimum-idle=5
```

### Batch Operations

```properties
# Enable batch inserts/updates
spring.jpa.properties.hibernate.jdbc.batch_size=20
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.order_updates=true
```

### Create Indexes

```bash
psql -U postgres -d security_api << EOF
CREATE INDEX idx_user_username ON "user"(username);
CREATE INDEX idx_user_email ON "user"(email);
CREATE INDEX idx_role_name ON "role"(name);
CREATE INDEX idx_permission_name ON "permission"(name);
EOF
```

## Troubleshooting

### Connection Refused
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Start if not running
sudo systemctl start postgresql
```

### Authentication Failed
```sql
-- Reset password
psql -U postgres
ALTER USER postgres WITH PASSWORD 'newpassword';
```

### Tables Not Created
```properties
# Ensure DDL is set to create/update (not validate)
spring.jpa.hibernate.ddl-auto=update
```

### Test Connection
```bash
# Test connection from command line
psql -U postgres -d security_api -h localhost -c "SELECT version();"
```

## Backup & Restore

### Backup PostgreSQL Database

```bash
# Full backup
pg_dump -U postgres security_api > backup.sql

# Compressed backup
pg_dump -U postgres security_api | gzip > backup.sql.gz

# From Docker
docker-compose exec postgres pg_dump -U postgres security_api > backup.sql
```

### Restore Database

```bash
# From SQL file
psql -U postgres security_api < backup.sql

# From Docker
cat backup.sql | docker-compose exec -T postgres psql -U postgres security_api
```

## Production Deployment

### Step 1: Use Production Profile

```bash
java -jar security-api-0.0.1-SNAPSHOT.jar \
  --spring.profiles.active=prod
```

### Step 2: Set Environment Variables

```bash
export DATABASE_URL=jdbc:postgresql://prod-server:5432/security_api
export DATABASE_USER=app_user
export DATABASE_PASSWORD=secure_password_here
export JWT_SECRET=your-very-long-secure-secret-key-here
```

### Step 3: Set DDL to Validate

```properties
# application-prod.properties
spring.jpa.hibernate.ddl-auto=validate
```

This prevents accidental schema changes in production.

### Step 4: Setup Database

```bash
# Connect to production database
psql -U app_user -d security_api -h prod-server

# Verify tables exist
\dt

# Check data
SELECT COUNT(*) FROM "user";
```

## Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `security_api` created
- [ ] Dependencies updated (build.gradle.kts)
- [ ] Configuration updated (application.properties)
- [ ] Development profile created (application-dev.properties)
- [ ] Production profile created (application-prod.properties)
- [ ] Application built (`./gradlew clean build -x test`)
- [ ] Application started (`./gradlew bootRun`)
- [ ] Tables created automatically
- [ ] Default data populated
- [ ] API responding at http://localhost:8080/api/health
- [ ] Tested with Postman collection
- [ ] Indexes created for performance
- [ ] Backup strategy implemented
- [ ] Ready for production deployment

## Next Steps

1. **Testing**: Run full test suite with PostgreSQL
2. **Performance**: Monitor and optimize queries
3. **Backup**: Setup automated backups
4. **Monitoring**: Configure logging and alerting
5. **Deployment**: Deploy to production environment

## References

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Hibernate Dialect Documentation](https://docs.jboss.org/hibernate/orm/current/userguide/html_single/Hibernate_User_Guide.html)
- [Spring Boot Database Support](https://spring.io/projects/spring-data-jpa)
- [POSTGRESQL_SETUP.md](./POSTGRESQL_SETUP.md) - Detailed setup guide
