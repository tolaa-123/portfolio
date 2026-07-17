const mongoose = require('mongoose');
require('dotenv').config();

const ProjectSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  longDescription: String,
  tech: [String],
  technologies: [String],
  github: String,
  live: String,
  demo: String,
  image: String,
  images: [String],
  featured: Boolean,
  order: Number
});

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);

async function updateProjects() {
  try {
    console.log('\n🔧 Updating all projects with correct data from GitHub READMEs...\n');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB!\n');

    // Delete all existing projects
    await Project.deleteMany({});
    console.log('🗑️  Deleted old projects\n');

    // Add all 6 projects with correct data
    const projects = [
      {
        title: 'Med-Connect Healthcare Platform',
        category: 'Full Stack',
        description: 'Production-ready Ethiopian healthcare SaaS platform connecting patients, doctors, and pharmacies with digital prescriptions, appointment booking, and payment integration.',
        longDescription: 'Med-Connect is an integrated pharmacy & clinic management platform featuring multi-role support for patients, doctors, pharmacists, and admins. Includes digital prescription issuance with QR verification, pharmacy inventory management, doctor appointment booking, Chapa payment gateway integration, PostGIS-based pharmacy search, and comprehensive admin dashboard.',
        technologies: ['Next.js 14', 'Node.js', 'Express.js', 'PostgreSQL', 'PostGIS', 'TypeScript', 'Prisma', 'JWT', 'Chapa Payment', 'OpenStreetMap'],
        image: '/projects/medconnect-1.png',
        images: ['/projects/medconnect-1.png', '/projects/medconnect-2.png', '/projects/medconnect-3.png', '/projects/medconnect-4.png', '/projects/medconnect-5.png'],
        github: 'https://github.com/tolaa-123/Med-Connect-system',
        demo: '',
        featured: true,
        order: 1
      },
      {
        title: 'Portfolio Admin Panel',
        category: 'Full Stack',
        description: 'Modern portfolio website with full-stack architecture featuring admin dashboard, blog system, email notifications, and AI-powered chatbot.',
        longDescription: 'A production-ready portfolio built with Next.js 15 featuring responsive design, admin dashboard for content management, blog system with categories and tags, contact form with email integration, visitor tracking, GitHub stats integration, and AI assistant powered by OpenAI. Includes complete SEO optimization and Vercel Analytics.',
        technologies: ['Next.js 15', 'TypeScript', 'MongoDB', 'NextAuth', 'Tailwind CSS', 'Framer Motion', 'ShadCN UI', 'Resend', 'OpenAI', 'Vercel Analytics'],
        image: '/projects/portfolio-1.png',
        images: ['/projects/portfolio-1.png', '/projects/portfolio-2.png', '/projects/portfolio-3.png'],
        github: 'https://github.com/tolaa-123/portfolio',
        demo: 'https://derejeayele.com',
        featured: true,
        order: 2
      },
      {
        title: 'Furniture Management System (FurnitureERP)',
        category: 'Full Stack',
        description: 'Comprehensive ERP system for furniture manufacturing businesses with order management, production tracking, material inventory, and financial reporting.',
        longDescription: 'A web-based Enterprise Resource Planning system designed for furniture manufacturing. Features include order management with real-time tracking, material management with low stock alerts, supplier payment system with invoice tracking, employee management with role-based access, attendance system, payroll management, production task assignment, financial management with automated profit calculations, and customer portal. Developed as Final Year Project at Jimma Institute of Technology.',
        technologies: ['PHP 8.3', 'MySQL 8.0', 'JavaScript', 'Bootstrap 5', 'jQuery', 'Nginx', 'PDO'],
        image: '/projects/furniture-1.png',
        images: ['/projects/furniture-1.png', '/projects/furniture-2.png', '/projects/furniture-3.png', '/projects/furniture-4.png', '/projects/furniture-5.png'],
        github: 'https://github.com/tolaa-123/furniture-management-sys-',
        demo: '',
        featured: true,
        order: 3
      },
      {
        title: 'Telegram Download Bot',
        category: 'Software',
        description: 'Comprehensive Telegram bot for downloading and converting videos and audio from various platforms with file conversion and compression features.',
        longDescription: 'A Python-based Telegram bot that downloads content from YouTube, Vimeo, TikTok, Instagram, Twitter and more. Features include video/audio download with quality options, file conversion between MP3, MP4, PDF, PowerPoint, Word and images, file compression, favorites system, download statistics, user settings, access control, and configurable file size limits. Built with Python using Telegram Bot API and yt-dlp.',
        technologies: ['Python 3.8+', 'Telegram Bot API', 'yt-dlp', 'FFmpeg', 'SQLite'],
        image: '/projects/portfolio-1.png',
        images: ['/projects/portfolio-1.png'],
        github: 'https://github.com/tolaa-123/telegram-download-bots',
        demo: '',
        featured: true,
        order: 4
      },
      {
        title: 'ATM Simulation System',
        category: 'Software',
        description: 'Multi-language ATM simulation with realistic banking operations including withdraw, deposit, balance check, and transfer functionality.',
        longDescription: 'A fully functional ATM simulation featuring multi-language support (English, Amharic, Afan Oromo), realistic banking operations, interactive numeric keypad, card slot simulation, and responsive design. Built with pure vanilla JavaScript with no frameworks required. Features smooth animations, visual feedback, and keyboard controls for enhanced user experience.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
        image: '/projects/furniture-1.png',
        images: ['/projects/furniture-1.png', '/projects/furniture-2.png', '/projects/furniture-3.png'],
        github: 'https://github.com/tolaa-123/ATM-SIMULATION-APP',
        demo: '',
        featured: true,
        order: 5
      }
    ];

    // Insert all projects
    for (const project of projects) {
      await Project.create(project);
      console.log(`✅ Added: ${project.title}`);
    }

    console.log('\n🎉 All projects updated successfully!\n');

    // Verify
    const allProjects = await Project.find({}).sort({ order: 1 });
    console.log('📊 Projects in database:\n');
    allProjects.forEach((proj, idx) => {
      console.log(`${idx + 1}. ${proj.title}`);
      console.log(`   Category: ${proj.category}`);
      console.log(`   Technologies: ${proj.technologies.slice(0, 3).join(', ')}...`);
      console.log(`   GitHub: ${proj.github}`);
      console.log('');
    });

    console.log(`\n✅ Total: ${allProjects.length} projects\n`);

  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Done\n');
  }
}

updateProjects();
