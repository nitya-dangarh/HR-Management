# 🚀 Complete Setup Guide - How to Start and Login

## ⚠️ Important: MongoDB Must Be Running First!

The backend needs MongoDB to store user data. Make sure MongoDB is running before starting the backend.

## Step-by-Step Setup

### 1. Start MongoDB

**Option A: Local MongoDB (macOS)**
```bash
brew services start mongodb-community
```

**Option B: Check if already running**
```bash
pgrep mongod
# If it returns a number, MongoDB is running
```

**Option C: Use MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Update `backend/.env` with your MongoDB Atlas URI

### 2. Start Backend Server

```bash
cd backend
npm install  # Only needed first time
npm start
```

**You should see:**
```
Connected to MongoDB
Server is running on port 5000
```

**If you see MongoDB connection error:**
- Make sure MongoDB is running (Step 1)
- Check your `backend/.env` file has correct `MONGODB_URI`

### 3. Start Frontend (New Terminal)

```bash
cd frontend
npm install  # Only needed first time
npm run dev
```

**You should see:**
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

### 4. Create Admin User

**Run the setup script:**
```bash
./setup-and-login.sh
```

**Or manually create user:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### 5. Login!

1. Open browser: **http://localhost:3000**
2. Enter credentials:
   - **Email:** `admin@example.com`
   - **Password:** `admin123`
3. Click "Sign In"

## 🎯 Quick Commands

```bash
# Terminal 1 - MongoDB (if using local)
brew services start mongodb-community

# Terminal 2 - Backend
cd backend && npm start

# Terminal 3 - Frontend
cd frontend && npm run dev

# Terminal 4 - Create user
./setup-and-login.sh
```

## ✅ Verify Everything is Running

```bash
# Check MongoDB
pgrep mongod

# Check Backend
curl http://localhost:5000/api/health

# Check Frontend
curl http://localhost:3000
```

## 🐛 Troubleshooting

### "MongoDB connection error"
- Start MongoDB: `brew services start mongodb-community`
- Or use MongoDB Atlas cloud database

### "Port 5000 already in use"
```bash
lsof -ti:5000 | xargs kill -9
```

### "Port 3000 already in use"
```bash
lsof -ti:3000 | xargs kill -9
```

### "User already exists" error
- User is already created! Just login with:
  - Email: `admin@example.com`
  - Password: `admin123`

## 📝 Default Login Credentials

- **Email:** `admin@example.com`
- **Password:** `admin123`
- **Role:** `admin` (full access)

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

