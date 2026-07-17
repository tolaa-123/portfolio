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

async function fixSkills() {
  try {
    console.log('\n🔧 Fixing skills data...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Professional skills data with proper levels
    const skillsData = [
      // Frontend
      { name: 'Next.js', category: 'Frontend', level: 95, icon: '⚛️', order: 1 },
      { name: 'React', category: 'Frontend', level: 95, icon: '⚛️', order: 2 },
      { name: 'TypeScript', category: 'Frontend', level: 90, icon: '📘', order: 3 },
      { name: 'JavaScript', category: 'Frontend', level: 95, icon: '📜', order: 4 },
      { name: 'Tailwind CSS', category: 'Frontend', level: 90, icon: '🎨', order: 5 },

      // Backend
      { name: 'Node.js', category: 'Backend', level: 90, icon: '🟢', order: 1 },
      { name: 'Express.js', category: 'Backend', level: 85, icon: '🚀', order: 2 },
      { name: 'Java', category: 'Backend', level: 80, icon: '☕', order: 3 },
      { name: 'Python', category: 'Backend', level: 75, icon: '🐍', order: 4 },
      { name: 'REST API', category: 'Backend', level: 90, icon: '🔌', order: 5 },

      // Database
      { name: 'MongoDB', category: 'Database', level: 90, icon: '🍃', order: 1 },
      { name: 'PostgreSQL', category: 'Database', level: 80, icon: '🐘', order: 2 },
      { name: 'MySQL', category: 'Database', level: 85, icon: '🐬', order: 3 },

      // Tools
      { name: 'Git', category: 'Tools', level: 90, icon: '🔧', order: 1 },
      { name: 'Docker', category: 'Tools', level: 75, icon: '🐳', order: 2 }
    ];

    console.log('🔄 Updating skills with proper levels...\n');

    for (const skillData of skillsData) {
      const result = await Skill.updateOne(
        { name: skillData.name },
        { $set: skillData },
        { upsert: true }
      );
      
      if (result.upsertedCount > 0) {
        console.log(`✨ Created: ${skillData.name} - ${skillData.level}%`);
      } else {
        console.log(`✅ Updated: ${skillData.name} - ${skillData.level}%`);
      }
    }

    console.log('\n🎉 All skills updated successfully!\n');

    // Verify the data
    const skills = await Skill.find({}).sort({ category: 1, order: 1 });
    console.log('📊 Verification - Skills in database:\n');
    
    const categories = {};
    skills.forEach(skill => {
      if (!categories[skill.category]) {
        categories[skill.category] = [];
      }
      categories[skill.category].push(skill);
    });

    Object.keys(categories).sort().forEach(category => {
      console.log(`\n📁 ${category}:`);
      categories[category].forEach(skill => {
        console.log(`   ${skill.icon || '•'} ${skill.name}: ${skill.level}%`);
      });
    });

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB\n');
  }
}

fixSkills();
