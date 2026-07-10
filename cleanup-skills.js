require('dotenv').config()
const mongoose = require('mongoose')

async function cleanupSkills() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected!')

    const db = mongoose.connection.db
    const collection = db.collection('skills')
    
    // Get all skills
    const skills = await collection.find({}).toArray()
    console.log(`\nFound ${skills.length} skills`)

    // Remove proficiency field from all documents
    const result = await collection.updateMany(
      { proficiency: { $exists: true } },
      { $unset: { proficiency: "" } }
    )
    
    console.log(`✅ Removed proficiency field from ${result.modifiedCount} documents`)

    // Verify cleanup
    const verifySkills = await collection.find({}).limit(3).toArray()
    console.log('\nSample skills after cleanup:')
    verifySkills.forEach(skill => {
      console.log(`  ${skill.name}:`, {
        level: skill.level,
        proficiency: skill.proficiency,
        hasLevel: 'level' in skill,
        hasProficiency: 'proficiency' in skill
      })
    })

    await mongoose.disconnect()
    console.log('\n✅ Cleanup completed!')
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

cleanupSkills()
