require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

async function fixAdmin() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ Connected!\n');

    const UserSchema = new mongoose.Schema({
      email: String,
      password: String,
      name: String,
      role: String,
      createdAt: Date
    });

    const User = mongoose.models.User || mongoose.model('User', UserSchema);

    const adminEmail = 'derejeayele292@gmail.com';
    const adminPassword = 'admin123';

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    // Update or create admin
    const result = await User.findOneAndUpdate(
      { email: adminEmail },
      {
        email: adminEmail,
        password: hashedPassword,
        name: 'Dereje Ayele',
        role: 'admin',
        createdAt: new Date()
      },
      { upsert: true, new: true }
    );

    console.log('✅ Admin user updated!');
    console.log('Email:', adminEmail);
    console.log('Password:', adminPassword);
    console.log('\nYou can now login at: http://localhost:3001/admin/login');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

fixAdmin();
