const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

const blogPostSchema = new mongoose.Schema({
  title: String,
  slug: String,
  content: String,
  tags: [String],
  excerpt: String
});

const BlogPost = mongoose.model('BlogPost', blogPostSchema);

async function updateMedConnectContent() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Read updated content
    const updatedContent = fs.readFileSync(
      path.join(__dirname, 'blog-posts/03-med-connect-healthcare-platform.md'),
      'utf8'
    );

    // Update the blog post
    const result = await BlogPost.updateOne(
      { slug: 'medconnect-healthcare-patient-management-system' },
      {
        $set: {
          content: updatedContent,
          tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Healthcare', 'Medical Software', 'Security', 'RBAC', 'Database Design', 'Web Development', 'TypeScript'],
          excerpt: 'Designing and building a secure healthcare platform connecting patients, doctors, and pharmacies using Next.js, PostgreSQL, and TypeScript. Learn about RBAC, data encryption, and healthcare software best practices.'
        }
      }
    );

    if (result.matchedCount > 0) {
      console.log('✅ Updated Med-Connect blog post');
      console.log(`   Modified: ${result.modifiedCount} document`);
      console.log(`   Content length: ${updatedContent.length} characters`);
      console.log('\n📋 Updated Details:');
      console.log('   Tech Stack: Next.js, Node.js, PostgreSQL, PostGIS, TypeScript, Prisma');
      console.log('   Database: PostgreSQL (not MySQL/Laravel)');
      console.log('   Code Examples: TypeScript (not PHP)');
    } else {
      console.log('❌ Med-Connect blog post not found');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
  }
}

updateMedConnectContent();
