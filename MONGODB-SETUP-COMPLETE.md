# 🎯 MongoDB Atlas Setup - Complete Guide

## ✅ Current Status
Your MongoDB connection string has been updated with the new password.

---

## 📋 Step-by-Step Instructions

### Step 1: Create Database User in MongoDB Atlas

1. **Go to MongoDB Atlas Dashboard**
   - Open: https://cloud.mongodb.com
   - Login with your account

2. **Navigate to Database Access**
   - Click on your project name
   - In the left sidebar, find **"Security"** section
   - Click **"Database Access"**

3. **Add New Database User**
   - Click the **"+ ADD NEW DATABASE USER"** button (green button)

4. **Fill in User Details**
   ```
   Authentication Method: Password
   Username: admin
   Password: esKCtKg9wTwP0acs
   ```

5. **⚠️ IMPORTANT: Select Built-in Role**
   This is where the error occurs if you skip it!
   
   - Find the **"Database User Privileges"** section
   - Click on **"Built-in Role"** dropdown
   - Select: **"Atlas admin"** (recommended)
   
   OR
   
   - Select: **"Read and write to any database"**

6. **Additional Settings**
   - **Restrict Access to Specific Clusters**: Leave DISABLED (unchecked)
   - **Temporary User**: Leave DISABLED (unchecked)

7. **Create User**
   - Click **"Add User"** button at the bottom

### Step 2: Configure Network Access (If Needed)

1. **Go to Network Access**
   - In the left sidebar (under Security)
   - Click **"Network Access"**

2. **Add IP Address**
   - Click **"+ ADD IP ADDRESS"**
   - Click **"ALLOW ACCESS FROM ANYWHERE"**
   - Confirm by clicking **"Confirm"**
   
   This adds `0.0.0.0/0` which allows connections from any IP.

### Step 3: Verify Connection

Your `.env` file has been updated with:
```
MONGODB_URI=mongodb+srv://admin:esKCtKg9wTwP0acs@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority
```

To test the connection, run:
```bash
node test-mongo-connection.js
```

### Step 4: Create Admin Account

Once MongoDB connection is successful, create the admin account:
```bash
node scripts/create-admin.js
```

This will create/update the admin user with:
- **Email**: admin@derejeayele.com
- **Password**: admin123

---

## 🔑 Admin Login Credentials

After successful setup, you can login to the admin panel at:
- **URL**: http://localhost:3000/admin/login
- **Email**: admin@derejeayele.com
- **Password**: admin123

---

## 🎨 Admin Panel Features

Once logged in, you can:
- ✅ View website statistics
- ✅ Manage projects
- ✅ Create blog posts
- ✅ View contact messages
- ✅ Manage skills
- ✅ Manage certifications
- ✅ View visitor analytics

---

## 🐛 Troubleshooting

### Error: "You must choose at least one role or privilege"
- **Solution**: In Step 5 above, make sure you select a **Built-in Role** from the dropdown. Don't leave it blank!

### Error: "bad auth" or Authentication Failed
- **Solution**: Double-check username and password are exactly correct
- Make sure you copied the password without extra spaces
- Try resetting the password in MongoDB Atlas

### Error: "IP not in whitelist"
- **Solution**: Follow Step 2 above to add your IP address or allow all IPs

### Connection timeout
- **Solution**: Check your internet connection
- Verify the cluster is running in MongoDB Atlas

---

## 📝 Notes

- The database name is `portfolio` (specified in the connection string)
- All collections (projects, skills, blog posts, etc.) will be created automatically
- You can edit the admin password by running the create-admin script again with a new password in `.env`

---

## 🚀 Next Steps

1. Complete Steps 1-4 above
2. Test the admin login
3. Start managing your portfolio content!

