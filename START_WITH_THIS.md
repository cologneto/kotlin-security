# Security API - Complete Project

## 📚 Project Overview

This repository contains a complete, production-ready authentication and authorization system with both backend and frontend components:

- **Backend**: Spring Boot REST API with Kotlin
- **Frontend**: React with Redux, Redux-Saga, and TypeScript

---

## 🗂️ Project Structure

```
security-api/
├── src/                          # Backend Kotlin source
├── build/                        # Build artifacts
├── frontend/                     # React frontend
│   ├── src/                     # Frontend source
│   ├── package.json             # Dependencies
│   ├── tsconfig.json            # TypeScript config
│   └── FRONTEND_ARCHITECTURE.md # Architecture guide
├── .env.example                 # Environment template
├── docker-compose.yml           # Docker configuration
├── build.gradle.kts             # Gradle build file
├── API_DOCUMENTATION.md         # API reference
├── README.md                    # This file
├── FRONTEND_INDEX.md            # Frontend complete index
├── FRONTEND_SUMMARY.md          # Frontend summary
├── FRONTEND_QUICK_REFERENCE.md  # Frontend quick ref
└── [other documentation files]
```

---

## 🚀 Quick Start

### Backend

```bash
# Build
./gradlew build -x test

# Run
./gradlew bootRun
```

Backend runs on `http://localhost:8080`

### Frontend

```bash
cd frontend

# Install
npm install

# Start
npm start
```

Frontend runs on `http://localhost:3000`

---

## 📖 Documentation

### Backend Documentation
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Complete API reference
- [README.md](./README.md) - Backend setup guide
- [QUICKSTART.md](./QUICKSTART.md) - Quick start guide

### Frontend Documentation
- [FRONTEND_INDEX.md](./FRONTEND_INDEX.md) - **START HERE** - Complete frontend index
- [FRONTEND_SUMMARY.md](./FRONTEND_SUMMARY.md) - Frontend implementation summary
- [frontend/FRONTEND_ARCHITECTURE.md](./frontend/FRONTEND_ARCHITECTURE.md) - Architecture guide
- [frontend/SETUP_GUIDE.md](./frontend/SETUP_GUIDE.md) - Setup instructions
- [frontend/CODE_EXAMPLES.md](./frontend/CODE_EXAMPLES.md) - Code examples
- [frontend/FRONTEND_QUICK_REFERENCE.md](./frontend/FRONTEND_QUICK_REFERENCE.md) - Quick reference

### Getting Started
1. **New to the project?** → Read [FRONTEND_INDEX.md](./FRONTEND_INDEX.md)
2. **Want architecture details?** → Read [frontend/FRONTEND_ARCHITECTURE.md](./frontend/FRONTEND_ARCHITECTURE.md)
3. **Setting up?** → Follow [frontend/SETUP_GUIDE.md](./frontend/SETUP_GUIDE.md)
4. **Need examples?** → Check [frontend/CODE_EXAMPLES.md](./frontend/CODE_EXAMPLES.md)

---

## 🔐 Features

### Authentication
- ✅ User registration with email validation
- ✅ Secure login with JWT tokens
- ✅ Automatic token refresh
- ✅ Password management
- ✅ Session management

### Authorization
- ✅ Role-based access control (RBAC)
- ✅ Fine-grained permissions
- ✅ Protected routes
- ✅ Role assignment
- ✅ Permission checking

### User Management
- ✅ Create users
- ✅ View user list
- ✅ Activate/deactivate users
- ✅ Assign roles
- ✅ Delete users
- ✅ View user permissions

### Admin Features
- ✅ Complete user management
- ✅ Role administration
- ✅ Permission management
- ✅ User activity tracking
- ✅ Account status control

---

## 🏗️ Architecture

### Backend Architecture
- **Language**: Kotlin
- **Framework**: Spring Boot 3.5.11
- **Database**: PostgreSQL (H2 for dev)
- **Security**: Spring Security + JWT
- **API**: RESTful
- **Build**: Gradle

### Frontend Architecture
- **Framework**: React 18
- **State Management**: Redux + Redux-Saga
- **HTTP Client**: Axios
- **Language**: TypeScript
- **Routing**: React Router v6
- **Build**: Create React App

### Design Patterns
- **Backend**: Layered architecture with JWT
- **Frontend**: Feature-based Redux with Sagas
- **Both**: SOLID principles, service layer pattern

---

## 🚀 Deployment

### Backend Deployment
- Docker support via `docker-compose.yml`
- PostgreSQL database configuration
- Environment-based configuration
- Multiple environment profiles

### Frontend Deployment
- Vercel (recommended)
- Netlify
- GitHub Pages
- Docker

See respective documentation for detailed deployment steps.

---

## 👥 Demo Credentials

### Admin User
- **Username**: `admin`
- **Password**: `admin123`
- **Role**: ADMIN
- **Email**: admin@securityapi.com

### Regular User
- **Username**: `user`
- **Password**: `user123`
- **Role**: USER
- **Email**: user@securityapi.com

---

## 📱 API Endpoints

### Authentication
```
POST   /api/auth/login             - Login
POST   /api/auth/register          - Register
GET    /api/auth/me                - Current user
POST   /api/auth/change-password   - Change password
POST   /api/auth/refresh           - Refresh token
```

### Users
```
GET    /api/users                  - All users (admin)
GET    /api/users/{id}             - User by ID
GET    /api/users/{id}/roles       - User roles
PUT    /api/users/{id}/activate    - Activate user
PUT    /api/users/{id}/deactivate  - Deactivate user
DELETE /api/users/{id}             - Delete user
```

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

---

## 🛠️ Technology Stack

### Backend
- Java 21
- Kotlin 1.9+
- Spring Boot 3.5.11
- Spring Security
- JWT (JSON Web Tokens)
- PostgreSQL / H2
- Gradle 8.14
- Docker

### Frontend
- React 18+
- Redux
- Redux-Saga
- Axios
- TypeScript 4.9+
- React Router v6
- CSS3
- Node 16+
- npm 8+

---

## 🔧 Configuration

### Backend Configuration
- Edit `application-dev.properties` for development
- Edit `application-prod.properties` for production
- Configure PostgreSQL connection in `application.properties`

### Frontend Configuration
- Create `.env` file with:
  ```env
  REACT_APP_API_URL=http://localhost:8080/api
  ```

---

## 🐳 Docker Support

### Run Everything with Docker
```bash
docker-compose up
```

This starts:
- Backend API (port 8080)
- PostgreSQL database (port 5432)
- Frontend (port 3000)

---

## 📊 Project Statistics

### Backend
- Kotlin source files: 20+
- REST endpoints: 15+
- Domain entities: 5
- Services: 5
- Controllers: 2

### Frontend
- TypeScript files: 34
- Pages: 6
- Components: 3
- Redux domains: 2
- Custom hooks: 3
- CSS files: 9
- Documentation files: 5

---

## 🎯 Getting Started

### First Time Setup

1. **Clone/Navigate to project**
   ```bash
   cd security-api
   ```

2. **Start Backend**
   ```bash
   ./gradlew bootRun
   ```

3. **Start Frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Demo credentials available (see above)

### Learning the Codebase

1. **Backend Structure**: Check `src/main/kotlin` folder
2. **Frontend Structure**: Check `frontend/src` folder
3. **Frontend Architecture**: Read [frontend/FRONTEND_ARCHITECTURE.md](./frontend/FRONTEND_ARCHITECTURE.md)
4. **API Endpoints**: Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 🔍 Key Files to Review

### Backend
- `src/main/kotlin/com/cologneto/copilot/securityapi/` - Main application
- `src/main/kotlin/.../config/SecurityConfig.kt` - Security configuration
- `src/main/kotlin/.../controller/AuthController.kt` - Auth endpoints
- `src/main/kotlin/.../service/AuthenticationService.kt` - Auth logic

### Frontend
- `frontend/src/store/` - Redux store configuration
- `frontend/src/services/` - Business logic services
- `frontend/src/pages/` - Application pages
- `frontend/src/App.tsx` - Root component

---

## 🐛 Debugging

### Backend
- Check logs in console
- Enable DEBUG logging in properties file
- Use IDE debugger

### Frontend
- Use Redux DevTools extension
- Use React DevTools extension
- Check browser console
- Check Network tab for API calls

---

## 🚨 Troubleshooting

### Backend Issues
- **Port 8080 in use**: Kill process or use different port
- **Database error**: Check PostgreSQL is running
- **Compile error**: Run `./gradlew clean build`

### Frontend Issues
- **API connection error**: Ensure backend is running on 8080
- **Login fails**: Check credentials and backend availability
- **Dependencies error**: Run `npm install` again
- **Port 3000 in use**: Kill process or use different port

### Common Solutions
1. Clear cache: `npm cache clean --force`
2. Reinstall: Delete `node_modules`, run `npm install`
3. Restart services: Stop and start both backend and frontend
4. Check logs: Review console output for errors

---

## 📚 Learning Resources

### For Backend Development
- Spring Boot Documentation
- Spring Security Documentation
- JWT Best Practices
- Kotlin Documentation

### For Frontend Development
- React Documentation
- Redux Documentation
- Redux-Saga Documentation
- TypeScript Documentation

### Project-Specific
- This README
- FRONTEND_INDEX.md
- FRONTEND_ARCHITECTURE.md
- API_DOCUMENTATION.md

---

## 🤝 Contributing

### Code Style
- Follow existing patterns
- Use TypeScript for type safety
- Write meaningful comments
- Keep functions focused

### Before Committing
- Test your changes
- Run build/compile
- Check Redux DevTools
- Verify no console errors

---

## 📝 License

MIT License - See LICENSE file for details

---

## 📞 Support

For detailed information:

1. **Frontend Setup**: [frontend/SETUP_GUIDE.md](./frontend/SETUP_GUIDE.md)
2. **Frontend Architecture**: [frontend/FRONTEND_ARCHITECTURE.md](./frontend/FRONTEND_ARCHITECTURE.md)
3. **API Reference**: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
4. **Backend README**: [README.md](./README.md)
5. **Quick Reference**: [frontend/FRONTEND_QUICK_REFERENCE.md](./frontend/FRONTEND_QUICK_REFERENCE.md)

---

## ✨ Features Implemented

- ✅ Complete authentication system
- ✅ User management
- ✅ Role-based authorization
- ✅ Protected routes
- ✅ Redux state management
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design
- ✅ Full TypeScript support
- ✅ SOLID principles
- ✅ Comprehensive documentation

---

## 🎉 Ready to Go!

The system is fully functional and ready for:
- Development
- Testing
- Deployment
- Extension

Start with [FRONTEND_INDEX.md](./FRONTEND_INDEX.md) for a complete overview!

---

**Happy Coding! 🚀**

For detailed frontend documentation, see [FRONTEND_INDEX.md](./FRONTEND_INDEX.md)

