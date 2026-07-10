require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

UserSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function testLogin() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    
    if (!MONGODB_URI) {
      console.error('❌ MONGODB_URI not found');
      process.exit(1);
    }

    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Find admin user
    const adminEmail = 'admin@derejeayele.com';
    const testPassword = 'admin123';

    console.log(`🔍 Looking for user: ${adminEmail}`);
    const user = await User.findOne({ email: adminEmail });

    if (!user) {
      console.error('❌ No user found with email:', adminEmail);
      console.log('\n💡 Run this command to create admin:');
      console.log('   node scripts/create-admin.js');
      process.exit(1);
    }

    console.log('✅ User found:');
    console.log('   Email:', user.email);
    console.log('   Name:', user.name);
    console.log('   Role:', user.role);
    console.log('   Created:', user.createdAt);
    
    // Test password
    console.log(`\n🔐 Testing password: "${testPassword}"`);
    const isValid = await user.comparePassword(testPassword);
    
    if (isValid) {
      console.log('✅ Password is CORRECT!');
      console.log('\n🎉 Login should work!');
    } else {
      console.log('❌ Password is INCORRECT!');
      console.log('\n💡 Run this to reset password:');
      console.log('   node scripts/create-admin.js');
    }

    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testLogin();
