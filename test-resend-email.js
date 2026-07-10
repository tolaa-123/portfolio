// Test script to send email via Resend
const { Resend } = require('resend');
require('dotenv').config();

async function testResendEmail() {
  console.log('\n' + '═'.repeat(70));
  console.log('🧪 TESTING RESEND EMAIL SERVICE');
  console.log('═'.repeat(70) + '\n');

  // Check API key
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;

  console.log('📋 Configuration Check:');
  console.log('─'.repeat(70));
  console.log(`RESEND_API_KEY: ${apiKey ? '✅ Found (starts with: ' + apiKey.substring(0, 10) + '...)' : '❌ Missing'}`);
  console.log(`ADMIN_EMAIL: ${adminEmail || '❌ Missing'}`);
  console.log('─'.repeat(70) + '\n');

  if (!apiKey) {
    console.log('❌ ERROR: RESEND_API_KEY not found in .env file\n');
    console.log('💡 Solution:');
    console.log('1. Make sure .env file has: RESEND_API_KEY=re_your_key');
    console.log('2. Restart this script\n');
    return;
  }

  if (!adminEmail) {
    console.log('⚠️  WARNING: ADMIN_EMAIL not found, using default\n');
  }

  try {
    console.log('📧 Initializing Resend...');
    const resend = new Resend(apiKey);
    
    console.log('📤 Sending test email...\n');
    
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Test <onboarding@resend.dev>',
      to: [adminEmail || 'derejeayele292@gmail.com'],
      subject: '🧪 Test Email from Portfolio System',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #667eea;">✅ Resend Email Test Successful!</h2>
          <p>This is a test email from your portfolio contact form system.</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>Status:</strong> Email service is working correctly! ✅</p>
          <hr>
          <p style="color: #666; font-size: 14px;">
            If you received this email, your contact form notifications will work perfectly!
          </p>
        </div>
      `,
      text: `
✅ Resend Email Test Successful!

This is a test email from your portfolio contact form system.

Time: ${new Date().toLocaleString()}
Status: Email service is working correctly! ✅

If you received this email, your contact form notifications will work perfectly!
      `
    });

    if (error) {
      console.log('❌ EMAIL SEND FAILED');
      console.log('─'.repeat(70));
      console.error('Error details:', error);
      console.log('─'.repeat(70) + '\n');
      
      console.log('💡 Common Issues:');
      console.log('1. Invalid API key (check Resend dashboard)');
      console.log('2. API key expired or deleted');
      console.log('3. Resend account suspended');
      console.log('4. Network/firewall blocking request\n');
      
      return;
    }

    console.log('✅ EMAIL SENT SUCCESSFULLY!');
    console.log('─'.repeat(70));
    console.log('Email ID:', data.id);
    console.log('To:', adminEmail || 'derejeayele292@gmail.com');
    console.log('─'.repeat(70) + '\n');
    
    console.log('📬 CHECK YOUR GMAIL INBOX:');
    console.log(`   Email: ${adminEmail || 'derejeayele292@gmail.com'}`);
    console.log('   Subject: 🧪 Test Email from Portfolio System');
    console.log('   Time: Within 1-5 minutes\n');
    
    console.log('✅ SUCCESS! Your email system is working correctly!');
    console.log('   Contact form notifications will now arrive in your Gmail inbox.\n');
    
  } catch (error) {
    console.log('❌ UNEXPECTED ERROR');
    console.log('─'.repeat(70));
    console.error(error);
    console.log('─'.repeat(70) + '\n');
  }

  console.log('═'.repeat(70) + '\n');
}

testResendEmail();
