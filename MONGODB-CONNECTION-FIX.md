# 🔧 MongoDB Connection Issues - Solutions

## Current Problem
Your MongoDB Atlas connection is timing out. This prevents updating the admin email in the database.

---

## ✅ Quick Solution (When Connection Works)

Your **.env file is already configured correctly** with:
```
ADMIN_EMAIL=derejeayele292@gmail.com
ADMIN_PASSWORD=admin123
```

---

## 🔥 Fix MongoDB Connection

### Option 1: Use Mobile Hotspot (Fastest)
1. Turn on your phone's mobile hotspot
2. Connect your computer to the hotspot
3. Run the script again:
   ```bash
   node update-admin-email.js
   ```

### Option 2: Whitelist Your IP in MongoDB Atlas
1. Go to https://cloud.mongodb.com/
2. Login to your account
3. Select your cluster
4. Click "Network Access" in the left sidebar
5. Click "Add IP Address"
6. Click "Add Current IP Address"
7. Click "Confirm"
8. Wait 2-3 minutes for the change to apply
9. Run the script again

### Option 3: Allow Access from Anywhere (Development Only)
1. Go to https://cloud.mongodb.com/
2. Network Access → Add IP Address
3. Enter: `0.0.0.0/0`
4. Add comment: "Development - Allow all"
5. Click "Confirm"
6. **⚠️ WARNING:** Remove this before production deployment!

---

## 🎯 Current Admin Login Credentials

Based on your .env file, the login should be:

**Email:** derejeayele292@gmail.com  
**Password:** admin123  
**URL:** http://localhost:3000/admin/login

---

## 🔍 Verify Admin User in Database

Once MongoDB connection works, run this to check:

```bash
node check-admin-user.js
```

Or manually check in MongoDB Atlas:
1. Go to https://cloud.mongodb.com/
2. Click "Browse Collections"
3. Select database: `portfolio`
4. Select collection: `users`
5. Look for the admin user
6. If email is wrong, click Edit and update to: `derejeayele292@gmail.com`

---

## 📝 Manual Database Update (If Needed)

If you can access MongoDB Atlas web interface:

1. Go to your cluster → Browse Collections
2. Database: `portfolio`
3. Collection: `users`
4. Find the admin user document
5. Click the pencil icon to edit
6. Update these fields:
   ```json
   {
     "email": "derejeayele292@gmail.com",
     "name": "Dereje Ayele",
     "role": "admin"
   }
   ```
7. Click "Update"

**Note:** Don't change the password field (it's hashed). Use the current password: `admin123`

---

## 🧪 Test Login After Update

1. Go to: http://localhost:3000/admin/login
2. Enter:
   - Email: `derejeayele292@gmail.com`
   - Password: `admin123`
3. Click "Sign In"
4. Should redirect to dashboard

---

## ⚠️ If Login Still Fails

The user might not exist in database yet. Create it manually:

### Using MongoDB Atlas Web Interface:
1. Go to Browse Collections
2. Database: `portfolio`
3. Collection: `users`
4. Click "Insert Document"
5. Paste this (replace the password hash if needed):
```json
{
  "name": "Dereje Ayele",
  "email": "derejeayele292@gmail.com",
  "password": "$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lRps.9cGLcZEiGDMVr5yUP1KUOYTa",
  "role": "admin",
  "createdAt": {"$date": "2026-07-16T00:00:00.000Z"}
}
```
6. Click "Insert"

The password hash above is for: `admin123`

---

## 🚀 Alternative: Create Admin via API

If MongoDB connection works from the app but not from scripts:

1. Make sure your dev server is running: `npm run dev`
2. The app should auto-create admin on first run
3. Try logging in with:
   - Email: `derejeayele292@gmail.com`
   - Password: `admin123`

---

## 📊 Summary

**Current Setup:**
- ✅ .env configured with correct email
- ✅ Password: admin123
- ⚠️ Need to update database when connection works

**Next Steps:**
1. Fix MongoDB connection (use mobile hotspot or whitelist IP)
2. Run: `node update-admin-email.js`
3. Login at: http://localhost:3000/admin/login
4. Email: derejeayele292@gmail.com
5. Password: admin123

---

**Last Updated:** July 16, 2026  
**Status:** Waiting for MongoDB connection fix
