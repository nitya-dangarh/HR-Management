#!/bin/bash

# HR Management System - Quick Start Script

echo "🚀 Starting HR Management System..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running (optional check)
if ! pgrep -x "mongod" > /dev/null && [ "$1" != "--skip-mongo-check" ]; then
    echo "⚠️  Warning: MongoDB doesn't appear to be running."
    echo "   Make sure MongoDB is running or use MongoDB Atlas."
    echo "   Continuing anyway..."
    echo ""
fi

# Start backend
echo "📦 Starting Backend Server..."
cd backend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📥 Installing backend dependencies..."
    npm install
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hr-management
JWT_SECRET=your-secret-key-change-this-in-production-$(date +%s)
JWT_EXPIRE=7d
NODE_ENV=development
EOF
    echo "✅ Created .env file. Please update MONGODB_URI if needed."
fi

# Start backend in background
npm start &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID)"
echo ""

# Wait a bit for backend to start
sleep 3

# Start frontend
echo "🎨 Starting Frontend Server..."
cd ../frontend

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📥 Installing frontend dependencies..."
    npm install
fi

# Start frontend with Vite
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend started with Vite (PID: $FRONTEND_PID)"
echo ""

echo "🎉 HR Management System is running!"
echo ""
echo "📍 Backend API: http://localhost:5000"
echo "📍 Frontend App: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait

