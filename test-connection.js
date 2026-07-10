require('dotenv').config()
const mongoose = require('mongoose')

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...')
    console.log('URI:', process.env.MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'))
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    })
    
    console.log('✅ MongoDB connected successfully!')
    
    // Test fetching skills
    const Skill = mongoose.model('Skill', new mongoose.Schema({}, { strict: false }))
    const skills = await Skill.find({}).limit(5)
    console.log(`Found ${skills.length} skills`)
    
    await mongoose.disconnect()
    console.log('✅ Test completed!')
  } catch (error) {
    console.error('❌ Connection failed:', error.message)
    process.exit(1)
  }
}

testConnection()
