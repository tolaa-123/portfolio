// Comprehensive email test with detailed debugging
const { Resend } = require('resend');
require('dotenv').config();

async function debugEmailSending() {
  console.log('\n' + '═'.repeat(70));
  console.log('🔍 COMPREHENSIVE EMAIL DEBUG TEST');
  console.log('═'.repeat(70) + '\n');

  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;

  console.log('1️⃣ CONFIGURATION CHECK:');
  console.log('─'.repeat(70));
  console.log(`API Key: ${apiKey ? '✅ Present (' + apiKey.substring(0, 15) + '...)' : '❌ Missing'}`);
  console.log(`Admin Email: ${adminEmail || 'Using default: derejeayele292@gmail.com'}`);
  console.log('─'.repeat(70) + '\n');

  if (!apiKey) {
    console.log('❌ Cannot proceed without API key\n');
    return;
  }

  try {
    const resend = new Resend(apiKey);
    
    console.log('2️⃣ SENDING TEST EMAIL:');
    console.log('─'.repeat(70));
    console.log('From: Portfolio Contact <onboarding@resend.dev>');
    console.log('To:', adminEmail || 'derejeayele292@gmail.com');
    console.log('Subject: 🧪 Debug Test - Contact Form Email');
    console.log('─'.repeat(70) + '\n');
    
    const testData = {
      name: 'Debug Test User',
      email: 'debugtest@example.com',
      message: 'This is a debug test to verify contact form emails are working correctly.',
      submittedAt: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    
    console.log('Email Data:');
    console.log(JSON.stringify(testData, null, 2));
    console.log('\n' + '─'.repeat(70) + '\n');
    
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [adminEmail || 'derejeayele292@gmail.com'],
      subject: `🧪 Debug Test - Contact Form Email from ${testData.name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                padding: 20px;
                background-color: #f5f5f5;
              }
              .container {
                background: white;
                border-radius: 12px;
                padding: 30px;
                max-width: 600px;
                margin: 0 auto;
              }
              .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                border-radius: 8px;
                text-align: center;
                margin-bottom: 20px;
              }
              .info {
                background: #f9fafb;
                border-left: 4px solid #667eea;
                padding: 16px;
                margin: 20px 0;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🧪 Debug Test Email</h1>
              </div>
              <p><strong>This is a test of your contact form email system.</strong></p>
              <div class="info">
                <p><strong>From:</strong> ${testData.name}</p>
                <p><strong>Email:</strong> ${testData.email}</p>
                <p><strong>Time:</strong> ${testData.submittedAt}</p>
                <p><strong>Message:</strong></p>
                <p>${testData.message}</p>
              </div>
              <p>If you received this email, your contact form email system is working correctly! ✅</p>
            </div>
          </body>
        </html>
      `,
      text: `
🧪 Debug Test Email

This is a test of your contact form email system.

From: ${testData.name}
Email: ${testData.email}
Time: ${testData.submittedAt}

Message:
${testData.message}

If you received this email, your contact form email system is working correctly! ✅
      `
    });

    console.log('3️⃣ RESEND API RESPONSE:');
    console.log('─'.repeat(70));
    
    if (error) {
      console.log('❌ EMAIL SEND FAILED');
      console.log('\nError Object:');
      console.log(JSON.stringify(error, null, 2));
      console.log('\n' + '─'.repeat(70) + '\n');
      
      console.log('🔍 POSSIBLE ISSUES:');
      console.log('1. API key invalid or expired');
      console.log('2. Resend account suspended');
      console.log('3. Email address not verified in Resend');
      console.log('4. Rate limit exceeded (100 emails/day on free plan)');
      console.log('5. Network/firewall blocking request\n');
      
      console.log('💡 NEXT STEPS:');
      console.log('1. Check Resend dashboard: https://resend.com/emails');
      console.log('2. Verify API key is active: https://resend.com/api-keys');
      console.log('3. Check account status: https://resend.com/settings');
      console.log('4. Try regenerating API key\n');
      
    } else {
      console.log('✅ EMAIL SENT SUCCESSFULLY!');
      console.log('\nResponse Data:');
      console.log(JSON.stringify(data, null, 2));
      console.log('\n' + '─'.repeat(70) + '\n');
      
      console.log('📬 EMAIL DETAILS:');
      console.log(`Email ID: ${data?.id}`);
      console.log(`To: ${adminEmail || 'derejeayele292@gmail.com'}`);
      console.log(`Status: Sent to Resend successfully`);
      console.log(`Expected Delivery: 1-10 minutes\n`);
      
      console.log('✅ SUCCESS INDICATORS:');
      console.log('• Email accepted by Resend');
      console.log('• No errors returned');
      console.log('• Email ID generated');
      console.log('• Should arrive in Gmail soon\n');
      
      console.log('📋 WHAT TO DO NOW:');
      console.log('1. Wait 5-10 minutes');
      console.log('2. Check Gmail inbox: ' + (adminEmail || 'derejeayele292@gmail.com'));
      console.log('3. Check spam/promotions folder if not in inbox');
      console.log('4. Search for: "Debug Test" or "Portfolio Contact"');
      console.log('5. If not received after 15 min, check Resend dashboard\n');
    }
    
  } catch (error) {
    console.log('❌ UNEXPECTED ERROR');
    console.log('─'.repeat(70));
    console.log(error);
    console.log('─'.repeat(70) + '\n');
  }

  console.log('═'.repeat(70) + '\n');
}

debugEmailSending();
