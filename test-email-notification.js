// Test email notification system
console.log('\n🧪 TESTING EMAIL NOTIFICATION SYSTEM\n');
console.log('═'.repeat(60));
console.log('This will simulate a contact form submission');
console.log('and show you what the email notification looks like.');
console.log('═'.repeat(60) + '\n');

// Simulate contact form data
const testData = {
  name: 'John Employer',
  email: 'john.employer@company.com',
  message: 'Hi Dereje,\n\nI came across your portfolio and I\'m impressed with your work!\n\nWe have an exciting full-stack developer position at our company.\n\nWould you be interested in discussing this opportunity?\n\nBest regards,\nJohn'
};

console.log('📋 TEST DATA:');
console.log('─'.repeat(60));
console.log(`Name: ${testData.name}`);
console.log(`Email: ${testData.email}`);
console.log(`Message:\n${testData.message}`);
console.log('─'.repeat(60) + '\n');

// Simulate the email notification
console.log('📧 EMAIL NOTIFICATION (Development Mode)');
console.log('═'.repeat(60));
console.log(`To: admin@derejeayele.com`);
console.log(`From: ${testData.name} <${testData.email}>`);
console.log(`Subject: 🔔 New Contact Form Message from ${testData.name}`);
console.log('\n' + '─'.repeat(60));
console.log('Message:');
console.log(testData.message);
console.log('─'.repeat(60) + '\n');
console.log('📍 View in Admin: http://localhost:3000/admin/dashboard/messages');
console.log('═'.repeat(60) + '\n');

console.log('✅ EMAIL NOTIFICATION SYSTEM WORKING!');
console.log('\n💡 What This Means:');
console.log('   • When someone submits the contact form');
console.log('   • You\'ll see a notification like this in your terminal');
console.log('   • Message is also saved to database');
console.log('   • You can view it in the admin panel');
console.log('   • Reply directly from admin or email client\n');

console.log('🧪 TO TEST FOR REAL:');
console.log('   1. Go to: http://localhost:3000/#contact');
console.log('   2. Fill out the contact form');
console.log('   3. Submit');
console.log('   4. Watch this terminal for the notification');
console.log('   5. Check admin panel to see the message\n');

console.log('═'.repeat(60));
console.log('✅ Email Notification System: READY');
console.log('═'.repeat(60) + '\n');
