const mongoose = require('mongoose');
require('dotenv').config();

const CertificateSchema = new mongoose.Schema({
  title: String,
  issuer: String,
  date: String,
  credentialId: String,
  credentialUrl: String,
  image: String,
  skills: [String],
  order: Number
});

const Certificate = mongoose.models.Certificate || mongoose.model('Certificate', CertificateSchema);

async function fixCertificateURLs() {
  try {
    console.log('\n🔧 Updating certificate URLs for dual-button setup...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Update the certificate so:
    // - credentialUrl points to PDF (for "View Certificate" button)
    // - credentialId is used to build Udacity verification URL (for "Verify on Udacity" button)
    const result = await Certificate.updateOne(
      { issuer: 'Udacity' },
      {
        $set: {
          credentialUrl: '/udacity certificate (2).pdf', // PDF for viewing
          image: '/udacity certificate (2).pdf'
        }
      }
    );

    console.log(`✅ Updated ${result.modifiedCount} certificate(s)\n`);

    // Verify
    const cert = await Certificate.findOne({ issuer: 'Udacity' });
    console.log('📊 Certificate URLs:\n');
    console.log(`   View Certificate URL: ${cert.credentialUrl}`);
    console.log(`   Credential ID: ${cert.credentialId}`);
    console.log(`   Verification URL (built from ID): https://www.udacity.com/certificate/${cert.credentialId}`);
    
    console.log('\n🎉 Certificate configured for dual buttons!\n');
    console.log('📋 Button Behavior:');
    console.log('   1. "View Certificate" → Opens PDF in new tab');
    console.log('   2. "Verify on Udacity" → Opens Udacity verification page\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

fixCertificateURLs();
