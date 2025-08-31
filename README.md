# Collaborative Editing System - Complete Demo

## 🚀 **System Overview**

A comprehensive collaborative document editing system built with microservices architecture, featuring user management, real-time collaboration, document sharing, templates, and export functionality.

## 🏗️ **Architecture**

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Gateway   │    │  User Service   │
│   (Port 3000)   │◄──►│   (Port 8080)   │◄──►│   (Port 8081)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ Document Service│    │Version Control  │
                       │   (Port 8082)   │    │   (Port 8083)   │
                       └─────────────────┘    └─────────────────┘
```

## ✨ **Features**

### 🔐 **Authentication & User Management**
- User registration and login
- JWT-based authentication
- Role-based access control (Admin, Editor, User, Viewer)

### 📝 **Document Management**
- Create, edit, and delete documents
- Real-time collaborative editing
- Auto-save functionality
- Version history tracking

### 🔗 **Document Sharing**
- Share documents with other users
- Granular permissions (Read-Only, Read-Write)
- Permission management interface

### 📋 **Document Templates**
- Pre-built templates for common document types
- Template categories (Business, Development, Project Management)
- Create documents from templates

### 📤 **File Export**
- Export documents in multiple formats:
  - **TXT** - Plain text format
  - **HTML** - Web page with styling
  - **JSON** - Structured data format

## 🛠️ **Technology Stack**

- **Backend**: Java 8, Spring Boot 2.7.18
- **Database**: H2 (In-memory)
- **Authentication**: JWT
- **Frontend**: HTML5, CSS3, JavaScript (ES6)
- **Build Tool**: Maven
- **Architecture**: Microservices

## 🚀 **Quick Start**

### Prerequisites
- Java 8 or higher
- Maven 3.6+
- Node.js 14+ (for frontend)

### 1. Start Backend Services

Open separate terminals and run each service:

```bash
# Terminal 1: API Gateway
cd api-gateway
mvn spring-boot:run

# Terminal 2: User Management Service
cd user-management-service
mvn spring-boot:run

# Terminal 3: Document Editing Service
cd document-editing-service
mvn spring-boot:run

# Terminal 4: Version Control Service
cd version-control-service
mvn spring-boot:run
```

### 2. Start Frontend

```bash
# Terminal 5: Frontend
cd frontend
npm start
# or
node server.js
```

### 3. Access the Application

Open your browser and go to: **http://localhost:3000**

## 👥 **Demo Users**

The system comes with pre-configured demo users:

| Username | Password | Role | Description |
|----------|----------|------|-------------|
| `admin` | `admin123` | Administrator | Full system access |
| `editor` | `editor123` | Editor | Can edit documents |
| `user` | `user123` | User | Read-only access |

## 🎯 **Demo Scenarios**

### Scenario 1: User Registration & Authentication
1. Register a new user or login with existing credentials
2. Experience role-based access control

### Scenario 2: Document Creation & Editing
1. Create a new document from scratch
2. Use the auto-save feature
3. Edit collaboratively (open in multiple browsers)

### Scenario 3: Document Sharing
1. Create a document as admin
2. Share it with editor user (Read-Write permission)
3. Share it with regular user (Read-Only permission)
4. Test permission enforcement

### Scenario 4: Template Usage
1. Browse available document templates
2. Create a document from a template
3. Customize the template content

### Scenario 5: File Export
1. Create or edit a document
2. Export in different formats (TXT, HTML, JSON)
3. Download and verify the exported files

## � **API Endpoints**

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Documents
- `GET /api/documents` - List user's documents
- `POST /api/documents` - Create new document
- `GET /api/documents/{id}` - Get document by ID
- `PUT /api/documents/{id}` - Update document
- `DELETE /api/documents/{id}` - Delete document

### Sharing
- `POST /api/documents/{id}/share` - Share document
- `DELETE /api/documents/{id}/share/{user}` - Revoke share
- `GET /api/documents/{id}/shares` - List shares

### Templates
- `GET /api/documents/templates` - List templates
- `POST /api/documents/templates` - Create template
- `POST /api/documents/templates/{id}/create-document` - Create from template

### Export
- `GET /api/documents/{id}/export/txt` - Export as TXT
- `GET /api/documents/{id}/export/html` - Export as HTML
- `GET /api/documents/{id}/export/json` - Export as JSON

## � **Automated Demo Script**

Run the comprehensive demo script to see all features in action:

```bash
# Make the script executable
chmod +x demo.sh

# Run the demo
./demo.sh
```

The script will:
- ✅ Check service availability
- ✅ Create demo users with different roles
- ✅ Create sample documents
- ✅ Demonstrate sharing functionality
- ✅ Create document templates
- ✅ Test export functionality
- ✅ Generate a comprehensive report

## 🎓 **For Professor Presentation**

This system demonstrates:

1. **Microservices Architecture** - Service decomposition and communication
2. **RESTful API Design** - Proper HTTP methods and status codes
3. **Security Implementation** - JWT authentication and authorization
4. **Database Design** - Entity relationships and data persistence
5. **Frontend-Backend Integration** - AJAX calls and state management
6. **User Experience** - Intuitive interface and responsive design
7. **Scalability Concepts** - Service isolation and load distribution
8. **Real-world Application** - Complete document management system

## � **Troubleshooting**

### Services Not Starting
- Ensure Java 8+ is installed: `java -version`
- Ensure Maven is installed: `mvn -version`
- Check port availability: `netstat -an | find "8080"`

### Frontend Not Loading
- Ensure Node.js is installed: `node -v`
- Install dependencies: `cd frontend && npm install`
- Check if backend services are running

### CORS Issues
- Backend services include CORS configuration
- Frontend makes requests to `http://localhost:8080` (API Gateway)

### Database Issues
- H2 database is in-memory (data resets on restart)
- Check logs for database connection errors

## 📝 **Development Notes**

- All services use Spring Boot with embedded Tomcat
- H2 database runs in-memory for demo purposes
- JWT tokens expire after 24 hours
- WebSocket support is configured for real-time features
- Frontend uses vanilla JavaScript (no frameworks)

## 🎉 **Ready for Demo!**

Your collaborative editing system is now complete with all enterprise-level features. The system showcases advanced software engineering concepts and is perfect for demonstrating microservices architecture, security implementation, and modern web development practices.

**Happy presenting! �**
