require('dotenv').config();
const mongoose = require('mongoose');

async function testConnection() {
  const uri = process.env.MONGODB_URI;
  
  console.log('Testing MongoDB connection...');
  console.log('URI:', uri?.replace(/:[^:@]+@/, ':****@')); // Hide password
  
  try {
    await mongoose.connect(uri);
    console.log('✅ Successfully connected to MongoDB!');
    await mongoose.disconnect();
    console.log('✅ Disconnected successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    if (error.message.includes('bad auth')) {
      console.log('\n⚠️  Authentication failed. Please check:');
      console.log('1. Username is correct: derejeayele292_db_user');
      console.log('2. Password is correct and recently updated');
      console.log('3. Go to MongoDB Atlas → Database Access');
      console.log('4. Click Edit on your user and reset password');
      console.log('5. Copy the NEW password carefully');
    }
    
    if (error.message.includes('IP')) {
      console.log('\n⚠️  IP Address issue. Please check:');
      console.log('1. Go to MongoDB Atlas → Network Access');
      console.log('2. Click "Add IP Address"');
      console.log('3. Choose "Allow Access from Anywhere" (0.0.0.0/0)');
      console.log('4. Or add your current IP address');
    }
    
    process.exit(1);
  }
}

testConnection();
