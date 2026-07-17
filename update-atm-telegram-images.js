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

async function updateProjectImages() {
  try {
    console.log('\n🖼️  Updating project images...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Update ATM project with 3 images
    console.log('📱 Updating ATM Simulation System...');
    const atmImages = [
      '/projects/atm-1.png',
      '/projects/atm-2.png',
      '/projects/atm-3.png'
    ];

    await Project.updateOne(
      { title: 'ATM Simulation System' },
      {
        $set: {
          image: atmImages[0],
          images: atmImages
        }
      }
    );
    console.log('✅ ATM images updated (3 images)\n');

    // Update Telegram Bot project with 3 images
    console.log('🤖 Updating Telegram Download Bot...');
    const telegramImages = [
      '/projects/telegram-1.png',
      '/projects/telegram-2.png',
      '/projects/telegram-3.png'
    ];

    await Project.updateOne(
      { title: 'Telegram Download Bot' },
      {
        $set: {
          image: telegramImages[0],
          images: telegramImages
        }
      }
    );
    console.log('✅ Telegram bot images updated (3 images)\n');

    // Verify both projects
    console.log('📊 Verification:\n');
    
    const atmProject = await Project.findOne({ title: 'ATM Simulation System' });
    if (atmProject) {
      console.log('ATM Simulation System:');
      console.log(`   Main: ${atmProject.image}`);
      console.log(`   Total: ${atmProject.images.length} images`);
      atmProject.images.forEach((img, idx) => {
        console.log(`   ${idx + 1}. ${img}`);
      });
      console.log('');
    }

    const telegramProject = await Project.findOne({ title: 'Telegram Download Bot' });
    if (telegramProject) {
      console.log('Telegram Download Bot:');
      console.log(`   Main: ${telegramProject.image}`);
      console.log(`   Total: ${telegramProject.images.length} images`);
      telegramProject.images.forEach((img, idx) => {
        console.log(`   ${idx + 1}. ${img}`);
      });
      console.log('');
    }

    console.log('🎉 All project images updated successfully!\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

updateProjectImages();
