const mongoose = require('mongoose');
require('dotenv').config();

const ProjectSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  longDescription: String,
  tech: [String],
  technologies: [String],
  github: String,
  live: String,
  demo: String,
  image: String,
  images: [String],
  featured: Boolean
});

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);

async function checkProjects() {
  try {
    console.log('\n🔍 Checking projects data...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    const projects = await Project.find({});
    
    console.log(`📊 Found ${projects.length} projects:\n`);

    projects.forEach((project, idx) => {
      console.log(`\n${idx + 1}. ${project.title}`);
      console.log(`   Category: ${project.category}`);
      console.log(`   Tech (tech field): ${JSON.stringify(project.tech)}`);
      console.log(`   Tech (technologies field): ${JSON.stringify(project.technologies)}`);
      console.log(`   Featured: ${project.featured}`);
      console.log(`   GitHub: ${project.github}`);
      console.log(`   Live: ${project.live || 'N/A'}`);
    });

    if (projects.length === 0) {
      console.log('\n⚠️  NO PROJECTS FOUND!');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n✅ Done\n');
  }
}

checkProjects();
