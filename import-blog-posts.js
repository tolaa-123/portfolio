const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// MongoDB Connection
const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

// Blog Post Schema
const blogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  excerpt: { type: String, required: true },
  author: { type: String, default: 'Dereje Ayele' },
  published: { type: Boolean, default: true },
  publishedAt: { type: Date, default: Date.now },
  tags: [String],
  readTime: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const BlogPost = mongoose.model('BlogPost', blogPostSchema);

// Blog posts data
const blogPosts = [
  {
    title: 'Building a Full-Stack Portfolio Admin Panel with Next.js and MongoDB',
    slug: 'building-fullstack-portfolio-admin-panel',
    excerpt: 'Learn how I built a production-ready admin panel for my portfolio using Next.js 15, MongoDB, and TypeScript. Complete with authentication, CRUD operations, and 27 API endpoints.',
    content: fs.readFileSync(path.join(__dirname, 'blog-posts/01-portfolio-admin-panel.md'), 'utf8'),
    tags: ['Next.js', 'TypeScript', 'MongoDB', 'Full-Stack', 'React', 'Web Development', 'Admin Panel', 'CMS', 'NextAuth'],
    readTime: '15 min read',
    author: 'Dereje Ayele',
    published: true,
    publishedAt: new Date('2025-01-08')
  },
  {
    title: 'ATM Simulation System: Building Multi-Language Banking Software in JavaScript',
    slug: 'atm-simulation-multi-language-banking-software',
    excerpt: 'Building a realistic ATM simulation with multi-language support (Amharic, English, Afaan Oromo). Learn about state management, security, and internationalization.',
    content: fs.readFileSync(path.join(__dirname, 'blog-posts/02-atm-simulation-system.md'), 'utf8'),
    tags: ['JavaScript', 'ATM', 'Banking Software', 'Multi-Language', 'i18n', 'Web Development', 'User Experience', 'Security'],
    readTime: '12 min read',
    author: 'Dereje Ayele',
    published: true,
    publishedAt: new Date('2025-01-05')
  },
  {
    title: 'Med-Connect Healthcare Platform: Building a Secure Patient Management System',
    slug: 'medconnect-healthcare-patient-management-system',
    excerpt: 'Designing and building a secure healthcare platform connecting patients, doctors, and pharmacies. Learn about RBAC, data encryption, and healthcare software best practices.',
    content: fs.readFileSync(path.join(__dirname, 'blog-posts/03-med-connect-healthcare-platform.md'), 'utf8'),
    tags: ['Laravel', 'PHP', 'Healthcare', 'Medical Software', 'Security', 'RBAC', 'Database Design', 'Web Development'],
    readTime: '18 min read',
    author: 'Dereje Ayele',
    published: true,
    publishedAt: new Date('2025-01-02')
  }
];

async function importBlogPosts() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Clear existing blog posts (optional - comment out if you want to keep existing)
    console.log('🗑️  Clearing existing blog posts...');
    await BlogPost.deleteMany({});
    console.log('✅ Cleared existing blog posts\n');

    // Insert new blog posts
    console.log('📝 Importing blog posts...\n');
    
    for (let i = 0; i < blogPosts.length; i++) {
      const post = blogPosts[i];
      
      try {
        const created = await BlogPost.create(post);
        console.log(`✅ [${i + 1}/3] Imported: "${created.title}"`);
        console.log(`   📌 Slug: ${created.slug}`);
        console.log(`   📅 Published: ${created.publishedAt.toLocaleDateString()}`);
        console.log(`   🏷️  Tags: ${created.tags.join(', ')}`);
        console.log(`   📖 Read Time: ${created.readTime}`);
        console.log();
      } catch (error) {
        console.error(`❌ Failed to import "${post.title}":`, error.message);
      }
    }

    // Verify import
    console.log('\n🔍 Verifying import...');
    const count = await BlogPost.countDocuments();
    console.log(`✅ Total blog posts in database: ${count}\n`);

    if (count > 0) {
      console.log('📋 Blog Posts Summary:');
      const posts = await BlogPost.find().select('title slug published publishedAt').sort({ publishedAt: -1 });
      posts.forEach((post, index) => {
        console.log(`   ${index + 1}. ${post.title}`);
        console.log(`      URL: /blog/${post.slug}`);
        console.log(`      Status: ${post.published ? '✅ Published' : '⏸️  Draft'}`);
        console.log();
      });
    }

    console.log('🎉 Blog posts imported successfully!');
    console.log('\n📍 Next Steps:');
    console.log('   1. Visit: http://localhost:3000/blog');
    console.log('   2. Admin Panel: http://localhost:3000/admin/dashboard/blog');
    console.log('   3. Check each blog post is displaying correctly');
    
  } catch (error) {
    console.error('❌ Error importing blog posts:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the import
importBlogPosts();
