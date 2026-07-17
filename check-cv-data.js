const mongoose = require('mongoose');
require('dotenv').config();

const CVSchema = new mongoose.Schema({
  type: String,
  company: String,
  position: String,
  institution: String,
  degree: String,
  field: String,
  startDate: String,
  endDate: String,
  current: Boolean,
  description: String,
  achievements: [String],
  technologies: [String],
  order: Number
});

const CV = mongoose.models.CV || mongoose.model('CV', CVSchema);

async function checkCV() {
  try {
    console.log('\n🔍 Checking CV data...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    const cvEntries = await CV.find({}).sort({ order: 1 });
    
    console.log(`📊 Found ${cvEntries.length} CV entries:\n`);

    const experiences = cvEntries.filter(cv => cv.type === 'experience');
    const education = cvEntries.filter(cv => cv.type === 'education');

    if (experiences.length > 0) {
      console.log('💼 WORK EXPERIENCE:\n');
      experiences.forEach((exp, idx) => {
        console.log(`${idx + 1}. ${exp.position} at ${exp.company}`);
        console.log(`   Period: ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}`);
        console.log(`   Description: ${exp.description?.substring(0, 100)}...`);
        console.log('');
      });
    }

    if (education.length > 0) {
      console.log('🎓 EDUCATION:\n');
      education.forEach((edu, idx) => {
        console.log(`${idx + 1}. ${edu.degree} - ${edu.field}`);
        console.log(`   Institution: ${edu.institution}`);
        console.log(`   Period: ${edu.startDate} - ${edu.current ? 'Present' : edu.endDate}`);
        console.log('');
      });
    }

    console.log('💡 To update with your real CV data:');
    console.log('   - Go to http://localhost:3000/admin/dashboard/cv');
    console.log('   - Edit each entry with your actual information');
    console.log('   - Or delete fake entries and add your real ones\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

checkCV();
