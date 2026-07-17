const mongoose = require('mongoose');
require('dotenv').config();

const CVSchema = new mongoose.Schema({
  fileName: String,
  fileUrl: String,
  version: String,
  description: String,
  uploadedAt: Date,
  isActive: Boolean
});

const CV = mongoose.models.CV || mongoose.model('CV', CVSchema);

async function fixCV() {
  try {
    console.log('\n🔍 Fixing CV data...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Check current CVs
    const current = await CV.find({});
    console.log(`📊 Found ${current.length} CV entries currently:\n`);
    current.forEach((cv, idx) => {
      console.log(`${idx + 1}. ${cv.fileName} - Active: ${cv.isActive}`);
    });

    console.log('\n🗑️  Deleting old CV entries...\n');
    await CV.deleteMany({});
    console.log('✅ Deleted all CV entries\n');

    console.log('📝 Adding your real CV...\n');
    
    // Add the real CV
    const realCV = {
      fileName: 'Dereje_Ayele_Red.pdf',
      fileUrl: '/Dereje_Ayele_Red.pdf',
      version: '1.0',
      description: 'Professional CV - Dereje Ayele',
      uploadedAt: new Date(),
      isActive: true
    };

    await CV.create(realCV);
    console.log('✅ Added: Dereje_Ayele_Red.pdf\n');

    // Verify
    const updated = await CV.find({});
    console.log('📊 Verification - CV in database:\n');
    updated.forEach((cv, idx) => {
      console.log(`${idx + 1}. ${cv.fileName}`);
      console.log(`   File URL: ${cv.fileUrl}`);
      console.log(`   Version: ${cv.version}`);
      console.log(`   Active: ${cv.isActive}`);
      console.log(`   Uploaded: ${cv.uploadedAt}\n`);
    });

    console.log('🎉 CV updated successfully!\n');
    console.log('💡 Your CV is now available at:');
    console.log('   - Direct link: http://localhost:3000/Dereje_Ayele_Red.pdf');
    console.log('   - API: http://localhost:3000/api/cv\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

fixCV();
