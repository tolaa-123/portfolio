const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

async function checkMessages() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const db = mongoose.connection.db;
    const messages = await db.collection('contacts').find({}).toArray();
    
    console.log('📧 CONTACT MESSAGES');
    console.log('═'.repeat(60));
    console.log(`Total Messages: ${messages.length}\n`);
    
    if (messages.length === 0) {
      console.log('❌ No messages found in database');
      console.log('\n💡 TIP: Submit a test message from the contact form on your homepage');
      console.log('   URL: http://localhost:3000/#contact');
    } else {
      messages.forEach((msg, index) => {
        console.log(`${index + 1}. From: ${msg.name} <${msg.email}>`);
        console.log(`   Subject: ${msg.subject || 'N/A'}`);
        console.log(`   Message: ${msg.message.substring(0, 100)}${msg.message.length > 100 ? '...' : ''}`);
        console.log(`   Date: ${new Date(msg.createdAt).toLocaleString()}`);
        console.log(`   Status: ${msg.read ? '✓ Read' : '✉ Unread'}`);
        console.log();
      });
    }

    console.log('═'.repeat(60));
    console.log('\n📍 Where to View Messages:');
    console.log('   1. Admin Dashboard: http://localhost:3000/admin/dashboard');
    console.log('   2. Click "View Messages" card');
    console.log('   3. Or direct URL: http://localhost:3000/admin/dashboard/messages');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

checkMessages();
