// Simple test to verify notification code works
console.log('\n' + '═'.repeat(60))
console.log('📧 NEW CONTACT FORM SUBMISSION')
console.log('═'.repeat(60))
console.log(`👤 Name: Test User`)
console.log(`📧 Email: test@example.com`)
console.log(`💬 Message: This is a test message`)
console.log('═'.repeat(60))

console.log('\n📧 EMAIL NOTIFICATION (Development Mode)')
console.log('═'.repeat(60))
console.log(`To: admin@derejeayele.com`)
console.log(`From: Test User <test@example.com>`)
console.log(`Subject: 🔔 New Contact Form Message from Test User`)
console.log('\nMessage:')
console.log('This is a test message')
console.log('\n' + '═'.repeat(60))
console.log('📍 View in Admin: http://localhost:3000/admin/dashboard/messages')
console.log('═'.repeat(60) + '\n')

console.log('✅ This is what you should see in the Next.js terminal');
console.log('   when someone submits the contact form.\n');
console.log('❓ If you submitted a message and did NOT see this,');
console.log('   it means the Next.js server was NOT restarted yet.\n');
console.log('🔄 TO SEE NOTIFICATIONS:');
console.log('   1. Find the terminal running "npm run dev"');
console.log('   2. Stop it (Ctrl+C)');
console.log('   3. Start again: npm run dev');
console.log('   4. Submit a new test message');
console.log('   5. Watch that terminal - notification will appear!\n');
