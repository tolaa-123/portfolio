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

async function fixCertificates() {
  try {
    console.log('\n🔍 Checking current certificates...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Check current certificates
    const current = await Certificate.find({});
    console.log(`📊 Found ${current.length} certificates currently:\n`);
    current.forEach((cert, idx) => {
      console.log(`${idx + 1}. ${cert.title} - ${cert.issuer}`);
    });

    console.log('\n🗑️  Deleting fake certificates...\n');
    await Certificate.deleteMany({});
    console.log('✅ Deleted all certificates\n');

    console.log('📝 Adding your real Udacity certificate...\n');
    
    // Add only the real certificate
    const realCertificate = {
      title: 'Full Stack Web Development',
      issuer: 'Udacity',
      date: new Date().toISOString().split('T')[0], // Current date, update if you know the real date
      credentialId: '', // Add if you have one
      credentialUrl: '/udacity certificate (2).pdf',
      image: '/udacity certificate (2).pdf', // Using PDF as the file
      skills: ['Full Stack Development', 'Web Development'],
      order: 1
    };

    await Certificate.create(realCertificate);
    console.log('✅ Added: Full Stack Web Development - Udacity\n');

    // Verify
    const updated = await Certificate.find({});
    console.log('📊 Verification - Certificates in database:\n');
    updated.forEach((cert, idx) => {
      console.log(`${idx + 1}. ${cert.title}`);
      console.log(`   Issuer: ${cert.issuer}`);
      console.log(`   Date: ${cert.date}`);
      console.log(`   File: ${cert.credentialUrl}`);
      console.log(`   Skills: ${cert.skills.join(', ')}\n`);
    });

    console.log('🎉 Certificate updated successfully!\n');
    console.log('💡 If you need to update the certificate date or details:');
    console.log('   - Go to http://localhost:3000/admin/dashboard/certificates');
    console.log('   - Click Edit and update the information\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

fixCertificates();
