const mongoose = require('mongoose');
require('dotenv').config();

const SkillSchema = new mongoose.Schema({
  name: String,
  category: String,
  level: Number,
  icon: String,
  order: Number
});

const Skill = mongoose.models.Skill || mongoose.model('Skill', SkillSchema);

async function checkSkills() {
  try {
    console.log('\n🔍 Connecting to MongoDB...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected!\n');

    const skills = await Skill.find({}).sort({ category: 1, order: 1 });
    
    console.log(`📊 Found ${skills.length} skills in database:\n`);
    
    const categories = {};
    skills.forEach(skill => {
      if (!categories[skill.category]) {
        categories[skill.category] = [];
      }
      categories[skill.category].push(skill);
    });

    Object.keys(categories).forEach(category => {
      console.log(`\n📁 ${category}:`);
      categories[category].forEach(skill => {
        console.log(`   - ${skill.name}: ${skill.level}% ${skill.icon || ''}`);
      });
    });

    if (skills.length === 0) {
      console.log('\n⚠️  NO SKILLS FOUND IN DATABASE!');
      console.log('\nPlease provide the skills from your live website:');
      console.log('- Go to http://localhost:3000');
      console.log('- Look at the Skills section');
      console.log('- Tell me what skills and percentages you see');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    
    if (error.name === 'MongoServerSelectionError') {
      console.log('\n⚠️  MONGODB CONNECTION FAILED!');
      console.log('\n🔧 How to fix:');
      console.log('   1. Try mobile hotspot instead of WiFi');
      console.log('   2. Whitelist your IP in MongoDB Atlas');
      console.log('   3. Check Windows firewall');
      console.log('   4. Try: ping ac-0upmatd-shard-00-00.vk9qbac.mongodb.net');
    }
  } finally {
    await mongoose.disconnect();
  }
}

checkSkills();
