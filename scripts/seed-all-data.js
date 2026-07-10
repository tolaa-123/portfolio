require('dotenv').config();
const mongoose = require('mongoose');

// Schemas
const SkillSchema = new mongoose.Schema({
  name: String,
  category: String,
  level: Number,
  icon: String,
  order: Number
});

const CertificateSchema = new mongoose.Schema({
  title: String,
  issuer: String,
  date: String,
  credentialId: String,
  url: String,
  image: String
});

const BlogPostSchema = new mongoose.Schema({
  title: String,
  slug: String,
  excerpt: String,
  content: String,
  published: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  tech: [String],
  github: String,
  live: String,
  images: [String],
  featured: Boolean
});

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  createdAt: Date
});

const Skill = mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
const Certificate = mongoose.models.Certificate || mongoose.model('Certificate', CertificateSchema);
const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);
const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);

const skills = [
  // Frontend
  { name: 'React', category: 'Frontend', level: 90, icon: '⚛️', order: 1 },
  { name: 'Next.js', category: 'Frontend', level: 85, icon: '▲', order: 2 },
  { name: 'TypeScript', category: 'Frontend', level: 85, icon: '📘', order: 3 },
  { name: 'JavaScript', category: 'Frontend', level: 90, icon: '🟨', order: 4 },
  { name: 'HTML/CSS', category: 'Frontend', level: 95, icon: '🎨', order: 5 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 90, icon: '💨', order: 6 },
  
  // Backend
  { name: 'Node.js', category: 'Backend', level: 85, icon: '🟢', order: 7 },
  { name: 'PHP', category: 'Backend', level: 80, icon: '🐘', order: 8 },
  { name: 'Python', category: 'Backend', level: 75, icon: '🐍', order: 9 },
  
  // Database
  { name: 'MongoDB', category: 'Database', level: 85, icon: '🍃', order: 10 },
  { name: 'MySQL', category: 'Database', level: 85, icon: '🐬', order: 11 },
  { name: 'PostgreSQL', category: 'Database', level: 80, icon: '🐘', order: 12 },
  
  // Tools
  { name: 'Git', category: 'Tools', level: 90, icon: '📦', order: 13 },
  { name: 'Docker', category: 'Tools', level: 70, icon: '🐳', order: 14 },
  { name: 'VS Code', category: 'Tools', level: 95, icon: '💻', order: 15 },
];

const certificates = [
  {
    title: 'Full Stack Web Development',
    issuer: 'FreeCodeCamp',
    date: '2023',
    credentialId: 'fcc-cert-001',
    url: 'https://freecodecamp.org',
    image: '/certificates/fullstack.png'
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'FreeCodeCamp',
    date: '2023',
    credentialId: 'fcc-cert-002',
    url: 'https://freecodecamp.org',
    image: '/certificates/javascript.png'
  },
  {
    title: 'Responsive Web Design',
    issuer: 'FreeCodeCamp',
    date: '2022',
    credentialId: 'fcc-cert-003',
    url: 'https://freecodecamp.org',
    image: '/certificates/responsive.png'
  }
];

const blogPosts = [
  {
    title: 'Building a Modern Portfolio with Next.js 15',
    slug: 'building-modern-portfolio-nextjs-15',
    excerpt: 'Learn how to create a stunning portfolio website using Next.js 15, TypeScript, and Tailwind CSS with dark mode support.',
    content: `
# Building a Modern Portfolio with Next.js 15

In this comprehensive guide, I'll walk you through creating a modern, performant portfolio website using the latest web technologies.

## Why Next.js 15?

Next.js 15 brings several improvements including:
- Better performance with React Server Components
- Improved routing with App Router
- Enhanced image optimization
- Built-in TypeScript support

## Getting Started

First, create a new Next.js project:

\`\`\`bash
npx create-next-app@latest my-portfolio --typescript
\`\`\`

## Key Features

1. **Dark Mode** - User preference detection and toggle
2. **Responsive Design** - Mobile-first approach
3. **Animations** - Smooth transitions with Framer Motion
4. **SEO Optimized** - Meta tags and sitemap generation

Stay tuned for more detailed posts!
    `,
    published: true,
    createdAt: new Date('2024-01-15')
  },
  {
    title: 'Mastering TypeScript for Full Stack Development',
    slug: 'mastering-typescript-full-stack',
    excerpt: 'A deep dive into TypeScript best practices for both frontend and backend development.',
    content: `
# Mastering TypeScript for Full Stack Development

TypeScript has become the standard for modern web development. Here's what you need to know.

## Benefits of TypeScript

- Type safety reduces bugs
- Better IDE support
- Improved code documentation
- Easier refactoring

## Tips and Tricks

Coming soon...
    `,
    published: true,
    createdAt: new Date('2024-01-20')
  }
];

async function seedAll() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Seed Skills
    console.log('📦 Seeding Skills...');
    await Skill.deleteMany({});
    const skillsResult = await Skill.insertMany(skills);
    console.log(`✅ Inserted ${skillsResult.length} skills\n`);

    // Seed Certificates
    console.log('📜 Seeding Certificates...');
    await Certificate.deleteMany({});
    const certsResult = await Certificate.insertMany(certificates);
    console.log(`✅ Inserted ${certsResult.length} certificates\n`);

    // Seed Blog Posts
    console.log('📝 Seeding Blog Posts...');
    await BlogPost.deleteMany({});
    const blogsResult = await BlogPost.insertMany(blogPosts);
    console.log(`✅ Inserted ${blogsResult.length} blog posts\n`);

    // Summary
    console.log('📊 Database Summary:');
    console.log(`   Skills: ${await Skill.countDocuments()}`);
    console.log(`   Certificates: ${await Certificate.countDocuments()}`);
    console.log(`   Blog Posts: ${await BlogPost.countDocuments()}`);
    console.log(`   Projects: ${await Project.countDocuments()}`);
    console.log(`   Contacts: ${await Contact.countDocuments()}`);

    await mongoose.disconnect();
    console.log('\n✅ All data seeded successfully!');
    console.log('\n🎯 Refresh your admin dashboard to see all the data!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedAll();
