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

async function updateCertificate() {
  try {
    console.log('\n🔧 Updating certificate with correct data...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Delete existing certificate
    await Certificate.deleteMany({});
    console.log('🗑️  Deleted old certificate\n');

    // Add certificate with correct data from the image
    const certificate = {
      title: 'Programming Fundamentals Nanodegree',
      issuer: 'Udacity',
      date: '2025-10-09', // October 9, 2025
      credentialId: 'e/d7887c74-76aa-1ffc-9bd8-877871aa44c',
      credentialUrl: 'https://www.udacity.com/certificate/e/d7887c74-76aa-1ffc-9bd8-877871aa44c',
      image: '/udacity certificate (2).pdf',
      skills: [
        'Programming Fundamentals',
        'Python',
        'JavaScript',
        'Problem Solving',
        'Software Development'
      ],
      order: 1
    };

    await Certificate.create(certificate);
    console.log('✅ Certificate added successfully!\n');

    // Verify
    const updated = await Certificate.find({});
    console.log('📊 Certificate Details:\n');
    updated.forEach((cert) => {
      console.log(`   Title: ${cert.title}`);
      console.log(`   Issuer: ${cert.issuer}`);
      console.log(`   Date: ${cert.date}`);
      console.log(`   Credential ID: ${cert.credentialId}`);
      console.log(`   Verification URL: ${cert.credentialUrl}`);
      console.log(`   Skills: ${cert.skills.join(', ')}`);
    });

    console.log('\n🎉 Certificate updated with correct data from your PDF!\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

updateCertificate();
