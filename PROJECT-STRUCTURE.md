# Project Structure

Complete file and folder structure of the portfolio website.

```
portfolio/
│
├── app/                                    # Next.js 15 App Router
│   ├── admin/                             # Admin Panel
│   │   ├── dashboard/                     # Admin Dashboard
│   │   │   ├── layout.tsx                # Dashboard layout with nav
│   │   │   └── page.tsx                  # Dashboard main page
│   │   └── login/                        # Admin Login
│   │       └── page.tsx                  # Login page
│   │
│   ├── api/                               # API Routes
│   │   ├── admin/                        # Admin APIs
│   │   │   └── stats/                   # Admin statistics
│   │   │       └── route.ts             # GET stats endpoint
│   │   ├── auth/                         # Authentication
│   │   │   └── [...nextauth]/           # NextAuth handler
│   │   │       └── route.ts             # Auth endpoints
│   │   ├── chat/                         # AI Assistant
│   │   │   └── route.ts                 # Chat endpoint
│   │   ├── contact/                      # Contact Form
│   │   │   └── route.ts                 # POST contact
│   │   ├── github/                       # GitHub Integration
│   │   │   └── stats/                   # GitHub stats
│   │   │       └── route.ts             # GET GitHub data
│   │   └── track-visitor/               # Analytics
│   │       └── route.ts                 # POST visitor data
│   │
│   ├── blog/                             # Blog Section
│   │   ├── [slug]/                       # Dynamic blog post
│   │   │   └── page.tsx                 # Blog post page
│   │   └── page.tsx                     # Blog listing page
│   │
│   ├── globals.css                       # Global styles
│   ├── layout.tsx                        # Root layout
│   ├── page.tsx                          # Homepage
│   ├── robots.ts                         # Robots.txt generation
│   └── sitemap.ts                        # Sitemap generation
│
├── components/                            # React Components
│   ├── ui/                               # ShadCN UI Components
│   │   ├── badge.tsx                    # Badge component
│   │   ├── button.tsx                   # Button component
│   │   ├── card.tsx                     # Card components
│   │   ├── dialog.tsx                   # Dialog/Modal component
│   │   ├── input.tsx                    # Input component
│   │   ├── label.tsx                    # Label component
│   │   ├── tabs.tsx                     # Tabs component
│   │   └── textarea.tsx                 # Textarea component
│   │
│   ├── About.tsx                         # About section
│   ├── AIAssistant.tsx                   # AI chatbot
│   ├── Certifications.tsx                # Certifications section
│   ├── Contact.tsx                       # Contact section & form
│   ├── Experience.tsx                    # Experience section
│   ├── Footer.tsx                        # Site footer
│   ├── GitHub.tsx                        # GitHub stats section
│   ├── Hero.tsx                          # Hero/landing section
│   ├── Navbar.tsx                        # Navigation bar
│   ├── Projects.tsx                      # Projects showcase
│   ├── Services.tsx                      # Services section
│   └── Skills.tsx                        # Skills section
│
├── lib/                                   # Utility Libraries
│   ├── auth.ts                           # NextAuth configuration
│   ├── email.ts                          # Email utilities
│   ├── mongodb.ts                        # MongoDB connection
│   └── utils.ts                          # Helper functions
│
├── models/                                # MongoDB Models
│   ├── BlogPost.ts                       # Blog post schema
│   ├── Certificate.ts                    # Certificate schema
│   ├── Contact.ts                        # Contact message schema
│   ├── Project.ts                        # Project schema
│   ├── Skill.ts                          # Skill schema
│   ├── User.ts                           # User schema
│   └── Visitor.ts                        # Visitor tracking schema
│
├── public/                                # Static Assets
│   └── cv.pdf                            # CV/Resume file
│
├── scripts/                               # Utility Scripts
│   ├── create-admin.js                   # Create admin user
│   └── seed-data.js                      # Seed database
│
├── types/                                 # TypeScript Definitions
│   └── next-auth.d.ts                    # NextAuth types
│
├── .env.example                          # Environment variables template
├── .gitignore                            # Git ignore rules
├── DEPLOYMENT.md                         # Deployment guide
├── FEATURES.md                           # Complete feature list
├── INSTALLATION.md                       # Installation guide
├── middleware.ts                         # Next.js middleware
├── next-env.d.ts                         # Next.js types (auto-generated)
├── next.config.js                        # Next.js configuration
├── package.json                          # Dependencies & scripts
├── postcss.config.js                     # PostCSS configuration
├── PROJECT-STRUCTURE.md                  # This file
├── QUICKSTART.md                         # Quick start guide
├── README.md                             # Main documentation
├── tailwind.config.ts                    # Tailwind configuration
└── tsconfig.json                         # TypeScript configuration
```

## File Counts

- **Total Files**: ~65
- **Components**: 18 (13 section + 5 layout)
- **UI Components**: 9
- **API Routes**: 7
- **Database Models**: 7
- **Pages**: 6
- **Scripts**: 2
- **Config Files**: 8
- **Documentation**: 7

## Key Directories

### `/app` - Next.js Application
All pages, layouts, and API routes following Next.js 15 App Router convention.

### `/components` - React Components
Reusable UI components split into:
- **Section components**: Main page sections (Hero, About, etc.)
- **Layout components**: Navbar, Footer
- **Feature components**: AIAssistant, etc.
- **ui/**: ShadCN UI component library

### `/lib` - Utilities
Helper functions, configurations, and utilities:
- Database connection
- Authentication setup
- Email handling
- Common utilities

### `/models` - Database Schemas
Mongoose models for MongoDB:
- User management
- Content management (Blog, Projects)
- Analytics (Visitors, Contacts)
- Portfolio data (Skills, Certificates)

### `/public` - Static Files
Assets served directly:
- CV/Resume PDF
- Images (can be added)
- Favicon (can be added)

### `/scripts` - Automation
Node.js scripts for:
- Database seeding
- Admin user creation
- Data migrations (can be added)

### `/types` - TypeScript Types
Type definitions for:
- NextAuth extensions
- Custom types
- API responses

## Important Files

### Configuration Files

1. **package.json**
   - All dependencies
   - NPM scripts
   - Project metadata

2. **next.config.js**
   - Next.js settings
   - Image domains
   - Server actions config

3. **tailwind.config.ts**
   - Tailwind CSS theme
   - Color scheme
   - Custom animations

4. **tsconfig.json**
   - TypeScript compiler options
   - Path aliases
   - Type checking rules

5. **.env.example**
   - Environment variable template
   - Required configurations
   - Optional API keys

6. **middleware.ts**
   - Route protection
   - Authentication checks
   - Admin access control

### Documentation Files

1. **README.md** - Main documentation
2. **QUICKSTART.md** - 5-minute setup guide
3. **INSTALLATION.md** - Detailed installation
4. **DEPLOYMENT.md** - Deployment instructions
5. **FEATURES.md** - Complete feature list
6. **PROJECT-STRUCTURE.md** - This file

## Component Hierarchy

```
App Layout
└── Navbar
    └── Homepage
        ├── Hero
        ├── About
        ├── Skills
        ├── Experience
        ├── Projects
        ├── GitHub
        ├── Certifications
        ├── Services
        ├── Contact
        └── AIAssistant (floating)
    └── Footer

Admin Layout
└── Admin Navbar
    └── Dashboard Pages
        ├── Dashboard (stats)
        ├── Projects Management
        ├── Blog Management
        ├── Messages
        ├── Skills Management
        ├── Certificates Management
        └── Analytics

Blog Layout
└── Navbar
    └── Blog Pages
        ├── Blog List
        └── Blog Post [slug]
    └── Footer
```

## API Route Structure

```
/api
├── /auth/[...nextauth]     - Authentication endpoints
├── /contact               - Contact form submission
├── /chat                  - AI assistant chat
├── /track-visitor         - Visitor analytics
├── /github/stats          - GitHub statistics
└── /admin
    └── /stats             - Admin dashboard stats
```

## Data Flow

### Contact Form
```
Contact.tsx (Form)
  → /api/contact (API)
    → Contact Model (Database)
    → Email Service (Resend/Nodemailer)
```

### Blog System
```
/blog (List Page)
  → BlogPost Model (Database)
    → Blog Cards (UI)
      → /blog/[slug] (Detail Page)
        → Increment views
```

### Admin Dashboard
```
/admin/login (Auth)
  → NextAuth
    → /admin/dashboard (Protected)
      → /api/admin/stats (API)
        → Multiple Models (Database)
```

### AI Assistant
```
AIAssistant.tsx (UI)
  → /api/chat (API)
    → OpenAI API (if configured)
    → Fallback Responses
```

### GitHub Integration
```
GitHub.tsx (Component)
  → /api/github/stats (API)
    → GitHub API
      → Cache (1 hour)
```

## Database Collections

When running, MongoDB will have these collections:

1. `users` - Admin and user accounts
2. `projects` - Portfolio projects
3. `blogposts` - Blog articles
4. `contacts` - Contact form messages
5. `visitors` - Analytics data
6. `skills` - Skills and technologies
7. `certificates` - Certifications

## Environment Variables

Required in `.env`:

```
# Database
MONGODB_URI

# Auth
NEXTAUTH_SECRET
NEXTAUTH_URL

# Admin
ADMIN_EMAIL
ADMIN_PASSWORD

# Optional Services
RESEND_API_KEY
SMTP_*
GITHUB_TOKEN
OPENAI_API_KEY
NEXT_PUBLIC_SITE_URL
```

## Build Output

After `npm run build`:

```
.next/
├── cache/              - Build cache
├── server/             - Server components
├── static/             - Static assets
└── types/              - Generated types
```

## Generated Files

These files are auto-generated (in `.gitignore`):

- `.next/` - Next.js build output
- `node_modules/` - Dependencies
- `.env` - Environment variables (create from .env.example)
- `next-env.d.ts` - Next.js TypeScript types

## Adding New Files

### New Page
1. Create file in `app/your-page/page.tsx`
2. Export default component
3. Add metadata
4. Update navbar links

### New API Route
1. Create `app/api/your-route/route.ts`
2. Export GET, POST, etc. functions
3. Add authentication if needed

### New Component
1. Create in `components/YourComponent.tsx`
2. Use TypeScript
3. Import in page where needed

### New Model
1. Create in `models/YourModel.ts`
2. Define Mongoose schema
3. Export model
4. Use in API routes

---

This structure follows Next.js 15 best practices and provides a scalable, maintainable codebase.
