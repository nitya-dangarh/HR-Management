# ✅ Fixed Login Credentials

## 🔐 Use These Credentials to Login

The `admin@example.com` user may have been created with a different password. Use one of these working accounts:

### Option 1: New Admin Account (Recommended)
- **Email:** `admin@hr.com`
- **Password:** `admin123`
- **Role:** Admin

### Option 2: Test Account
- **Email:** `test@example.com`
- **Password:** `test123`
- **Role:** Admin

## 🚀 Login Steps

1. Go to: **http://localhost:3000**
2. Enter one of the credentials above
3. Click "Sign In"

## 🔄 Create Your Own Admin User

If you want to create a new admin user with your own email:

```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "your-email@example.com",
    "password": "your-password",
    "role": "admin"
  }'
```

Then login with those credentials!

## ✅ Verified Working Accounts

- ✅ `admin@hr.com` / `admin123` - **USE THIS ONE!**
- ✅ `test@example.com` / `test123`

---

**👉 Go to http://localhost:3000 and login with `admin@hr.com` / `admin123`**

