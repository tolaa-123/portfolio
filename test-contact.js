// Simple test script for contact API
// Run with: node test-contact.js

const testContact = async () => {
  try {
    console.log('🧪 Testing contact API...\n')
    
    const testData = {
      name: 'Test User',
      email: 'test@example.com',
      message: 'This is a test message from the contact form test script.'
    }
    
    console.log('Sending:', testData)
    console.log('')
    
    const response = await fetch('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    })

    const data = await response.json()
    
    console.log('Status:', response.status)
    console.log('Response:', data)
    console.log('')
    
    if (response.ok && data.saved) {
      console.log('✅ SUCCESS! Contact API is working correctly!')
      console.log('✅ Contact saved to: data/contacts.json')
      console.log('')
      console.log('Check your terminal where "npm run dev" is running to see the detailed logs.')
    } else if (response.ok) {
      console.log('⚠️  API returned OK but save status unclear')
    } else {
      console.log('❌ Contact API returned an error')
    }
  } catch (error) {
    console.error('❌ Test failed:', error.message)
    console.log('\nMake sure the dev server is running: npm run dev')
  }
}

testContact()
