#!/bin/bash

echo "🚀 HR Management System - Setup & Login Helper"
echo "=============================================="
echo ""

# Check backend
echo "1️⃣  Checking Backend..."
if curl -s http://localhost:5000/api/health > /dev/null; then
    echo "   ✅ Backend is running on port 5000"
else
    echo "   ❌ Backend is not running!"
    echo "   Please start it: cd backend && npm start"
    exit 1
fi

# Check frontend
echo ""
echo "2️⃣  Checking Frontend..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "   ✅ Frontend is running on port 3000"
else
    echo "   ❌ Frontend is not running!"
    echo "   Please start it: cd frontend && npm run dev"
    exit 1
fi

# Try to login first
echo ""
echo "3️⃣  Testing Login..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}')

if echo "$LOGIN_RESPONSE" | grep -q "token"; then
    echo "   ✅ User exists and can login!"
    echo ""
    echo "🎉 Ready to Login!"
    echo ""
    echo "📧 Email: admin@example.com"
    echo "🔑 Password: admin123"
    echo "🌐 URL: http://localhost:3000"
    exit 0
fi

# If login fails, create user
echo "   ⚠️  User doesn't exist. Creating admin user..."
echo ""

REGISTER_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }')

if echo "$REGISTER_RESPONSE" | grep -q "token\|success"; then
    echo "   ✅ Admin user created successfully!"
    echo ""
    echo "🎉 Ready to Login!"
    echo ""
    echo "📧 Email: admin@example.com"
    echo "🔑 Password: admin123"
    echo "🌐 URL: http://localhost:3000"
    echo ""
    echo "👉 Open http://localhost:3000 in your browser and login!"
else
    echo "   ❌ Failed to create user. Response:"
    echo "$REGISTER_RESPONSE" | head -5
    echo ""
    echo "Please check:"
    echo "  - MongoDB is running"
    echo "  - Backend is connected to MongoDB"
    echo "  - Backend logs for errors"
fi

