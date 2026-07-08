# Dereje Ayele - Portfolio Website

A modern, production-ready portfolio website built with Next.js 15, featuring a full-stack architecture with admin dashboard, blog system, and AI-powered chatbot.

## 🚀 Features

### Frontend
- **Modern UI/UX**: Built with Next.js 15, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first approach, works on all devices
- **Smooth Animations**: Framer Motion for engaging user experience
- **ShadCN/UI Components**: Beautiful, accessible component library
- **Dark Mode Support**: Automatic theme switching

### Sections
- ✨ **Hero Section**: Dynamic typing animation with social links
- 👨‍💻 **About**: Education timeline and professional summary
- 🛠️ **Skills**: Categorized tech stack with tabs
- 💼 **Experience**: Detailed work history
- 🚀 **Projects**: Featured projects with metrics
- 📊 **GitHub Integration**: Live stats and repository showcase
- 🎓 **Certifications**: Professional certificates
- 💡 **Services**: Offered services
- 📝 **Blog**: Full-featured blog with categories and tags
- 📧 **Contact**: Form with email integration
- 🤖 **AI Assistant**: Portfolio chatbot powered by OpenAI

### Backend
- **Next.js API Routes**: RESTful API endpoints
- **MongoDB Atlas**: Cloud database
- **NextAuth.js**: Secure authentication
- **Email System**: Resend + Nodemailer fallback
- **Visitor Tracking**: Analytics and insights

### Admin Dashboard
- 📊 Dashboard with statistics
- 📝 Blog post management
- 🚀 Project management
- 💬 Message management
- 🛠️ Skills management
- 🎓 Certificate management
- 📈 Analytics viewer

### SEO & Performance
- ⚡ Lighthouse Score 95+
- 🔍 SEO Optimized (Metadata, OpenGraph, Twitter Cards)
- 🗺️ Sitemap generation
- 🤖 robots.txt
- 📊 Vercel Analytics integration
- 🎯 Structured Data (JSON-LD)

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- MongoDB Atlas account
- (Optional) Resend API key for emails
- (Optional) OpenAI API key for AI assistant
- (Optional) GitHub Personal Access Token

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-generate-with-openssl-rand-base64-32

# Admin Credentials
ADMIN_EMAIL=admin@derejeayele.com
ADMIN_PASSWORD=your-admin-password-here

# Email Configuration (Resend - Primary)
RESEND_API_KEY=re_your_resend_api_key_here

# Email Configuration (Nodemailer - Fallback)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-specific-password

# GitHub
GITHUB_TOKEN=ghp_your_github_personal_access_token
GITHUB_USERNAME=tolaa-123

# OpenAI (for AI Assistant)
OPENAI_API_KEY=sk-your-openai-api-key-here

# Vercel Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your-analytics-id

# Site URL
NEXT_PUBLIC_SITE_URL=https://derejeayele.com
```

### 4. Generate NextAuth Secret
```bash
openssl rand -base64 32
```
Copy the output and set it as `NEXTAUTH_SECRET` in your `.env` file.

### 5. Setup MongoDB

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string and add it to `.env`
4. The models will be created automatically on first run

### 6. Create Admin User

Run this script to create your admin account:

```bash
node scripts/create-admin.js
```

Or manually create a user in MongoDB with role `admin`.

### 7. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio!

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

```bash
npm i -g vercel
vercel
```

### Environment Variables on Vercel

Add all variables from `.env.example` in the Vercel dashboard under:
Project Settings → Environment Variables

## 📁 Project Structure

```
├── app/
│   ├── admin/              # Admin dashboard
│   ├── api/                # API routes
│   ├── blog/               # Blog pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── sitemap.ts          # Sitemap generation
│   └── robots.ts           # Robots.txt
├── components/
│   ├── ui/                 # ShadCN UI components
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── GitHub.tsx
│   ├── Certifications.tsx
│   ├── Services.tsx
│   ├── Contact.tsx
│   ├── AIAssistant.tsx
│   ├── Navbar.tsx
│   └── Footer.tsx
├── lib/
│   ├── mongodb.ts          # MongoDB connection
│   ├── auth.ts             # NextAuth config
│   ├── email.ts            # Email utilities
│   └── utils.ts            # Utility functions
├── models/                 # Mongoose models
├── types/                  # TypeScript types
├── public/                 # Static assets
└── middleware.ts           # Next.js middleware

```

## 🔑 Admin Access

1. Navigate to `/admin/login`
2. Login with your admin credentials
3. Access the dashboard at `/admin/dashboard`

## 🎨 Customization

### Update Personal Information

Edit the following files:
- `components/Hero.tsx` - Name, roles, description
- `components/About.tsx` - Education, timeline
- `components/Experience.tsx` - Work experience
- `components/Projects.tsx` - Projects list
- `components/Skills.tsx` - Skills and technologies

### Update Colors

Edit `tailwind.config.ts` to change the color scheme.

### Update Fonts

Edit `app/layout.tsx` to change fonts.

## 📧 Email Setup

### Using Resend (Recommended)
1. Sign up at https://resend.com
2. Get your API key
3. Add to `.env` as `RESEND_API_KEY`

### Using Gmail (Fallback)
1. Enable 2-factor authentication
2. Generate an app-specific password
3. Add to `.env` as SMTP credentials

## 🤖 AI Assistant Setup

1. Get OpenAI API key from https://platform.openai.com
2. Add to `.env` as `OPENAI_API_KEY`
3. The assistant will use portfolio context automatically

If no API key is provided, fallback responses will be used.

## 📊 GitHub Integration

1. Create a GitHub Personal Access Token
2. Add to `.env` as `GITHUB_TOKEN`
3. Set your username in `GITHUB_USERNAME`

## 🔒 Security

- All admin routes protected by NextAuth
- Password hashing with bcrypt
- JWT session tokens
- CORS protection
- Input validation with Zod
- XSS protection

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Check your connection string
- Whitelist your IP in MongoDB Atlas
- Ensure network access is configured

### Build Errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Email Not Sending
- Verify API keys
- Check spam folder
- Review email service logs

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 👤 Author

**Dereje Ayele**
- GitHub: [@tolaa-123](https://github.com/tolaa-123)
- LinkedIn: [Dereje Ayele](https://linkedin.com/in/derejeayele)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- ShadCN for the beautiful UI components
- Vercel for hosting platform
- All open source contributors

---

Built with ❤️ using Next.js 15
