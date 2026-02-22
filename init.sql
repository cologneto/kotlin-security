-- Initialize PostgreSQL database for Security API
-- This script runs automatically when using docker-compose

-- Create extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Grant permissions to user
GRANT CONNECT ON DATABASE security_api TO postgres;
GRANT USAGE ON SCHEMA public TO postgres;
GRANT CREATE ON SCHEMA public TO postgres;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_username ON "user"(username) WHERE "username" IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_user_email ON "user"(email) WHERE "email" IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_role_name ON "role"(name) WHERE "name" IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_permission_name ON "permission"(name) WHERE "name" IS NOT NULL;

-- Enable query logging
ALTER SYSTEM SET log_statement = 'all';
ALTER SYSTEM SET log_duration = 'on';
ALTER SYSTEM SET log_min_duration_statement = 1000;

-- Select database
\c security_api

