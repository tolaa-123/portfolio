const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

async function testContactSave() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected!\n');

    // Define Contact schema inline
    const contactSchema = new mongoose.Schema({
      name: String,
      email: String,
      subject: String,
      message: String,
      read: { type: Boolean, default: false },
      createdAt: { type: Date, default: Date.now }
    });

    const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

    // Test creating a contact
    console.log('📝 Creating test contact...');
    const testContact = await Contact.create({
      name: 'Direct Test User',
      email: 'directtest@example.com',
      subject: 'Direct Test',
      message: 'Testing direct database save',
      read: false
    });

    console.log('✅ Contact created successfully!');
    console.log('   ID:', testContact._id);
    console.log('   Name:', testContact.name);
    console.log('   Email:', testContact.email);
    console.log('\n📍 View in Admin: http://localhost:3000/admin/dashboard/messages');

    // Count total contacts
    const count = await Contact.countDocuments();
    console.log(`\n📊 Total contacts in database: ${count}`);

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Disconnected');
  }
}

testContactSave();
