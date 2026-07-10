const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

const blogPostSchema = new mongoose.Schema({
  title: String,
  slug: String,
  tags: [String],
  content: String
});

const BlogPost = mongoose.model('BlogPost', blogPostSchema);

async function updateMedConnectTags() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Update tags for Med-Connect blog post
    const result = await BlogPost.updateOne(
      { slug: 'medconnect-healthcare-patient-management-system' },
      {
        $set: {
          tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Healthcare', 'Medical Software', 'Security', 'RBAC', 'Database Design', 'Web Development', 'TypeScript']
        }
      }
    );

    if (result.matchedCount > 0) {
      console.log('✅ Updated Med-Connect blog post tags');
      
      const post = await BlogPost.findOne({ slug: 'medconnect-healthcare-patient-management-system' });
      console.log('\n📋 Updated Tags:');
      post.tags.forEach((tag, index) => {
        console.log(`   ${index + 1}. ${tag}`);
      });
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

updateMedConnectTags();
