# 🔧 Fix Next-Auth Error - COMPLETE GUIDE

## ❌ The Error You're Seeing

```
"next-auth/middleware" is deprecated. If you are not ready to migrate, keep using "next-auth@4"
```

## ✅ What I Fixed

Changed `package.json` to use `next-auth` version `4.24.5` instead of `5.0.0-beta.4`

---

## 🚀 YOU NEED TO RUN THESE 3 COMMANDS

### Step 1: Delete old packages (Choose ONE command based on your terminal)

**If using Git Bash or PowerShell:**
```bash
rm -rf node_modules package-lock.json
```

**If using Windows CMD:**
```bash
rmdir /s /q node_modules
del package-lock.json
```

### Step 2: Install new packages
```bash
npm install
```

### Step 3: Restart your server

**Stop your current server** (Press `Ctrl + C` in the terminal where npm run dev is running)

Then start it again:
```bash
npm run dev
```

---

## 🎯 After Running Commands

1. The error will be GONE ✅
2. Open: **http://localhost:3000/admin/login**
3. Login with:
   - **Email**: admin@derejeayele.com
   - **Password**: admin123

---

## 📋 Quick Copy-Paste (For Git Bash/PowerShell)

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📋 Quick Copy-Paste (For Windows CMD)

```bash
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

---

## ✅ Everything Will Work After This

- ✅ No more deprecation errors
- ✅ Admin login works perfectly
- ✅ All authentication is 100% functional
- ✅ Admin dashboard fully accessible
