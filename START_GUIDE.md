# 🚀 How to Start and Login

## Step 1: Start MongoDB

Make sure MongoDB is running:

```bash
# macOS with Homebrew
brew services start mongodb-community

# Or check if it's already running
pgrep mongod
```

## Step 2: Start Backend

```bash
cd backend
npm install  # if not already done
npm start
```

You should see:
```
Connected to MongoDB
Server is running on port 5000
```

## Step 3: Start Frontend (in a new terminal)

```bash
cd frontend
npm install  # if not already done
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

## Step 4: Create Admin User

In a new terminal, run:

```bash
./create-user.sh
```

Or manually:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

## Step 5: Login

1. Open browser: http://localhost:3000
2. Use these credentials:
   - **Email**: `admin@example.com`
   - **Password**: `admin123`

## Troubleshooting

### Backend not starting?
- Check if MongoDB is running
- Check if port 5000 is available: `lsof -ti:5000`
- Check backend logs for errors

### Can't create user?
- Make sure backend is running on port 5000
- Check MongoDB connection
- Try: `curl http://localhost:5000/api/health`

### Frontend not loading?
- Make sure frontend is running: `lsof -ti:3000`
- Check browser console for errors
- Try clearing browser cache

## Quick Start (All at once)

```bash
# Terminal 1 - Backend
cd backend && npm start

# Terminal 2 - Frontend  
cd frontend && npm run dev

# Terminal 3 - Create user
./create-user.sh
```

Then open http://localhost:3000 and login!

