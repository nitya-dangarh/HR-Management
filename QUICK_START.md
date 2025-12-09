# 🚀 Quick Start Guide

## Option 1: Use the Start Script (Easiest!)

```bash
./start.sh
```

This will:
- ✅ Check for Node.js
- ✅ Install dependencies if needed
- ✅ Create .env file if missing
- ✅ Start both backend and frontend servers

## Option 2: Manual Start

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

## First Time Setup

1. **MongoDB**: Make sure MongoDB is running
   - Local: `brew services start mongodb-community` (macOS)
   - Or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (cloud)

2. **Backend Environment**: 
   - The `.env` file will be auto-created by the start script
   - Or manually create `backend/.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/hr-management
   JWT_SECRET=your-secret-key-here
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

3. **Create Admin User**:
   ```bash
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "email": "admin@example.com",
       "password": "admin123",
       "role": "admin"
     }'
   ```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Default Login

After creating the admin user:
- Email: `admin@example.com`
- Password: `admin123`

## Features Ready to Use

✅ **Dashboard** - Overview with statistics
✅ **Employee Management** - Add, view, edit employees
✅ **Department Management** - Organize by departments
✅ **Leave Management** - Request and approve leaves
✅ **Attendance Tracking** - Check in/out system
✅ **Role-Based Access** - Admin, HR, Manager, Employee roles

## Need Help?

Check `SETUP.md` for detailed setup instructions and API documentation.

