// Check if server has loaded the new API key
const http = require('http');

console.log('\n' + '═'.repeat(70));
console.log('🔍 CHECKING SERVER STATUS');
console.log('═'.repeat(70) + '\n');

console.log('Testing contact form API endpoint...\n');

const postData = JSON.stringify({
  name: 'Server Status Check',
  email: 'statuscheck@example.com',
  message: 'Testing if server has loaded new API key and sends real emails.'
});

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
  console.log(`Response Status: ${res.statusCode}\n`);
  
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response from server:');
    console.log('─'.repeat(70));
    try {
      const response = JSON.parse(data);
      console.log(JSON.stringify(response, null, 2));
    } catch (e) {
      console.log(data);
    }
    console.log('─'.repeat(70) + '\n');
    
    console.log('📋 WHAT TO CHECK:\n');
    console.log('1. Look at your Next.js terminal (where npm run dev runs)');
    console.log('2. Check what it says after "Sending email notification..."');
    console.log('3. Does it say:');
    console.log('   ✅ "Real email sent to: derejeayele292@gmail.com" = GOOD!');
    console.log('   OR');
    console.log('   ❌ "Development Mode" = SERVER NOT RESTARTED!\n');
    
    console.log('💡 If it says "Development Mode":');
    console.log('   - Your server is still using OLD code');
    console.log('   - You MUST restart: Ctrl+C → npm run dev');
    console.log('   - Then test again\n');
    
    console.log('═'.repeat(70) + '\n');
  });
});

req.on('error', (error) => {
  console.error('❌ Error connecting to server:', error.message);
  console.log('\n💡 Make sure your Next.js server is running:');
  console.log('   npm run dev\n');
  console.log('═'.repeat(70) + '\n');
});

req.write(postData);
req.end();
