# Portfolio Website - Installation Guide

Complete step-by-step guide to get your portfolio website up and running.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher): https://nodejs.org/
- **npm** or **yarn**: Comes with Node.js
- **Git**: https://git-scm.com/

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages (~3-5 minutes depending on your internet speed).

## Step 2: Setup MongoDB

### Option A: MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (choose the free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your database password
7. Save this for the next step

### Option B: Local MongoDB

1. Install MongoDB locally: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/portfolio`

## Step 3: Create Environment File

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Open `.env` and fill in your values:

```env
# REQUIRED - MongoDB Connection
MONGODB_URI=your-mongodb-connection-string-here

# REQUIRED - NextAuth Secret (generate one)
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000

# REQUIRED - Admin Login
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=YourSecurePassword123

# OPTIONAL - Email (for contact form)
RESEND_API_KEY=your-resend-key-here

# OPTIONAL - GitHub Stats
GITHUB_TOKEN=your-github-token-here
GITHUB_USERNAME=tolaa-123

# OPTIONAL - AI Assistant
OPENAI_API_KEY=your-openai-key-here

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Generate NextAuth Secret

Run this command in your terminal:
```bash
openssl rand -base64 32
```

Copy the output and paste it as `NEXTAUTH_SECRET` in your `.env` file.

## Step 4: Create Admin User

Run the admin creation script:

```bash
npm run create-admin
```

This will create an admin user with the credentials from your `.env` file.

**Important**: Save these credentials! You'll need them to login to `/admin/login`

## Step 5: Seed Initial Data (Optional but Recommended)

Populate your database with sample projects, skills, and certificates:

```bash
npm run seed
```

This creates:
- 3 sample projects (Med-Connect, FurnitureERP, Telegram Bot)
- All skills listed in the requirements
- Sample certificate

## Step 6: Start Development Server

```bash
npm run dev
```

Your portfolio will be running at: http://localhost:3000

## Step 7: Verify Everything Works

Open your browser and check:

1. **Homepage**: http://localhost:3000
   - Should show Hero, About, Skills, etc.

2. **Blog**: http://localhost:3000/blog
   - Should show "No blog posts yet" (or create one in admin)

3. **Admin Login**: http://localhost:3000/admin/login
   - Login with your admin credentials

4. **Admin Dashboard**: http://localhost:3000/admin/dashboard
   - Should show statistics and management options

## Step 8: Customize Your Content

### Update Personal Information

1. **Hero Section**: Edit `components/Hero.tsx`
   - Change name, roles, description
   - Update social links

2. **About Section**: Edit `components/About.tsx`
   - Update education details
   - Modify timeline
   - Change professional summary

3. **Experience**: Edit `components/Experience.tsx`
   - Update internship details

4. **Projects**: Edit `components/Projects.tsx`
   - Modify project details
   - Or manage via admin dashboard

5. **Contact**: Edit `components/Contact.tsx`
   - Update email address
   - Change location

6. **Footer**: Edit `components/Footer.tsx`
   - Update social links

### Add Your CV

Replace `public/cv.pdf` with your actual CV file.

## Optional: Setup Email (Contact Form)

### Using Resend (Recommended)

1. Sign up at https://resend.com
2. Get your API key
3. Add to `.env`:
```env
RESEND_API_KEY=re_your_key_here
```

### Using Gmail

1. Enable 2-factor authentication on your Google account
2. Generate an app-specific password: https://myaccount.google.com/apppasswords
3. Add to `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password-here
```

## Optional: Setup GitHub Integration

1. Go to https://github.com/settings/tokens
2. Generate a new personal access token (classic)
3. Select scopes: `public_repo`, `read:user`
4. Add to `.env`:
```env
GITHUB_TOKEN=ghp_your_token_here
GITHUB_USERNAME=your-github-username
```

## Optional: Setup AI Assistant

1. Get API key from https://platform.openai.com/api-keys
2. Add to `.env`:
```env
OPENAI_API_KEY=sk-your-key-here
```

Note: If no API key is provided, the assistant will use fallback responses.

## Build for Production

Test the production build:

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "Import Project"
4. Select your repository
5. Add environment variables from your `.env` file
6. Click "Deploy"

### Deploy to Other Platforms

You can also deploy to:
- **Netlify**: https://www.netlify.com/
- **Railway**: https://railway.app/
- **Render**: https://render.com/

Make sure to:
1. Set all environment variables
2. Set build command: `npm run build`
3. Set start command: `npm start`

## Troubleshooting

### "Cannot connect to MongoDB"
- Check your connection string in `.env`
- Verify network access in MongoDB Atlas (whitelist your IP)
- Ensure MongoDB service is running (if local)

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors
```bash
rm -rf .next
npm run build
```

### Port 3000 already in use
```bash
# Use a different port
PORT=3001 npm run dev
```

### Email not sending
- Verify your API keys
- Check spam folder
- Try the other email provider (Resend/Nodemailer)

## Need Help?

If you encounter issues:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Make sure MongoDB is running and accessible
4. Check the README.md for additional information

## Next Steps

1. Create blog posts via admin dashboard
2. Add more projects
3. Customize colors in `tailwind.config.ts`
4. Add your own images
5. Update meta tags for SEO
6. Connect your custom domain

---

Congratulations! Your portfolio is now running! 🎉
