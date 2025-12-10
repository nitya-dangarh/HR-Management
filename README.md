# HR Management System

A comprehensive Human Resources Management System with modern UI/UX, built with React and Node.js.

## 🚀 Features

- **Employee Management**: Full CRUD operations with search and filtering
- **Department Management**: Organize employees by departments with visual cards
- **Leave Management**: Request, approve/reject, and track leave requests
- **Attendance Tracking**: Check-in/out system with daily status tracking
- **Workflow Designer**: Visual workflow builder with drag-and-drop interface
- **User Authentication**: Secure login with role-based access control (Admin, HR, Manager, Employee)
- **Modern UI/UX**: Beautiful Material-UI design with animations and responsive layout

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT authentication
- bcrypt password hashing

### Frontend
- React 18 with Vite
- Material-UI (MUI)
- React Flow (Workflow Designer)
- Zustand (State Management)
- React Router
- Axios

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/nitya-dangarh/HR-Management.git
cd HR-Management
```

### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3. Configure Environment

Create `backend/.env`:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/hr-management
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

For MongoDB Atlas, update `MONGODB_URI`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hr-management?retryWrites=true&w=majority
```

### 4. Seed Sample Data (Optional)
```bash
cd backend
npm run seed
```

This creates:
- 5 Departments
- 9 Employees
- 10 Users
- 4 Leave Requests
- 198 Attendance Records

**Default Password:** `password123` for all users

### 5. Start Application

**Option 1: Use Start Script**
```bash
chmod +x start.sh
./start.sh
```

**Option 2: Manual Start**

Terminal 1 - Backend:
```bash
cd backend
npm start
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### 6. Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Health Check**: http://localhost:5001/api/health

## 🔑 Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@company.com | password123 |
| HR | sarah.johnson@company.com | password123 |
| Manager | david.williams@company.com | password123 |
| Employee | emily.rodriguez@company.com | password123 |

## 📱 Application Pages

- **Dashboard**: Overview with statistics cards
- **Employees**: Employee management with search, add, edit, delete
- **Departments**: Department management with card layout
- **Leave**: Leave request management with approval workflow
- **Attendance**: Attendance tracking with check-in/out
- **Workflow Designer**: Visual workflow builder with drag-and-drop

## 🎨 UI/UX Features

- ✅ Modern Material-UI design
- ✅ Smooth animations and transitions
- ✅ Loading states and skeletons
- ✅ Empty states with helpful messages
- ✅ Search and filtering
- ✅ Responsive design
- ✅ Beautiful gradient cards
- ✅ Color-coded status indicators
- ✅ Interactive hover effects
- ✅ Snackbar notifications

## 🔧 Available Scripts

### Backend
- `npm start` - Start server
- `npm run dev` - Start with nodemon (auto-reload)
- `npm run seed` - Populate database with sample data
- `npm run test-connection` - Test MongoDB connection

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌐 Deployment

### Backend Deployment (Render)

1. Push code to GitHub
2. Go to [Render.com](https://render.com)
3. Create new Web Service
4. Connect GitHub repository
5. Set root directory: `backend`
6. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRE=7d`
   - `NODE_ENV=production`

### Frontend Deployment

Update `frontend/src/config/api.js` with your backend URL:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://your-backend.onrender.com';
```

## 📊 Database Collections

- `users` - User accounts
- `employees` - Employee records
- `departments` - Department information
- `leaves` - Leave requests
- `attendances` - Attendance records

## 🔒 Role-Based Access

- **Admin**: Full access to all features
- **HR**: Manage employees, departments, approve leaves
- **Manager**: Approve leaves, view team data
- **Employee**: View own data, request leaves, check attendance

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (local) or cluster is active (Atlas)
- Check IP whitelist in MongoDB Atlas Network Access
- Verify connection string in `.env` file

### Port Already in Use
- Change `PORT` in `backend/.env`
- Frontend auto-selects next available port

### Missing Dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Departments
- `GET /api/departments` - Get all departments
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department

### Leave
- `GET /api/leave` - Get all leave requests
- `POST /api/leave` - Create leave request
- `PUT /api/leave/:id` - Update leave request
- `PUT /api/leave/:id/approve` - Approve/reject leave

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance/checkin` - Check in
- `POST /api/attendance/checkout` - Check out

## 🏗️ Project Structure

```
HR-Management/
├── backend/
│   ├── src/
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth middleware
│   │   └── config/          # Database config
│   ├── seed.js             # Database seeder
│   ├── server.js           # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   └── workflow/   # Workflow designer
│   │   ├── pages/          # Page components
│   │   ├── store/          # Zustand stores
│   │   ├── context/        # React context
│   │   ├── config/         # Configuration
│   │   └── utils/          # Utilities
│   └── package.json
├── start.sh                # Quick start script
└── README.md
```

## 📄 License

MIT License
