// Test the contact API directly
const testMessage = {
  name: 'Test User',
  email: 'test@example.com',
  message: 'This is a test message to check if the contact form and email notifications are working correctly.'
};

console.log('\n🧪 TESTING CONTACT API\n');
console.log('Sending test message...\n');

fetch('http://localhost:3000/api/contact', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(testMessage),
})
  .then(async (response) => {
    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Response data:', data);
    
    if (response.ok) {
      console.log('\n✅ API TEST PASSED!');
      console.log('Check your terminal running Next.js for email notification');
      console.log('Check admin panel: http://localhost:3000/admin/dashboard/messages');
    } else {
      console.log('\n❌ API TEST FAILED!');
      console.log('Error:', data.error);
    }
  })
  .catch((error) => {
    console.error('\n❌ REQUEST FAILED!');
    console.error('Error:', error.message);
  });
