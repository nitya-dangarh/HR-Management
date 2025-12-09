# 🔐 Login Instructions

## ✅ Everything is Ready!

Both servers are running:
- ✅ Backend: http://localhost:5000
- ✅ Frontend: http://localhost:3000

## 📝 Login Credentials

**Email:** `admin@example.com`  
**Password:** `admin123`

## 🚀 Steps to Login

1. **Open your browser** and go to: **http://localhost:3000**

2. **You'll see the login page** - Enter:
   - Email: `admin@example.com`
   - Password: `admin123`

3. **Click "Sign In"**

4. **You'll be redirected to the Dashboard!** 🎉

## 🔄 If User Doesn't Exist

If you get an error saying user doesn't exist, run this command:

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

## 🛠️ Troubleshooting

### Can't connect to backend?
- Check if backend is running: `lsof -ti:5000`
- Check backend logs: `tail -f /tmp/backend.log`

### Can't connect to frontend?
- Check if frontend is running: `lsof -ti:3000`
- Restart frontend: `cd frontend && npm run dev`

### MongoDB connection error?
- Make sure MongoDB is running: `pgrep mongod`
- Start MongoDB: `brew services start mongodb-community`

## 📱 Quick Access

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

