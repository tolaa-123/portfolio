require('dotenv').config()
const mongoose = require('mongoose')

async function verifySkills() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    
    const Skill = mongoose.model('Skill', new mongoose.Schema({}, { strict: false }))
    const skills = await Skill.find({}).sort({ category: 1, order: 1 })
    
    console.log(`\n✅ Found ${skills.length} skills:\n`)
    
    let currentCategory = ''
    for (const skill of skills) {
      if (skill.category !== currentCategory) {
        currentCategory = skill.category
        console.log(`\n📁 ${currentCategory}:`)
      }
      console.log(`  ${skill.icon || '•'} ${skill.name} - ${skill.level || skill.proficiency || 80}%`)
    }
    
    await mongoose.disconnect()
  } catch (error) {
    console.error('❌ Error:', error.message)
  }
}

verifySkills()
