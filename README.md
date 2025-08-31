# Collaborative Document Editor

A complete microservices-based collaborative document editing system with real-time capabilities.

## 🚀 Quick Start

### Prerequisites
- Java 8 or higher
- Node.js and npm
- Maven 3.6+

### 1. Backend Setup

```bash
# Navigate to project root
cd collaborative-editing-system

# Build all services
mvn clean install

# Start services in separate terminals:

# Terminal 1 - API Gateway
cd api-gateway
java -jar target/api-gateway-1.0.0.jar

# Terminal 2 - User Management Service
cd user-management-service
java -jar target/user-management-service-1.0.0.jar

# Terminal 3 - Document Editing Service
cd document-editing-service
java -jar target/document-editing-service-1.0.0.jar

# Terminal 4 - Version Control Service
cd version-control-service
java -jar target/version-control-service-1.0.0.jar
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start frontend server
npm start
```

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:8080
- **H2 Database Consoles**:
  - User DB: http://localhost:8081/h2-console
  - Document DB: http://localhost:8082/h2-console
  - Version DB: http://localhost:8083/h2-console

## 📋 Features

### ✅ Completed Features
- **User Authentication**: Register and login with JWT tokens
- **Document Management**: Create, read, update documents
- **Real-time Collaboration**: WebSocket-based live editing
- **Version Control**: Document history and reversion
- **API Gateway**: Centralized request routing
- **Responsive UI**: Clean, modern web interface

### 🎯 How to Use

1. **Register**: Create a new account with username, email, and password
2. **Login**: Sign in with your credentials
3. **Create Document**: Click "New" to create a new document
4. **Edit**: Start typing in the editor - changes auto-save
5. **Collaborate**: Multiple users can edit the same document simultaneously
6. **Version History**: View document history and revert changes

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐
│   Frontend      │────│   API Gateway   │
│   (Port 3000)   │    │   (Port 8080)   │
└─────────────────┘    └─────────────────┘
         │                       │
         └───────────────────────┼───────────────────────┐
                                 │                       │
                    ┌─────────────────┐    ┌─────────────────┐
                    │ Document Service│────│ Version Control │
                    │   (Port 8082)   │    │   (Port 8083)   │
                    └─────────────────┘    └─────────────────┘
```

## 🛠️ Technology Stack

### Backend
- **Spring Boot**: Microservices framework
- **Spring Security**: Authentication and authorization
- **JWT**: Token-based authentication
- **WebSocket**: Real-time communication
- **H2 Database**: In-memory databases
- **Maven**: Build management

### Frontend
- **HTML5/CSS3**: Modern web standards
- **Vanilla JavaScript**: No frameworks for simplicity
- **Express.js**: Simple static file server
- **Fetch API**: HTTP requests

## 📊 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### Documents
- `GET /api/documents` - List user's documents
- `POST /api/documents` - Create new document
- `GET /api/documents/{id}` - Get document by ID
- `PUT /api/documents/{id}` - Update document
- `DELETE /api/documents/{id}` - Delete document

### Version Control
- `GET /api/versions/{documentId}/history` - Get version history
- `POST /api/versions/{documentId}/revert/{versionId}` - Revert to version

## 🔧 Development

### Running Tests
```bash
mvn test
```

### Building for Production
```bash
mvn clean package -DskipTests
```

### Database Access
Use the H2 console URLs above with these credentials:
- **JDBC URL**: `jdbc:h2:mem:userdb` (or docdb/versiondb)
- **Username**: `sa`
- **Password**: *(leave empty)*

## 🚀 Future Enhancements

- [ ] Rich text editor (TinyMCE/CKEditor)
- [ ] User permissions and roles
- [ ] File attachments
- [ ] Real-time user cursors
- [ ] Offline editing with sync
- [ ] Docker containerization
- [ ] Kubernetes deployment

## 📝 Notes

- The system uses in-memory H2 databases (data resets on restart)
- JWT tokens expire after 24 hours
- WebSocket connection enables real-time collaboration
- Auto-save triggers after 2 seconds of inactivity
- All services must be running for full functionality

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

---

**Happy collaborating! 🎉**
