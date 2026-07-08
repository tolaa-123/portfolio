# Quick Start Guide

Get your portfolio running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier)

## 1. Install Dependencies

```bash
npm install
```

## 2. Setup MongoDB

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string

## 3. Create Environment File

```bash
cp .env.example .env
```

Edit `.env` and add:

```env
MONGODB_URI=your-mongodb-connection-string
NEXTAUTH_SECRET=run-this-command-openssl-rand-base64-32
NEXTAUTH_URL=http://localhost:3000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

## 4. Setup Database

```bash
# Create admin user
npm run create-admin

# Add sample data
npm run seed
```

## 5. Start Development Server

```bash
npm run dev
```

Visit: http://localhost:3000

## 6. Login to Admin

1. Go to http://localhost:3000/admin/login
2. Use credentials from step 3
3. Access dashboard at http://localhost:3000/admin/dashboard

## Next Steps

- Customize content in `components/` folder
- Replace `public/cv.pdf` with your CV
- Add your email configuration for contact form
- Setup GitHub token for stats
- Deploy to Vercel (see DEPLOYMENT.md)

## Optional Setup

### Email (Contact Form)
Get free API key from https://resend.com
```env
RESEND_API_KEY=your-key-here
```

### GitHub Stats
Get token from https://github.com/settings/tokens
```env
GITHUB_TOKEN=your-token-here
GITHUB_USERNAME=your-username
```

### AI Assistant
Get key from https://platform.openai.com/api-keys
```env
OPENAI_API_KEY=your-key-here
```

## Common Issues

**MongoDB connection error?**
- Whitelist your IP in MongoDB Atlas (Network Access → Add IP → 0.0.0.0/0)

**Port 3000 in use?**
```bash
PORT=3001 npm run dev
```

**Build errors?**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

## Resources

- Full Installation: See `INSTALLATION.md`
- Deployment: See `DEPLOYMENT.md`
- Full Documentation: See `README.md`

---

That's it! Your portfolio is running! 🎉

For detailed customization and deployment instructions, check the other documentation files.
