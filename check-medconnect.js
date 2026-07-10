const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  technologies: [String],
  category: String
});

const Project = mongoose.model('Project', projectSchema);

async function checkMedConnect() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const medConnect = await Project.findOne({ title: /med.*connect/i });
    
    if (medConnect) {
      console.log('📋 Med-Connect Project Details:');
      console.log('═'.repeat(60));
      console.log(`Title: ${medConnect.title}`);
      console.log(`Description: ${medConnect.description}`);
      console.log(`Category: ${medConnect.category}`);
      console.log(`\nTechnologies:`);
      medConnect.technologies.forEach((tech, index) => {
        console.log(`  ${index + 1}. ${tech}`);
      });
    } else {
      console.log('❌ Med-Connect project not found');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

checkMedConnect();
