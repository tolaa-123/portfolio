const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  createdAt: Date
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function updateAdminEmail() {
  try {
    console.log('\n🔧 Updating admin email...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Find current admin
    const oldAdmin = await User.findOne({ role: 'admin' });
    
    if (oldAdmin) {
      console.log(`📧 Current admin email: ${oldAdmin.email}\n`);
      
      // Update to new email
      const newEmail = 'derejeayele292@gmail.com';
      const newPassword = 'admin123';
      
      // Hash the password
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      
      await User.updateOne(
        { role: 'admin' },
        {
          $set: {
            name: 'Dereje Ayele',
            email: newEmail,
            password: hashedPassword
          }
        }
      );
      
      console.log('✅ Admin email updated successfully!\n');
      console.log('📊 New Admin Credentials:\n');
      console.log(`   Email: ${newEmail}`);
      console.log(`   Password: ${newPassword}`);
      console.log(`   Login URL: http://localhost:3000/admin/login\n`);
      
    } else {
      // Create new admin if doesn't exist
      console.log('⚠️  No admin found. Creating new admin...\n');
      
      const newEmail = 'derejeayele292@gmail.com';
      const newPassword = 'admin123';
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      
      await User.create({
        name: 'Dereje Ayele',
        email: newEmail,
        password: hashedPassword,
        role: 'admin',
        createdAt: new Date()
      });
      
      console.log('✅ Admin created successfully!\n');
      console.log('📊 Admin Credentials:\n');
      console.log(`   Email: ${newEmail}`);
      console.log(`   Password: ${newPassword}`);
      console.log(`   Login URL: http://localhost:3000/admin/login\n`);
    }

    // Verify
    const admin = await User.findOne({ role: 'admin' });
    console.log('🔍 Verification:\n');
    console.log(`   Name: ${admin.name}`);
    console.log(`   Email: ${admin.email}`);
    console.log(`   Role: ${admin.role}\n`);

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

updateAdminEmail();
