const mongoose = require('mongoose');
require('dotenv').config();

const ProjectSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  longDescription: String,
  technologies: [String],
  github: String,
  demo: String,
  image: String,
  images: [String],
  featured: Boolean,
  order: Number
});

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);

async function updateATMImages() {
  try {
    console.log('\n🖼️  Updating ATM project images...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Update ATM project with new images
    // Change the number of images based on how many you added
    const images = [
      '/projects/atm-1.png',
      '/projects/atm-2.png',
      '/projects/atm-3.png',
      '/projects/atm-4.png',  // Comment out if you don't have this
      '/projects/atm-5.png'   // Comment out if you don't have this
    ];

    const result = await Project.updateOne(
      { title: 'ATM Simulation System' },
      {
        $set: {
          image: images[0],  // Main image
          images: images     // All images for carousel
        }
      }
    );

    if (result.modifiedCount > 0) {
      console.log('✅ ATM project images updated!\n');
    } else {
      console.log('⚠️  No changes made. Project might not exist or images already set.\n');
    }

    // Verify
    const atmProject = await Project.findOne({ title: 'ATM Simulation System' });
    
    if (atmProject) {
      console.log('📊 ATM Project Images:\n');
      console.log(`   Main Image: ${atmProject.image}`);
      console.log(`   Total Images: ${atmProject.images.length}\n`);
      console.log('   All Images:');
      atmProject.images.forEach((img, idx) => {
        console.log(`   ${idx + 1}. ${img}`);
      });
      console.log('');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

updateATMImages();
