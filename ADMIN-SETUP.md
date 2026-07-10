# 🔐 Admin Panel Setup Guide

Your portfolio has a powerful admin panel! Follow these steps to set it up.

## 🚀 Quick Setup (5 Minutes)

### Step 1: Set Up MongoDB (FREE)

1. **Go to MongoDB Atlas**: https://www.mongodb.com/cloud/atlas/register
2. **Create Account** (FREE - no credit card needed)
3. **Create Cluster**:
   - Choose **FREE** tier (M0)
   - Select closest region
   - Click **Create**
4. **Get Connection String**:
   - Click **Connect**
   - Choose **Drivers**
   - Copy connection string
   - Replace `<password>` with your database password
5. **Add to `.env` file**:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   ```

### Step 2: Generate NextAuth Secret

Run this command in terminal:
```bash
openssl rand -base64 32
```

Add to `.env` file:
```env
NEXTAUTH_SECRET=paste-generated-secret-here
```

### Step 3: Create Admin Account

Run:
```bash
node scripts/create-admin.js
```

You'll see:
```
✅ Admin user created successfully

📧 Admin Credentials:
Email: admin@derejeayele.com
Password: admin123
```

### Step 4: Login

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Go to: **http://localhost:3000/admin/login**

3. Login with:
   - **Email**: `admin@derejeayele.com`
   - **Password**: `admin123`

4. **Change password** after first login!

---

## 📊 Admin Panel Features

### Dashboard Overview
- 👁️ **Total Visitors** - Track site traffic
- 📧 **Messages** - Contact form submissions
- 📁 **Projects** - Portfolio items count
- 📝 **Blog Posts** - Published articles
- ⭐ **GitHub Stats** - Repository stars

### Management Sections

#### 1. 📁 Manage Projects
- Add new projects with images
- Edit existing projects
- Delete projects
- Upload multiple project screenshots

#### 2. 📝 Manage Blog
- Create new blog posts
- Edit/delete posts
- Publish/unpublish
- Add categories and tags

#### 3. 📧 View Messages
- See all contact form submissions
- Read visitor inquiries
- Mark as read/unread
- Export messages

#### 4. 💻 Manage Skills
- Add/remove technical skills
- Update proficiency levels (%)
- Organize by categories
- Add years of experience

#### 5. 🏆 Manage Certificates
- Upload certification PDFs
- Add certificate details
- Update expiration dates
- Display on portfolio

#### 6. 📈 Analytics
- Visitor traffic charts
- Page views statistics
- Geographic data
- User behavior insights

---

## 🔒 Security Best Practices

### Change Default Password
After first login, change your password:
1. Go to Admin Dashboard
2. Click Settings
3. Change Password
4. Use strong password (12+ characters)

### Environment Variables
Never commit `.env` file to Git:
```bash
# Already in .gitignore
.env
.env.local
```

### Production Deployment
Update `.env` for production:
```env
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=new-strong-secret-for-production
```

---

## 🐛 Troubleshooting

### "MONGODB_URI not found"
**Solution**: Check your `.env` file has MongoDB connection string

### "Invalid credentials" on login
**Solution**: 
1. Run `node scripts/create-admin.js` again
2. Use default credentials: `admin@derejeayele.com` / `admin123`

### Admin page shows "Loading..."
**Solution**: 
1. Make sure MongoDB is connected
2. Check browser console for errors
3. Restart development server

### Cannot create admin user
**Solution**:
1. Check MongoDB connection string is correct
2. Ensure password in connection string is URL-encoded
3. Try running script again

---

## 📝 Example .env File

```env
# MongoDB
MONGODB_URI=mongodb+srv://derejeayele:yourpassword@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-32-character-secret-here

# Admin Credentials
ADMIN_EMAIL=admin@derejeayele.com
ADMIN_PASSWORD=admin123

# Optional: Email Configuration
RESEND_API_KEY=re_your_api_key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# Optional: GitHub
GITHUB_TOKEN=ghp_your_token
GITHUB_USERNAME=tolaa-123
```

---

## 🎯 Next Steps

After setup:

1. ✅ Login to admin panel
2. ✅ Change default password
3. ✅ Add/edit projects
4. ✅ Create blog posts
5. ✅ Check analytics
6. ✅ Customize your portfolio

---

## 📚 Additional Resources

- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com/
- **NextAuth.js Docs**: https://next-auth.js.org/
- **Your Portfolio GitHub**: https://github.com/tolaa-123/portfolio

---

## ✨ Your Admin Panel Is Ready!

Everything is set up and working. Just follow the steps above to activate it!

**Need Help?** Check the troubleshooting section or review the setup steps.

---

**Built with ❤️ for Dereje Ayele's Portfolio**
