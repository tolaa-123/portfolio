console.log('='.repeat(60));
console.log('🚀 ADMIN SETUP GUIDE FOR YOUR PORTFOLIO');
console.log('='.repeat(60));
console.log('\n📋 Your admin panel is ready to use!\n');

console.log('🔐 ADMIN LOGIN CREDENTIALS:\n');
console.log('   URL:      http://localhost:3000/admin/login');
console.log('   Email:    admin@derejeayele.com');
console.log('   Password: admin123');

console.log('\n' + '='.repeat(60));
console.log('⚠️  IMPORTANT SETUP STEPS:');
console.log('='.repeat(60));

console.log('\n1️⃣  SET UP MONGODB (Required for admin to work):');
console.log('   → Visit: https://www.mongodb.com/cloud/atlas/register');
console.log('   → Create FREE account');
console.log('   → Create a cluster (FREE tier)');
console.log('   → Get connection string');
console.log('   → Add to .env file: MONGODB_URI=your-connection-string\n');

console.log('2️⃣  ADD NEXTAUTH_SECRET (Required):');
console.log('   → Run this command to generate:');
console.log('     openssl rand -base64 32');
console.log('   → Add to .env file: NEXTAUTH_SECRET=generated-secret\n');

console.log('3️⃣  CREATE ADMIN ACCOUNT:');
console.log('   → After MongoDB is set up, run:');
console.log('     node scripts/create-admin.js\n');

console.log('='.repeat(60));
console.log('📚 ADMIN PANEL FEATURES:');
console.log('='.repeat(60));
console.log('\n✅ View visitor statistics');
console.log('✅ Manage projects (add/edit/delete)');
console.log('✅ Create blog posts');
console.log('✅ View contact messages');
console.log('✅ Update skills & certifications');
console.log('✅ View analytics\n');

console.log('='.repeat(60));
console.log('🔧 QUICK START (if MongoDB is ready):');
console.log('='.repeat(60));
console.log('\n1. Make sure .env has MONGODB_URI and NEXTAUTH_SECRET');
console.log('2. Run: node scripts/create-admin.js');
console.log('3. Go to: http://localhost:3000/admin/login');
console.log('4. Login and start managing!\n');

console.log('='.repeat(60));
console.log('Need help? Check these files:');
console.log('='.repeat(60));
console.log('\n📄 .env.example - See all required environment variables');
console.log('📄 README.md - Full setup documentation\n');

console.log('='.repeat(60));
console.log('✨ Your portfolio is looking amazing!');
console.log('='.repeat(60));
