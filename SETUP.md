# Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hr-management
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

Start MongoDB (if running locally):
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or use MongoDB Atlas cloud database
```

Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend API will be available at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

### 3. Create First Admin User

You can create an admin user by making a POST request to the register endpoint:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

Or use Postman/Insomnia to make the request.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Employees
- `GET /api/employees` - Get all employees (Protected)
- `GET /api/employees/:id` - Get single employee (Protected)
- `POST /api/employees` - Create employee (Admin/HR only)
- `PUT /api/employees/:id` - Update employee (Admin/HR only)
- `DELETE /api/employees/:id` - Delete employee (Admin only)

### Departments
- `GET /api/departments` - Get all departments (Protected)
- `GET /api/departments/:id` - Get single department (Protected)
- `POST /api/departments` - Create department (Admin/HR only)
- `PUT /api/departments/:id` - Update department (Admin/HR only)
- `DELETE /api/departments/:id` - Delete department (Admin only)

### Leave
- `GET /api/leave` - Get all leave requests (Protected)
- `GET /api/leave/:id` - Get single leave request (Protected)
- `POST /api/leave` - Create leave request (Protected)
- `PUT /api/leave/:id` - Update leave request (Protected)
- `PUT /api/leave/:id/approve` - Approve/Reject leave (Admin/HR/Manager only)

### Attendance
- `GET /api/attendance` - Get attendance records (Protected)
- `GET /api/attendance/:id` - Get single attendance record (Protected)
- `POST /api/attendance/checkin` - Check in (Protected)
- `POST /api/attendance/checkout` - Check out (Protected)
- `POST /api/attendance` - Create attendance record (Admin/HR only)
- `PUT /api/attendance/:id` - Update attendance record (Admin/HR only)

## User Roles

- **admin**: Full access to all features
- **hr**: Access to employee, department, and leave management
- **manager**: Can approve leave requests for their team
- **employee**: Can view own data, request leave, and check in/out

## Features

✅ User Authentication & Authorization
✅ Employee Management
✅ Department Management
✅ Leave Request System
✅ Attendance Tracking
✅ Role-based Access Control
✅ Modern React UI with Material-UI
✅ RESTful API with Express.js
✅ MongoDB Database

## Next Steps

1. Set up MongoDB (local or Atlas)
2. Install dependencies for both backend and frontend
3. Configure environment variables
4. Start both servers
5. Create an admin user
6. Start using the system!

