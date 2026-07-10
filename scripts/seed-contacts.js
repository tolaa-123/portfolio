require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);

async function seedContacts() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Read contacts from file storage
    const contactsFile = path.join(process.cwd(), 'data', 'contacts.json');
    let fileContacts = [];
    
    if (fs.existsSync(contactsFile)) {
      const fileData = fs.readFileSync(contactsFile, 'utf-8');
      fileContacts = JSON.parse(fileData);
      console.log(`📁 Found ${fileContacts.length} contacts in file storage\n`);
    } else {
      console.log('📁 No contacts file found\n');
    }

    if (fileContacts.length > 0) {
      console.log('📦 Migrating contacts to MongoDB...');
      
      for (const contact of fileContacts) {
        await Contact.findOneAndUpdate(
          { email: contact.email, createdAt: new Date(contact.createdAt) },
          contact,
          { upsert: true, new: true }
        );
      }
      
      console.log(`✅ Successfully migrated ${fileContacts.length} contacts\n`);
    }

    const totalContacts = await Contact.countDocuments();
    console.log(`📊 Total contacts in MongoDB: ${totalContacts}`);

    await mongoose.disconnect();
    console.log('\n✅ Contacts seeded successfully!');
    console.log('\n🎯 Refresh your admin dashboard to see the data!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedContacts();
