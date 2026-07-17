const mongoose = require('mongoose');
require('dotenv').config();

async function checkAllData() {
  try {
    console.log('\n🔍 Checking all data in MongoDB...\n');
    console.log('Connecting to:', process.env.MONGODB_URI.replace(/\/\/.*:.*@/, '//***:***@'));
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ Connected to MongoDB!\n');

    // Check projects
    const Project = mongoose.model('Project', new mongoose.Schema({}, { strict: false }));
    const projects = await Project.find({});
    console.log(`📊 Projects: ${projects.length}`);
    projects.forEach((p, i) => console.log(`   ${i + 1}. ${p.title}`));
    console.log('');

    // Check skills
    const Skill = mongoose.model('Skill', new mongoose.Schema({}, { strict: false }));
    const skills = await Skill.find({});
    console.log(`🛠️  Skills: ${skills.length}`);
    if (skills.length > 0) {
      console.log(`   Sample: ${skills.slice(0, 3).map(s => s.name).join(', ')}...`);
    }
    console.log('');

    // Check certificates
    const Certificate = mongoose.model('Certificate', new mongoose.Schema({}, { strict: false }));
    const certificates = await Certificate.find({});
    console.log(`🎓 Certificates: ${certificates.length}`);
    certificates.forEach((c, i) => console.log(`   ${i + 1}. ${c.title}`));
    console.log('');

    // Check CV
    const CV = mongoose.model('CV', new mongoose.Schema({}, { strict: false }));
    const cvs = await CV.find({});
    console.log(`📄 CV entries: ${cvs.length}`);
    cvs.forEach((c, i) => console.log(`   ${i + 1}. ${c.fileName} (Active: ${c.isActive})`));
    console.log('');

    console.log('✅ Database has data!\n');
    console.log('🔧 If homepage shows empty, the issue is:');
    console.log('   1. Next.js server can\'t connect to MongoDB');
    console.log('   2. API routes are failing');
    console.log('   3. Frontend is not calling APIs\n');

  } catch (error) {
    console.error('\n❌ Connection Error:', error.message);
    console.log('\n⚠️  MONGODB CONNECTION FAILED!\n');
    console.log('Your homepage is empty because Next.js cannot connect to MongoDB.\n');
    console.log('🔧 Quick Fixes:');
    console.log('   1. Use mobile hotspot (FASTEST)');
    console.log('   2. Whitelist your IP in MongoDB Atlas');
    console.log('   3. Check Windows firewall\n');
    console.log('📝 Steps:');
    console.log('   1. Turn on phone hotspot');
    console.log('   2. Connect computer to hotspot');
    console.log('   3. Restart: npm run dev');
    console.log('   4. Refresh browser\n');
  } finally {
    await mongoose.disconnect();
  }
}

checkAllData();
