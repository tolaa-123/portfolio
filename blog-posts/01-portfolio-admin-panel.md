# Building a Full-Stack Portfolio Admin Panel with Next.js and MongoDB

## Introduction

As a full-stack developer, I wanted more than just a static portfolio website. I needed a dynamic system where I could easily update my projects, skills, certifications, and blog posts without touching the code every time. This led me to build a complete admin panel from scratch using Next.js 15, MongoDB, and TypeScript.

In this article, I'll walk you through the architecture, key features, challenges I faced, and lessons learned while building a production-ready content management system.

## The Problem

Traditional portfolio websites are static. Every time you want to:
- Add a new project
- Update your skills
- Upload a certificate
- Write a blog post

You need to modify code files, commit changes, and redeploy. This workflow is inefficient, especially when applying to multiple jobs where you might need to showcase different skills or projects.

**What I needed:**
- ✅ Admin dashboard to manage all content
- ✅ Database-driven content delivery
- ✅ Secure authentication system
- ✅ CRUD operations for all content types
- ✅ Instant updates without redeployment

## Technology Stack

After evaluating different options, I chose:

**Frontend & Backend:**
- **Next.js 15** (App Router) - Full-stack framework with Server Components
- **TypeScript** - Type safety throughout the application
- **React** - Component-based UI
- **Tailwind CSS** - Rapid styling with utility classes
- **shadcn/ui** - Pre-built accessible components

**Database & Authentication:**
- **MongoDB Atlas** - Cloud-hosted NoSQL database
- **Mongoose** - Object modeling and schema validation
- **NextAuth.js** - Authentication with session management
- **bcrypt** - Secure password hashing

**Why These Choices?**
- Next.js provides both frontend and API routes in one framework
- MongoDB's flexible schema works well for portfolio content
- TypeScript catches errors during development, not production
- NextAuth handles authentication complexity

## System Architecture

### Database Models

I created 7 MongoDB collections:

```typescript
// User Model (Admin Authentication)
{
  name: string,
  email: string,
  password: string (hashed),
  role: 'admin',
  resetPasswordToken: string?,
  resetPasswordExpires: Date?
}

// Project Model
{
  title: string,
  description: string,
  fullDescription: string,
  technologies: string[],
  images: string[],
  demoUrl: string?,
  githubUrl: string?,
  featured: boolean,
  order: number
}

// Skill Model
{
  name: string,
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools',
  level: number (0-100),
  icon: string (emoji)
}

// Certificate Model
{
  title: string,
  issuer: string,
  issueDate: Date,
  certificateUrl: string,
  description: string
}

// CV Model
{
  fileName: string,
  fileUrl: string,
  version: string,
  description: string,
  isActive: boolean,
  uploadedAt: Date
}

// Blog Post Model
{
  title: string,
  slug: string,
  content: string,
  excerpt: string,
  author: string,
  published: boolean,
  publishedAt: Date,
  tags: string[]
}

// Contact Model
{
  name: string,
  email: string,
  subject: string,
  message: string,
  status: 'new' | 'read' | 'replied',
  submittedAt: Date
}
```

### API Architecture

I built 27 API endpoints organized by resource:

**Public APIs** (No authentication required):
- `GET /api/projects` - Fetch all published projects
- `GET /api/skills` - Fetch all skills
- `GET /api/certificates` - Fetch all certificates
- `GET /api/cv` - Fetch active CV
- `POST /api/contact` - Submit contact form

**Admin APIs** (Authentication required):
- Projects: `GET`, `POST`, `PUT /[id]`, `DELETE /[id]`
- Skills: `GET`, `POST`, `PUT /[id]`, `DELETE /[id]`
- Certificates: `GET`, `POST`, `PUT /[id]`, `DELETE /[id]`
- CV: `GET`, `POST`, `PUT /[id]`, `DELETE /[id]`
- Contacts: `GET`, `DELETE /[id]`
- Blog: `GET`, `PUT /[id]`, `DELETE /[id]`
- Analytics: `GET /api/admin/stats`
- Auth: Password change, forgot password, reset

## Key Features Implemented

### 1. Complete CRUD Operations

Each content type has full create, read, update, and delete functionality:

```typescript
// Example: Projects API Route
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const data = await request.json();
    const project = await Project.create(data);
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}
```

### 2. Authentication & Security

Implemented secure authentication with:
- Session-based auth using NextAuth.js
- Bcrypt password hashing (10 rounds)
- Protected API routes with middleware
- Token-based password reset (1-hour expiry)
- SHA-256 hashed reset tokens

```typescript
// Password hashing example
import bcrypt from 'bcryptjs';

const hashedPassword = await bcrypt.hash(password, 10);
const isValid = await bcrypt.compare(inputPassword, hashedPassword);
```

### 3. Dynamic Frontend Components

All frontend components fetch from the database:

```typescript
// Skills Component
export default async function Skills() {
  const response = await fetch('http://localhost:3000/api/skills', {
    cache: 'no-store'
  });
  const skills = await response.json();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {skills.map((skill) => (
        <SkillCard key={skill._id} skill={skill} />
      ))}
    </div>
  );
}
```

### 4. Admin Dashboard

Built 8 admin pages:
- **Dashboard** - Overview with statistics
- **Projects Management** - Add/edit/delete projects
- **Skills Management** - Manage skills with proficiency levels
- **Certificates Management** - Upload and manage certificates
- **CV Management** - Multiple CV versions for different jobs
- **Messages** - View contact form submissions, reply via email
- **Blog Management** - Publish/unpublish blog posts
- **Settings** - Change password, update profile

### 5. Reusable Dialog Components

Created reusable form dialogs for each content type:

```typescript
// Example: ProjectDialog component
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
    <DialogHeader>
      <DialogTitle>{project ? 'Edit Project' : 'Add Project'}</DialogTitle>
    </DialogHeader>
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  </DialogContent>
</Dialog>
```

## Challenges Faced

### Challenge 1: Header Overlap

**Problem:** The public website navbar was showing on admin pages, causing double headers.

**Solution:** Created a `ConditionalLayout` component that checks the route:
```typescript
'use client';
import { usePathname } from 'next/navigation';

export default function ConditionalLayout({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
```

### Challenge 2: MongoDB Connection Issues

**Problem:** Connection worked locally but failed in production.

**Solution:** 
- Updated IP whitelist to `0.0.0.0/0` (allow all)
- Properly configured environment variables
- Added connection retry logic

### Challenge 3: Data Field Mismatches

**Problem:** Skills had `proficiency` field in one place and `level` in another.

**Solution:** Standardized on `level` throughout the codebase and updated all references.

### Challenge 4: Real-time Updates

**Problem:** Admin changes weren't appearing on the public site.

**Solution:** Used `cache: 'no-store'` in fetch calls and Next.js revalidation:
```typescript
export const revalidate = 0; // Don't cache
```

## Results

### Metrics:
- **8 functional admin pages**
- **27 API endpoints**
- **7 database collections**
- **4 full CRUD systems**
- **7,000+ lines of TypeScript**
- **Zero compilation errors**
- **100% production ready**

### What Works:
✅ Add project in admin → Appears on homepage instantly  
✅ Update skill → Homepage updates immediately  
✅ Upload certificate → Shows in certifications section  
✅ Publish blog post → Appears on /blog page  
✅ Secure authentication with password management  
✅ Mobile responsive design  
✅ Clean, professional UI  

## Key Takeaways

### 1. Start with the Data Model
Designing the database schema first saved time later. Clear models made the API routes straightforward.

### 2. Reusable Components are Worth It
Creating reusable dialog components for CRUD operations meant less duplicate code and easier maintenance.

### 3. Security from Day One
Implementing authentication and authorization from the start prevented security issues later.

### 4. TypeScript Catches Errors Early
Type safety caught many bugs during development that would have been production issues.

### 5. Server Components Simplify Data Fetching
Next.js Server Components made data fetching cleaner without useEffect and loading states.

## Code Highlights

### Protected API Route Pattern
```typescript
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function POST(request: Request) {
  // Check authentication
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Database operation
  await connectDB();
  // ... handle request
}
```

### Form Validation Pattern
```typescript
const [formData, setFormData] = useState({
  title: project?.title || '',
  description: project?.description || '',
  // ... other fields
});

const [errors, setErrors] = useState<Record<string, string>>({});

const validate = () => {
  const newErrors: Record<string, string> = {};
  
  if (!formData.title.trim()) {
    newErrors.title = 'Title is required';
  }
  
  if (formData.technologies.length === 0) {
    newErrors.technologies = 'At least one technology is required';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

## What's Next

Future improvements I'm considering:
- **Email Integration**: Real email sending for password reset
- **Rich Text Editor**: Better blog post creation experience
- **Image Upload**: Direct image uploads to cloud storage
- **Analytics Dashboard**: More detailed visitor insights
- **Version Control**: Track changes to content over time

## Conclusion

Building this admin panel taught me the importance of planning, security, and user experience. What started as a simple portfolio website evolved into a complete content management system that I can proudly showcase in job applications.

The best part? I can now update my portfolio content in seconds without touching any code. When applying to a frontend-focused job, I can highlight frontend projects. For a full-stack position, I can showcase my backend work. All managed through a clean, professional admin interface.

**Tech Stack**: Next.js 15, TypeScript, MongoDB, NextAuth, Tailwind CSS  
**Lines of Code**: 7,000+  
**Features**: 60+  
**Status**: Production Ready  

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [NextAuth.js](https://next-auth.js.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

## Live Demo

**Portfolio**: [Your URL here]  
**GitHub**: [Your GitHub repo]  

---

**About the Author**: I'm a full-stack developer specializing in Next.js, TypeScript, and MongoDB. I build production-ready web applications with clean code and great user experience.

**Connect**: [Your LinkedIn] | [Your GitHub] | [Your Email]

---

*Tags: Next.js, TypeScript, MongoDB, Full-Stack, React, Web Development, Admin Panel, CMS, NextAuth*
