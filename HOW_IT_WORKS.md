# 🏗️ How the HR Management System Works

## 📐 Overall Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   React Frontend │  ←──→   │  Express Backend │  ←──→   │    MongoDB      │
│   (Port 3000)    │  HTTP   │   (Port 5001)   │  TCP    │   (Port 27017)  │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

## 🔄 Request Flow

### 1. User Action → Frontend
```
User clicks "Login" button
    ↓
React component handles click
    ↓
Calls AuthContext.login()
    ↓
Makes HTTP POST request to backend
```

### 2. Frontend → Backend
```
Axios sends request: POST /api/auth/login
    ↓
Request goes through Vite proxy (frontend/vite.config.js)
    ↓
Proxy forwards to: http://localhost:5001/api/auth/login
```

### 3. Backend Processing
```
Express receives request
    ↓
Routes to: backend/src/routes/auth.js
    ↓
Calls controller: backend/src/controllers/authController.js
    ↓
Controller queries MongoDB using Mongoose
    ↓
MongoDB returns user data
    ↓
Controller validates password
    ↓
Controller generates JWT token
    ↓
Returns JSON response to frontend
```

### 4. Backend → Frontend
```
Response: { success: true, token: "...", user: {...} }
    ↓
AuthContext receives response
    ↓
Stores token in localStorage
    ↓
Updates React state
    ↓
Redirects to Dashboard
```

---

## 🗂️ Backend Structure

### Entry Point: `backend/server.js`

```javascript
1. Loads environment variables (.env)
2. Creates Express app
3. Sets up middleware (CORS, JSON parser)
4. Connects to MongoDB
5. Registers routes
6. Starts server on port 5001
```

### Routes: `backend/src/routes/`

Routes define URL endpoints and connect to controllers:

```javascript
// Example: backend/src/routes/auth.js
POST /api/auth/register → authController.register
POST /api/auth/login    → authController.login
GET  /api/auth/me       → authController.getMe (protected)
```

### Controllers: `backend/src/controllers/`

Controllers contain business logic:

```javascript
// Example: authController.login
1. Get email & password from request
2. Find user in database
3. Compare password (bcrypt)
4. Generate JWT token
5. Return token + user data
```

### Models: `backend/src/models/`

Models define database schemas:

```javascript
// Example: User model
- email (String, unique, required)
- password (String, hashed with bcrypt)
- role (admin/hr/manager/employee)
- Methods: matchPassword() - compares passwords
```

### Middleware: `backend/src/middleware/auth.js`

Protects routes that require authentication:

```javascript
1. Extract JWT token from request header
2. Verify token signature
3. Find user in database
4. Attach user to request object
5. Allow request to continue
```

---

## 🎨 Frontend Structure

### Entry Point: `frontend/index.html`

```html
<div id="root"></div>
<script type="module" src="/src/index.js"></script>
```

### Main App: `frontend/src/App.jsx`

```javascript
1. Sets up React Router
2. Wraps app in AuthProvider (context)
3. Defines routes:
   - /login → Login page
   - /dashboard → Dashboard (protected)
   - /employees → Employees (protected)
   - etc.
```

### Authentication Context: `frontend/src/context/AuthContext.js`

Manages user authentication state:

```javascript
State:
- user: Current logged-in user
- token: JWT token
- loading: Loading state

Functions:
- login(email, password): Authenticates user
- register(email, password, role): Creates new user
- logout(): Clears session
- fetchUser(): Gets current user from API
```

### Pages: `frontend/src/pages/`

Each page is a React component:

```javascript
// Example: Employees.js
1. useEffect: Fetch employees on mount
2. useState: Store employee list
3. Render: Display in Material-UI table
4. Handle: Add/Edit/Delete actions
```

### Components: `frontend/src/components/`

Reusable UI components:

- `Layout.js`: Sidebar navigation + header
- `PrivateRoute.js`: Protects routes (requires login)

---

## 🔐 Authentication Flow (Detailed)

### Registration Flow

```
1. User fills registration form
   ↓
2. Frontend: POST /api/auth/register
   {
     email: "admin@hr.com",
     password: "admin123",
     role: "admin"
   }
   ↓
3. Backend: authController.register()
   - Validates input
   - Checks if user exists
   - Hashes password (bcrypt)
   - Saves to MongoDB
   - Generates JWT token
   ↓
4. Response: { success: true, token: "...", user: {...} }
   ↓
5. Frontend: Stores token in localStorage
   - Sets axios default header: Authorization: Bearer <token>
   - Updates AuthContext state
   - Redirects to dashboard
```

### Login Flow

```
1. User enters email/password
   ↓
2. Frontend: POST /api/auth/login
   {
     email: "admin@hr.com",
     password: "admin123"
   }
   ↓
3. Backend: authController.login()
   - Finds user by email
   - Compares password (bcrypt.compare)
   - Generates JWT token
   ↓
4. Response: { success: true, token: "...", user: {...} }
   ↓
5. Frontend: Same as registration (store token, update state)
```

### Protected Route Flow

```
1. User navigates to /employees
   ↓
2. PrivateRoute checks: Is user logged in?
   - No → Redirect to /login
   - Yes → Render Employees page
   ↓
3. Employees page makes API call
   - GET /api/employees
   - Header: Authorization: Bearer <token>
   ↓
4. Backend: auth middleware
   - Extracts token from header
   - Verifies token
   - Finds user
   - Attaches to req.user
   ↓
5. Controller: employeeController.getEmployees()
   - Queries MongoDB
   - Returns employee list
   ↓
6. Frontend: Updates state, displays data
```

---

## 💾 Database Models

### User Model
```javascript
{
  email: "admin@hr.com",
  password: "$2a$10$hashed...",  // bcrypt hash
  role: "admin",
  employeeId: ObjectId("..."),   // Links to Employee
  isActive: true
}
```

### Employee Model
```javascript
{
  employeeId: "EMP001",
  firstName: "John",
  lastName: "Doe",
  email: "john@company.com",
  department: ObjectId("..."),   // References Department
  position: "Software Engineer",
  salary: 75000,
  status: "active"
}
```

### Department Model
```javascript
{
  name: "Engineering",
  description: "Software development team",
  manager: ObjectId("..."),     // References Employee
  location: "San Francisco"
}
```

### Leave Model
```javascript
{
  employee: ObjectId("..."),     // References Employee
  leaveType: "vacation",
  startDate: "2024-01-15",
  endDate: "2024-01-20",
  days: 5,
  status: "pending",
  approvedBy: ObjectId("...")    // References Employee
}
```

### Attendance Model
```javascript
{
  employee: ObjectId("..."),     // References Employee
  date: "2024-01-15",
  checkIn: "2024-01-15T09:00:00Z",
  checkOut: "2024-01-15T17:00:00Z",
  hoursWorked: 8,
  status: "present"
}
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register  - Create new user
POST   /api/auth/login     - Login user
GET    /api/auth/me        - Get current user (protected)
```

### Employees
```
GET    /api/employees      - List all employees (protected)
GET    /api/employees/:id  - Get single employee (protected)
POST   /api/employees      - Create employee (admin/hr only)
PUT    /api/employees/:id  - Update employee (admin/hr only)
DELETE /api/employees/:id  - Delete employee (admin only)
```

### Departments
```
GET    /api/departments    - List all departments (protected)
POST   /api/departments    - Create department (admin/hr only)
PUT    /api/departments/:id - Update department (admin/hr only)
DELETE /api/departments/:id - Delete department (admin only)
```

### Leave
```
GET    /api/leave          - List leave requests (protected)
POST   /api/leave          - Create leave request (protected)
PUT    /api/leave/:id/approve - Approve/reject leave (admin/hr/manager)
```

### Attendance
```
GET    /api/attendance     - List attendance records (protected)
POST   /api/attendance/checkin  - Check in (protected)
POST   /api/attendance/checkout - Check out (protected)
```

---

## 🛡️ Security Features

### 1. Password Hashing
```javascript
// Before saving to database
bcrypt.hash(password, 10) → "$2a$10$hashed..."

// When comparing
bcrypt.compare(enteredPassword, storedHash) → true/false
```

### 2. JWT Tokens
```javascript
// Token contains:
{
  id: "user_id",
  iat: timestamp,
  exp: expiration_time
}

// Signed with secret key
// Valid for 7 days
```

### 3. Protected Routes
```javascript
// Middleware checks:
1. Token exists in header?
2. Token is valid?
3. User exists and is active?
4. User has required role?
```

### 4. Role-Based Access
```javascript
Roles:
- admin: Full access
- hr: Employee & department management
- manager: Can approve leaves
- employee: View own data only
```

---

## 🔄 Data Flow Example: Adding an Employee

```
1. User clicks "Add Employee" button
   ↓
2. Opens dialog form (Material-UI)
   ↓
3. User fills form and submits
   ↓
4. Frontend: POST /api/employees
   {
     employeeId: "EMP002",
     firstName: "Jane",
     lastName: "Smith",
     email: "jane@company.com",
     position: "Designer"
   }
   Header: Authorization: Bearer <token>
   ↓
5. Backend middleware: Verifies token
   ↓
6. Backend: Checks user role (must be admin/hr)
   ↓
7. Backend: employeeController.createEmployee()
   - Validates data
   - Creates Employee document
   - Saves to MongoDB
   ↓
8. Response: { success: true, data: {...} }
   ↓
9. Frontend: Refreshes employee list
   - Calls GET /api/employees
   - Updates state
   - Re-renders table with new employee
```

---

## 🎯 Key Technologies Explained

### Express.js
- Web framework for Node.js
- Handles HTTP requests/responses
- Middleware system for authentication, CORS, etc.

### MongoDB + Mongoose
- MongoDB: NoSQL database (stores documents)
- Mongoose: ODM (Object Document Mapper)
- Provides schemas, validation, relationships

### React
- Component-based UI library
- State management with hooks (useState, useEffect)
- Context API for global state (authentication)

### Material-UI
- Pre-built React components
- Consistent design system
- Responsive layouts

### Vite
- Fast build tool
- Hot Module Replacement (instant updates)
- Optimized production builds

### JWT (JSON Web Tokens)
- Stateless authentication
- Token contains user info
- Signed with secret key
- No need to store sessions in database

---

## 📊 Complete Request Cycle

```
Browser
  ↓
React App (Frontend)
  ↓
Axios HTTP Request
  ↓
Vite Dev Server (Proxy)
  ↓
Express Server (Backend)
  ↓
Auth Middleware (if protected)
  ↓
Route Handler
  ↓
Controller
  ↓
Mongoose Query
  ↓
MongoDB Database
  ↓
Response back through chain
  ↓
React updates UI
```

---

## 🎓 Summary

**Backend (Node.js/Express):**
- Receives HTTP requests
- Validates authentication
- Queries MongoDB
- Returns JSON responses

**Frontend (React/Vite):**
- Renders UI components
- Makes API calls
- Manages user state
- Updates UI based on responses

**Database (MongoDB):**
- Stores all data (users, employees, etc.)
- Relationships via ObjectIds
- Fast queries with indexes

**Authentication:**
- JWT tokens for stateless auth
- Password hashing with bcrypt
- Role-based access control

Everything works together to create a full-stack HR management system! 🚀

