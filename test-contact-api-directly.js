// Test contact API with detailed logging
const http = require('http');

console.log('\n' + '═'.repeat(70));
console.log('🧪 TESTING CONTACT FORM API WITH EMAIL');
console.log('═'.repeat(70) + '\n');

const testData = {
  name: 'Direct API Test',
  email: 'directapitest@example.com',
  message: 'This is a direct API test to verify email is sent when contact form is submitted. If you receive this in your Gmail, the system is working perfectly!'
};

console.log('📤 Sending test contact form submission...');
console.log('─'.repeat(70));
console.log('Data being sent:');
console.log(JSON.stringify(testData, null, 2));
console.log('─'.repeat(70) + '\n');

const postData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/contact',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`📨 Response Status: ${res.statusCode}`);
  
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('\n📋 API Response:');
    console.log('─'.repeat(70));
    try {
      const response = JSON.parse(data);
      console.log(JSON.stringify(response, null, 2));
      
      console.log('─'.repeat(70) + '\n');
      
      if (response.emailSent) {
        console.log('✅ API reports email was sent successfully!\n');
        console.log('🔍 NOW CHECK YOUR NEXT.JS TERMINAL');
        console.log('   It should show:');
        console.log('   "✅ Real email sent to: derejeayele292@gmail.com"\n');
        console.log('📬 CHECK YOUR GMAIL INBOX:');
        console.log('   Email: derejeayele292@gmail.com');
        console.log('   Subject: 🔔 New Contact Form Message from Direct API Test');
        console.log('   Wait: 1-10 minutes\n');
        console.log('💡 If email doesn\'t arrive:');
        console.log('   1. Check spam/junk folder');
        console.log('   2. Wait up to 10 minutes (first emails can be slow)');
        console.log('   3. Check admin panel - message should be saved there');
      } else {
        console.log('⚠️  API says email was NOT sent');
        console.log('   Check Next.js terminal for error messages\n');
      }
      
    } catch (e) {
      console.log(data);
      console.log('─'.repeat(70));
    }
    
    console.log('\n' + '═'.repeat(70) + '\n');
  });
});

req.on('error', (error) => {
  console.error('\n❌ Error:', error.message);
  console.log('\n💡 Make sure Next.js server is running: npm run dev\n');
  console.log('═'.repeat(70) + '\n');
});

req.write(postData);
req.end();
