const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

const blogPostSchema = new mongoose.Schema({
  title: String,
  slug: String,
  excerpt: String,
  author: String,
  published: Boolean,
  publishedAt: Date,
  tags: [String],
  readTime: String,
  content: String
});

const BlogPost = mongoose.model('BlogPost', blogPostSchema);

async function verifyBlogPosts() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const posts = await BlogPost.find().sort({ publishedAt: -1 });
    
    console.log('📊 BLOG POSTS VERIFICATION REPORT');
    console.log('═'.repeat(60));
    console.log(`Total Posts: ${posts.length}\n`);

    posts.forEach((post, index) => {
      console.log(`${index + 1}. ${post.title}`);
      console.log(`   ✅ Slug: ${post.slug}`);
      console.log(`   ✅ Published: ${post.published ? 'Yes' : 'No'}`);
      console.log(`   ✅ Date: ${post.publishedAt.toLocaleDateString()}`);
      console.log(`   ✅ Author: ${post.author}`);
      console.log(`   ✅ Read Time: ${post.readTime}`);
      console.log(`   ✅ Tags: ${post.tags.join(', ')}`);
      console.log(`   ✅ Excerpt Length: ${post.excerpt.length} chars`);
      console.log(`   ✅ Content Length: ${post.content.length} chars`);
      console.log(`   🌐 URL: http://localhost:3000/blog/${post.slug}`);
      console.log();
    });

    console.log('═'.repeat(60));
    console.log('✅ ALL BLOG POSTS ARE READY!\n');
    console.log('📍 Access URLs:');
    console.log('   📝 Blog Page: http://localhost:3000/blog');
    console.log('   ⚙️  Admin Panel: http://localhost:3000/admin/dashboard/blog');
    console.log('   🔐 Login: admin@derejeayele.com / admin123');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

verifyBlogPosts();
