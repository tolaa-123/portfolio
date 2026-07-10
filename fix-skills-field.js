require('dotenv').config()
const mongoose = require('mongoose')

async function fixSkills() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected!')

    const Skill = mongoose.model('Skill', new mongoose.Schema({}, { strict: false }))
    
    // Get all skills
    const skills = await Skill.find({})
    console.log(`Found ${skills.length} skills`)

    // Update each skill to use 'level' instead of 'proficiency'
    for (const skill of skills) {
      if (skill.proficiency && !skill.level) {
        await Skill.updateOne(
          { _id: skill._id },
          { 
            $set: { level: skill.proficiency },
            $unset: { proficiency: "" }
          }
        )
        console.log(`✅ Updated ${skill.name}: proficiency -> level`)
      } else if (!skill.level) {
        await Skill.updateOne(
          { _id: skill._id },
          { $set: { level: 80 } }
        )
        console.log(`✅ Set default level for ${skill.name}`)
      }
    }

    console.log('✅ All skills updated!')
    await mongoose.disconnect()
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

fixSkills()
