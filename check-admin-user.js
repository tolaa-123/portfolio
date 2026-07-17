const mongoose = require('mongoose');
require('dotenv').config();

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  createdAt: Date
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function checkAdmin() {
  try {
    console.log('\n🔍 Checking admin user...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    const admin = await User.findOne({ role: 'admin' });
    
    if (admin) {
      console.log('📊 Admin User Found:\n');
      console.log(`   Name: ${admin.name}`);
      console.log(`   Email: ${admin.email}`);
      console.log(`   Role: ${admin.role}`);
      console.log(`   Created: ${admin.createdAt}\n`);
      
      const expectedEmail = 'derejeayele292@gmail.com';
      if (admin.email === expectedEmail) {
        console.log('✅ Admin email is correct!\n');
        console.log('🔐 Login Credentials:\n');
        console.log(`   Email: ${admin.email}`);
        console.log(`   Password: admin123`);
        console.log(`   URL: http://localhost:3000/admin/login\n`);
      } else {
        console.log(`⚠️  Admin email is: ${admin.email}`);
        console.log(`   Expected: ${expectedEmail}`);
        console.log(`\n   Run: node update-admin-email.js to fix\n`);
      }
    } else {
      console.log('❌ No admin user found in database!\n');
      console.log('💡 To create admin user, run:\n');
      console.log('   node update-admin-email.js\n');
    }

    // Check all users
    const allUsers = await User.find({});
    console.log(`📊 Total users in database: ${allUsers.length}\n`);
    
    if (allUsers.length > 1) {
      console.log('Other users:\n');
      allUsers.forEach((user, idx) => {
        if (user.role !== 'admin') {
          console.log(`${idx + 1}. ${user.email} (${user.role})`);
        }
      });
      console.log('');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    
    if (error.name === 'MongoServerSelectionError') {
      console.log('\n⚠️  MONGODB CONNECTION FAILED!\n');
      console.log('🔧 Solutions:');
      console.log('   1. Try mobile hotspot');
      console.log('   2. Whitelist your IP in MongoDB Atlas');
      console.log('   3. Check your internet connection');
      console.log('   4. See MONGODB-CONNECTION-FIX.md for details\n');
    }
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

checkAdmin();
