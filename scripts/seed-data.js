const mongoose = require('mongoose');
require('dotenv').config();

const ProjectSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  techStack: [String],
  features: [String],
  metrics: [String],
  githubUrl: String,
  liveUrl: String,
  imageUrl: String,
  isFeatured: Boolean,
  order: Number
}, { timestamps: true });

const SkillSchema = new mongoose.Schema({
  name: String,
  category: String,
  proficiency: Number,
  icon: String,
  order: Number
});

const CertificateSchema = new mongoose.Schema({
  title: String,
  issuer: String,
  date: Date,
  credentialUrl: String,
  imageUrl: String,
  order: Number
});

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
const Skill = mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
const Certificate = mongoose.models.Certificate || mongoose.model('Certificate', CertificateSchema);

async function seedData() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Seed Projects
    console.log('📝 Seeding projects...');
    await Project.deleteMany({});
    await Project.insertMany([
      {
        title: 'Med-Connect',
        category: 'Healthcare SaaS Platform',
        description: 'Production-ready healthcare platform connecting patients, doctors, pharmacists, and administrators.',
        techStack: ['Next.js 14', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'PostGIS', 'JWT', 'Chapa', 'Nodemailer'],
        features: [
          'Digital prescriptions',
          'QR verification',
          'Pharmacy inventory management',
          'Appointment booking',
          'Chapa payments',
          'Pharmacy location search',
          'SMS notifications',
          'Email notifications',
          'Role management',
          'Admin verification workflows'
        ],
        metrics: ['Multi-role architecture', 'Production deployment ready', 'PostgreSQL + PostGIS', 'Secure payment processing'],
        githubUrl: 'https://github.com/tolaa-123/Med-Connect-system',
        isFeatured: true,
        order: 1
      },
      {
        title: 'FurnitureERP',
        category: 'Enterprise Resource Planning',
        description: 'Comprehensive ERP system for furniture manufacturing companies.',
        techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'Nginx'],
        features: ['Payroll', 'Attendance', 'Inventory', 'Production', 'Supplier Payments', 'Reporting', 'Financial Analytics'],
        metrics: ['15,000+ lines of code', '20+ database tables', '50+ features', '6 months development'],
        githubUrl: 'https://github.com/tolaa-123/furniture-management-sys-',
        isFeatured: false,
        order: 2
      },
      {
        title: 'Telegram Download Bot',
        category: 'Telegram Bot',
        description: 'Feature-rich Telegram bot for downloading and converting media files.',
        techStack: ['Python', 'Telegram API', 'FFmpeg', 'SQLite'],
        features: ['Video download', 'Audio conversion', 'PDF conversion', 'Compression', 'Statistics', 'Favorites'],
        metrics: ['Multi-format support', 'Fast processing', 'User-friendly'],
        githubUrl: 'https://github.com/tolaa-123/telegram-download-bots',
        isFeatured: false,
        order: 3
      }
    ]);
    console.log('✅ Projects seeded');

    // Seed Skills
    console.log('📝 Seeding skills...');
    await Skill.deleteMany({});
    const skills = [
      // Frontend
      { name: 'React.js', category: 'Frontend', proficiency: 90, order: 1 },
      { name: 'Next.js', category: 'Frontend', proficiency: 90, order: 2 },
      { name: 'Vue.js', category: 'Frontend', proficiency: 85, order: 3 },
      { name: 'Nuxt.js', category: 'Frontend', proficiency: 80, order: 4 },
      { name: 'HTML5', category: 'Frontend', proficiency: 95, order: 5 },
      { name: 'CSS3', category: 'Frontend', proficiency: 95, order: 6 },
      { name: 'Tailwind CSS', category: 'Frontend', proficiency: 90, order: 7 },
      { name: 'Bootstrap', category: 'Frontend', proficiency: 85, order: 8 },
      
      // Backend
      { name: 'Node.js', category: 'Backend', proficiency: 90, order: 9 },
      { name: 'Express.js', category: 'Backend', proficiency: 90, order: 10 },
      { name: 'Laravel', category: 'Backend', proficiency: 85, order: 11 },
      { name: 'PHP', category: 'Backend', proficiency: 85, order: 12 },
      
      // Database
      { name: 'MongoDB', category: 'Database', proficiency: 85, order: 13 },
      { name: 'MySQL', category: 'Database', proficiency: 90, order: 14 },
      { name: 'PostgreSQL', category: 'Database', proficiency: 85, order: 15 },
      { name: 'PostGIS', category: 'Database', proficiency: 75, order: 16 },
      
      // Programming
      { name: 'JavaScript', category: 'Programming', proficiency: 95, order: 17 },
      { name: 'TypeScript', category: 'Programming', proficiency: 90, order: 18 },
      { name: 'PHP', category: 'Programming', proficiency: 85, order: 19 },
      { name: 'Python', category: 'Programming', proficiency: 80, order: 20 },
      { name: 'Java', category: 'Programming', proficiency: 75, order: 21 },
      { name: 'C++', category: 'Programming', proficiency: 70, order: 22 },
      
      // Tools
      { name: 'Git', category: 'Tools', proficiency: 90, order: 23 },
      { name: 'GitHub', category: 'Tools', proficiency: 90, order: 24 },
      { name: 'Postman', category: 'Tools', proficiency: 85, order: 25 },
      { name: 'VS Code', category: 'Tools', proficiency: 95, order: 26 },
      { name: 'Figma', category: 'Tools', proficiency: 75, order: 27 }
    ];
    await Skill.insertMany(skills);
    console.log('✅ Skills seeded');

    // Seed Certificate
    console.log('📝 Seeding certificates...');
    await Certificate.deleteMany({});
    await Certificate.insertMany([
      {
        title: 'Udacity Software Development Certificate',
        issuer: 'Udacity',
        date: new Date('2024-01-01'),
        order: 1
      }
    ]);
    console.log('✅ Certificates seeded');

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    console.log('🎉 All data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

seedData();
