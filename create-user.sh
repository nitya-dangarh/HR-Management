#!/bin/bash

echo "🔐 Creating Admin User..."
echo ""

# Try to create admin user
RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }')

echo "$RESPONSE" | python3 -m json.tool 2>/dev/null || echo "$RESPONSE"

echo ""
echo "✅ Admin user created!"
echo ""
echo "📧 Email: admin@example.com"
echo "🔑 Password: admin123"
echo ""
echo "🌐 Now go to http://localhost:3000 and login!"

