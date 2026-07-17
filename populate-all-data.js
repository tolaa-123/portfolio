// Populate all admin data - Projects, Skills, Certificates, CV, Blog
const { MongoClient, ObjectId } = require('mongodb');

const uri = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority';

async function populateAllData() {
  console.log('\n' + '═'.repeat(70));
  console.log('📊 POPULATING ALL ADMIN DATA');
  console.log('═'.repeat(70) + '\n');

  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✅ Connected to MongoDB\n');
    
    const db = client.db('portfolio');

    // 1. PROJECTS
    console.log('1️⃣ Creating Projects...');
    const projectsCollection = db.collection('projects');
    await projectsCollection.deleteMany({}); // Clear existing
    
    const projects = [
      {
        title: 'Med-Connect Healthcare Platform',
        description: 'Advanced healthcare patient management system with real-time appointment scheduling, telemedicine capabilities, and comprehensive medical records management.',
        longDescription: 'Med-Connect is a comprehensive healthcare platform that streamlines patient-doctor interactions through real-time appointment scheduling, secure telemedicine consultations, and digital medical records management. Features include prescription management, billing integration, and analytics dashboard.',
        image: '/projects/medconnect-1.png',
        images: ['/projects/medconnect-1.png', '/projects/medconnect-2.png', '/projects/medconnect-3.png', '/projects/medconnect-4.png', '/projects/medconnect-5.png'],
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'PostGIS', 'TypeScript', 'Prisma'],
        category: 'Full Stack',
        github: 'https://github.com/tolaa-123/med-connect',
        demo: 'https://med-connect-demo.vercel.app',
        featured: true,
        order: 1
      },
      {
        title: 'Portfolio Admin Panel',
        description: 'Full-featured admin dashboard for managing portfolio content with authentication, CRUD operations, and real-time analytics.',
        longDescription: 'A comprehensive admin panel built with Next.js that allows complete control over portfolio content. Features include project management, blog system, contact form handling, skills management, and analytics dashboard with email notifications.',
        image: '/projects/portfolio-1.png',
        images: ['/projects/portfolio-1.png', '/projects/portfolio-2.png', '/projects/portfolio-3.png'],
        technologies: ['Next.js', 'MongoDB', 'NextAuth', 'Tailwind CSS', 'TypeScript'],
        category: 'Full Stack',
        github: 'https://github.com/tolaa-123/portfolio',
        demo: 'https://derejeayele.com',
        featured: true,
        order: 2
      },
      {
        title: 'ATM Simulation System',
        description: 'Multi-language ATM simulation software with account management, transaction processing, and administrative controls.',
        longDescription: 'Sophisticated ATM simulation system supporting multiple languages with features including account creation, balance inquiry, cash withdrawal/deposit, mini statements, and administrative dashboard for monitoring transactions.',
        image: '/projects/furniture-1.png',
        images: ['/projects/furniture-1.png', '/projects/furniture-2.png', '/projects/furniture-3.png'],
        technologies: ['Java', 'Swing', 'MySQL', 'JDBC'],
        category: 'Software',
        github: 'https://github.com/tolaa-123/atm-system',
        demo: '',
        featured: true,
        order: 3
      }
    ];
    
    await projectsCollection.insertMany(projects);
    console.log(`✅ Created ${projects.length} projects\n`);

    // 2. SKILLS
    console.log('2️⃣ Creating Skills...');
    const skillsCollection = db.collection('skills');
    await skillsCollection.deleteMany({}); // Clear existing
    
    const skills = [
      { name: 'Next.js', category: 'Frontend', proficiency: 90, order: 1 },
      { name: 'React', category: 'Frontend', proficiency: 90, order: 2 },
      { name: 'TypeScript', category: 'Frontend', proficiency: 85, order: 3 },
      { name: 'JavaScript', category: 'Frontend', proficiency: 95, order: 4 },
      { name: 'Tailwind CSS', category: 'Frontend', proficiency: 90, order: 5 },
      { name: 'Node.js', category: 'Backend', proficiency: 85, order: 6 },
      { name: 'Express.js', category: 'Backend', proficiency: 85, order: 7 },
      { name: 'MongoDB', category: 'Database', proficiency: 80, order: 8 },
      { name: 'PostgreSQL', category: 'Database', proficiency: 80, order: 9 },
      { name: 'MySQL', category: 'Database', proficiency: 85, order: 10 },
      { name: 'Java', category: 'Backend', proficiency: 85, order: 11 },
      { name: 'Python', category: 'Backend', proficiency: 75, order: 12 },
      { name: 'Git', category: 'Tools', proficiency: 90, order: 13 },
      { name: 'Docker', category: 'Tools', proficiency: 70, order: 14 },
      { name: 'REST API', category: 'Backend', proficiency: 90, order: 15 }
    ];
    
    await skillsCollection.insertMany(skills);
    console.log(`✅ Created ${skills.length} skills\n`);

    // 3. CERTIFICATES
    console.log('3️⃣ Creating Certificates...');
    const certificatesCollection = db.collection('certificates');
    await certificatesCollection.deleteMany({}); // Clear existing
    
    const certificates = [
      {
        title: 'Full Stack Web Development',
        issuer: 'Coursera',
        date: '2023',
        description: 'Comprehensive full-stack development course covering React, Node.js, MongoDB, and modern web technologies.',
        url: 'https://coursera.org/verify/certificate123',
        image: '/certificates/fullstack.jpg'
      },
      {
        title: 'Advanced JavaScript',
        issuer: 'Udemy',
        date: '2023',
        description: 'Advanced JavaScript concepts including ES6+, async programming, and design patterns.',
        url: 'https://udemy.com/certificate/javascript',
        image: '/certificates/javascript.jpg'
      },
      {
        title: 'MongoDB Developer',
        issuer: 'MongoDB University',
        date: '2022',
        description: 'MongoDB database design, queries, aggregation, and performance optimization.',
        url: 'https://university.mongodb.com/course_completion/certificate',
        image: '/certificates/mongodb.jpg'
      }
    ];
    
    await certificatesCollection.insertMany(certificates);
    console.log(`✅ Created ${certificates.length} certificates\n`);

    // 4. CV/EDUCATION
    console.log('4️⃣ Creating CV/Education entries...');
    const cvCollection = db.collection('cvs');
    await cvCollection.deleteMany({}); // Clear existing
    
    const cvEntries = [
      {
        type: 'education',
        institution: 'University Name',
        degree: 'Bachelor of Science in Computer Science',
        startDate: '2018',
        endDate: '2022',
        description: 'Focused on software engineering, algorithms, and web development.',
        location: 'Ethiopia'
      },
      {
        type: 'experience',
        institution: 'Tech Company',
        degree: 'Full Stack Developer',
        startDate: '2022',
        endDate: 'Present',
        description: 'Developing and maintaining web applications using Next.js, React, and Node.js. Building RESTful APIs and managing databases.',
        location: 'Remote'
      },
      {
        type: 'experience',
        institution: 'Freelance',
        degree: 'Web Developer',
        startDate: '2020',
        endDate: '2022',
        description: 'Built custom websites and web applications for various clients. Specialized in responsive design and modern JavaScript frameworks.',
        location: 'Remote'
      }
    ];
    
    await cvCollection.insertMany(cvEntries);
    console.log(`✅ Created ${cvEntries.length} CV entries\n`);

    // 5. BLOG POSTS (from files)
    console.log('5️⃣ Checking Blog Posts...');
    const blogsCollection = db.collection('blogs');
    const blogCount = await blogsCollection.countDocuments();
    console.log(`✅ Found ${blogCount} blog posts (already imported)\n`);

    console.log('═'.repeat(70));
    console.log('🎉 ALL DATA POPULATED SUCCESSFULLY!');
    console.log('═'.repeat(70));
    console.log('\n📊 Summary:');
    console.log(`   • Projects: ${projects.length}`);
    console.log(`   • Skills: ${skills.length}`);
    console.log(`   • Certificates: ${certificates.length}`);
    console.log(`   • CV Entries: ${cvEntries.length}`);
    console.log(`   • Blog Posts: ${blogCount}`);
    console.log('\n✅ Your admin pages are now populated with data!');
    console.log('🌐 Visit: http://localhost:3000/admin/dashboard\n');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

populateAllData();
