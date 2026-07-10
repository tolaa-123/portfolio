require('dotenv').config();
const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  longDescription: String,
  category: String,
  tech: [String],
  github: String,
  live: String,
  image: String,
  images: [String],
  featured: Boolean,
  order: Number,
  createdAt: { type: Date, default: Date.now }
});

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);

const projects = [
  {
    title: 'ATM Simulation App',
    category: 'Web Application',
    description: 'Fully functional ATM simulation with multi-language support (English, Amharic, Afan Oromo). Features withdraw, deposit, balance check, and transfer operations with realistic banking interface.',
    longDescription: 'A comprehensive ATM simulation application built with vanilla JavaScript. Features include multi-language support (English, Amharic, Afan Oromo), complete banking operations (withdraw, deposit, balance check, transfer), realistic banking interface, transaction history, and responsive design.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    github: 'https://github.com/tolaa-123/atm-simulation',
    live: '',
    image: '/image.png',
    images: ['/image.png'],
    featured: true,
    order: 1
  },
  {
    title: 'Med-Connect',
    category: 'Healthcare SaaS',
    description: 'Platform connecting patients, doctors, pharmacies. Digital prescriptions, appointments, payments.',
    longDescription: 'A comprehensive healthcare platform connecting patients, doctors, and pharmacies. Features role-based dashboards for different user types, digital prescription management, appointment scheduling, payment processing, and real-time communication.',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'PostGIS'],
    github: 'https://github.com/tolaa-123/Med-Connect-system',
    live: '',
    image: '/projects/medconnect-1.png',
    images: [
      '/projects/medconnect-1.png',
      '/projects/medconnect-2.png',
      '/projects/medconnect-3.png',
      '/projects/medconnect-4.png',
      '/projects/medconnect-5.png'
    ],
    featured: true,
    order: 2
  },
  {
    title: 'Portfolio Website',
    category: 'Personal Portfolio',
    description: 'Modern portfolio website with dark/light mode, responsive design, contact form, GitHub integration.',
    longDescription: 'A modern, responsive portfolio website built with Next.js 15 and TypeScript. Features include dark/light mode toggle, smooth animations with Framer Motion, contact form with email integration, GitHub stats integration, admin panel for content management, and multilingual AI assistant.',
    tech: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/tolaa-123/portfolio',
    live: 'https://tolaa-123.vercel.app',
    image: '/projects/portfolio-1.png',
    images: [
      '/projects/portfolio-1.png',
      '/projects/portfolio-2.png',
      '/projects/portfolio-3.png'
    ],
    featured: true,
    order: 3
  },
  {
    title: 'FurnitureERP',
    category: 'Enterprise System',
    description: 'Complete ERP solution. 15K+ lines, 20+ tables, 50+ features. Payroll, inventory, production.',
    longDescription: 'A comprehensive ERP system for furniture manufacturing businesses. Includes 15,000+ lines of code, 20+ database tables, and 50+ features including payroll management, inventory tracking, production planning, order management, customer relationship management, and financial reporting. Features role-based access control with dashboards for public, admin, manager, employee, and customer roles.',
    tech: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/tolaa-123/furniture-management-sys-',
    live: '',
    image: '/projects/furniture-1.png',
    images: [
      '/projects/furniture-1.png',
      '/projects/furniture-2.png',
      '/projects/furniture-3.png',
      '/projects/furniture-4.png',
      '/projects/furniture-5.png'
    ],
    featured: true,
    order: 4
  },
  {
    title: 'Telegram Bot',
    category: 'Automation',
    description: 'Media download bot. Video/audio conversion, compression, statistics tracking.',
    longDescription: 'An automated Telegram bot for media downloading and processing. Features include video and audio downloading from various platforms, format conversion using FFmpeg, file compression, download statistics tracking, and SQLite database for user management.',
    tech: ['Python', 'Telegram API', 'FFmpeg', 'SQLite'],
    github: 'https://github.com/tolaa-123/telegram-download-bots',
    live: '',
    image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800',
    images: ['https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800'],
    featured: false,
    order: 5
  }
];

async function seedProjects() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    console.log('🗑️  Clearing existing projects...');
    await Project.deleteMany({});
    console.log('✅ Cleared existing projects\n');

    console.log('📦 Inserting projects...');
    const result = await Project.insertMany(projects);
    console.log(`✅ Successfully inserted ${result.length} projects\n`);

    console.log('📊 Projects Summary:');
    result.forEach((project, index) => {
      console.log(`   ${index + 1}. ${project.title} (${project.category})`);
    });

    await mongoose.disconnect();
    console.log('\n✅ Database seeded successfully!');
    console.log('\n🎯 Refresh your admin dashboard to see the data!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedProjects();
