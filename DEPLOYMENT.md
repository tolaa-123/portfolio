# Deployment Guide

Complete guide for deploying your portfolio to production.

## Pre-Deployment Checklist

Before deploying, ensure:

- ✅ All environment variables are configured
- ✅ MongoDB is accessible from production
- ✅ Admin user is created
- ✅ Contact form email is configured
- ✅ Custom domain is ready (optional)
- ✅ Production build works locally (`npm run build`)

## Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Vercel will auto-detect Next.js settings

### Step 3: Configure Environment Variables

Add all variables from your `.env` file in Vercel dashboard:

**Project Settings → Environment Variables**

Required variables:
```
MONGODB_URI
NEXTAUTH_SECRET
NEXTAUTH_URL=https://your-domain.vercel.app
ADMIN_EMAIL
ADMIN_PASSWORD
```

Optional variables:
```
RESEND_API_KEY
SMTP_HOST
SMTP_PORT
SMTP_USER
SMTP_PASSWORD
GITHUB_TOKEN
GITHUB_USERNAME
OPENAI_API_KEY
NEXT_PUBLIC_VERCEL_ANALYTICS_ID
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Step 4: Deploy

Click "Deploy" and wait for the build to complete.

### Step 5: Setup Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `NEXTAUTH_URL` and `NEXT_PUBLIC_SITE_URL` to your custom domain

### Step 6: Enable Analytics

1. Go to Project Settings → Analytics
2. Enable Vercel Analytics
3. Get your Analytics ID
4. Add `NEXT_PUBLIC_VERCEL_ANALYTICS_ID` to environment variables

## Option 2: Deploy to Netlify

### Step 1: Build Settings

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Step 2: Deploy

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

### Step 3: Environment Variables

Add all environment variables in Netlify dashboard:
**Site Settings → Environment Variables**

## Option 3: Deploy to Railway

### Step 1: Install Railway CLI

```bash
npm install -g @railway/cli
```

### Step 2: Deploy

```bash
railway login
railway init
railway up
```

### Step 3: Configure Variables

```bash
railway variables set MONGODB_URI=your-uri
railway variables set NEXTAUTH_SECRET=your-secret
# Add all other variables
```

## Option 4: Deploy to VPS (DigitalOcean, AWS, etc.)

### Step 1: Setup Server

```bash
# SSH into your server
ssh user@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
npm install -g pm2
```

### Step 2: Clone Repository

```bash
git clone https://github.com/yourusername/your-repo.git
cd your-repo
npm install
```

### Step 3: Configure Environment

```bash
nano .env
# Add all environment variables
```

### Step 4: Build and Start

```bash
npm run build
pm2 start npm --name "portfolio" -- start
pm2 save
pm2 startup
```

### Step 5: Setup Nginx

```bash
sudo apt install nginx

# Create nginx config
sudo nano /etc/nginx/sites-available/portfolio
```

Add configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 6: SSL Certificate

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## MongoDB Atlas Setup for Production

### Whitelist IP Addresses

1. Go to MongoDB Atlas
2. Network Access → Add IP Address
3. For Vercel: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For VPS: Add your server's IP address

### Create Production Database

1. Create a separate database for production
2. Update `MONGODB_URI` with production credentials

## Post-Deployment Tasks

### 1. Test All Features

- ✅ Homepage loads correctly
- ✅ All sections display properly
- ✅ Contact form sends emails
- ✅ Admin login works
- ✅ Admin dashboard accessible
- ✅ Blog pages load
- ✅ GitHub stats display
- ✅ AI assistant responds

### 2. Create Admin User

If not already created:

```bash
# On your production server
npm run create-admin
```

Or create manually via MongoDB Atlas interface.

### 3. Seed Initial Data

```bash
npm run seed
```

### 4. Create First Blog Post

1. Login to `/admin/login`
2. Go to `/admin/dashboard/blog`
3. Create your first post

### 5. Setup Monitoring

#### Vercel Analytics
- Automatically enabled on Vercel
- View in Vercel dashboard

#### Google Analytics (Optional)
Add to `app/layout.tsx`:

```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

### 6. Setup Error Tracking (Optional)

#### Sentry Integration

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

### 7. Backup Strategy

#### MongoDB Backups
1. Enable automated backups in MongoDB Atlas
2. Or setup manual backup cron job:

```bash
# Create backup script
nano backup.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d)
mongodump --uri="$MONGODB_URI" --out="/backups/portfolio-$DATE"
```

```bash
chmod +x backup.sh
# Add to crontab for daily backups
crontab -e
# Add: 0 2 * * * /path/to/backup.sh
```

## Performance Optimization

### 1. Enable Caching

Headers are already configured in Next.js for optimal caching.

### 2. Image Optimization

- Use Next.js Image component (already implemented)
- Upload images to a CDN (Cloudinary, Vercel, etc.)

### 3. Database Indexing

Indexes are already configured in models for better query performance.

### 4. Monitor Performance

- Use Vercel Analytics
- Check Lighthouse scores
- Monitor Core Web Vitals

## Security Checklist

- ✅ All API routes are protected
- ✅ Admin routes require authentication
- ✅ Passwords are hashed with bcrypt
- ✅ JWT sessions are secure
- ✅ CORS is properly configured
- ✅ Input validation with Zod
- ✅ MongoDB connection is secure
- ✅ Environment variables are not exposed

## Continuous Deployment

### Automatic Deployments

Once connected to Vercel/Netlify:
- Push to `main` branch → automatic production deployment
- Push to other branches → preview deployments

### Manual Deployments

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod

# Railway
railway up
```

## Rollback Strategy

### Vercel
1. Go to Deployments
2. Select previous deployment
3. Click "Promote to Production"

### Manual Rollback
```bash
git revert HEAD
git push
```

## Domain Configuration

### DNS Settings

For custom domain, add these DNS records:

**Vercel:**
```
Type: CNAME
Name: @
Value: cname.vercel-dns.com
```

**Netlify:**
```
Type: CNAME
Name: @
Value: your-site.netlify.app
```

## Troubleshooting Production Issues

### Build Fails
- Check build logs
- Verify all dependencies are in `package.json`
- Test build locally: `npm run build`

### 500 Errors
- Check server logs
- Verify environment variables
- Check MongoDB connection

### Slow Performance
- Enable caching
- Optimize images
- Check database query performance

### Email Not Sending
- Verify email service credentials
- Check firewall rules
- Review email service logs

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Review and respond to contact messages
- Create new blog posts
- Monitor analytics
- Check error logs
- Backup database

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Test
npm run build
npm start
```

## Support

If you encounter deployment issues:
1. Check platform-specific documentation
2. Review error logs
3. Verify all environment variables
4. Test locally first

---

Your portfolio is now live! 🚀

Remember to:
- Monitor performance
- Keep dependencies updated
- Create regular backups
- Engage with visitors through blog and contact form
